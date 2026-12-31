import { constants as fsConstants, createReadStream } from 'node:fs'
import { copyFile, lstat, mkdir, readdir, stat, utimes } from 'node:fs/promises'
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path'

export const IMAGE_EXTENSIONS = new Set([
  '.jpg', '.jpeg', '.png', '.tif', '.tiff', '.webp', '.heic', '.heif', '.avif', '.bmp',
  '.dng', '.cr2', '.cr3', '.nef', '.nrw', '.arw', '.srf', '.sr2', '.raf', '.orf', '.rw2',
  '.pef', '.srw', '.3fr', '.fff', '.iiq', '.x3f',
])

export const VIDEO_EXTENSIONS = new Set([
  '.mp4', '.mov', '.m4v', '.avi', '.mkv', '.webm', '.mts', '.m2ts', '.3gp',
])

export const MAX_SCAN_FILES = 10000

const SKIP_NAMES = new Set([
  '.ds_store', 'thumbs.db', 'desktop.ini', '@eadir', '__macosx', '.spotlight-v100',
  '.fseventsd', '.trashes', '.temporaryitems', 'system volume information',
])

export function expandPath(input) {
  if (typeof input !== 'string') return ''
  let value = input.trim()
  if (!value) return ''
  if (value === '~') value = process.env.HOME || ''
  else if (value.startsWith('~/')) value = join(process.env.HOME || '', value.slice(2))
  return value
}

export function absolutePath(input, base = process.cwd()) {
  const expanded = expandPath(input)
  if (!expanded) return ''
  return isAbsolute(expanded) ? resolve(expanded) : resolve(base, expanded)
}

export function fileKind(name) {
  const ext = extname(name).toLowerCase()
  if (IMAGE_EXTENSIONS.has(ext)) return 'image'
  if (VIDEO_EXTENSIONS.has(ext)) return 'video'
  return null
}

export function isInside(parent, child) {
  const rel = relative(resolve(parent), resolve(child))
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
}

export function safeFolderName(name) {
  return String(name ?? '')
    .replace(/\s*\/\s*/g, '-')
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/g, '')
    .slice(0, 80) || '未分类'
}

export function naturalCompare(a, b) {
  return a.localeCompare(b, 'zh-Hans-CN', { numeric: true, sensitivity: 'base' })
}

export async function statDirectory(path) {
  let info
  try {
    info = await stat(path)
  } catch (error) {
    if (error.code === 'ENOENT') {
      const wrapped = new Error(`找不到文件夹：${path}`)
      wrapped.status = 400
      throw wrapped
    }
    throw error
  }
  if (!info.isDirectory()) {
    const wrapped = new Error(`不是文件夹：${path}`)
    wrapped.status = 400
    throw wrapped
  }
  return info
}

/**
 * Recursively collect supported photos and videos. Hidden files, macOS metadata
 * folders and symlinks are skipped so the scan never wanders outside the chosen
 * source tree.
 */
export async function scanFolder(root, { signal, maxFiles = MAX_SCAN_FILES } = {}) {
  const absoluteRoot = resolve(root)
  await statDirectory(absoluteRoot)
  const found = []
  const skipped = { hidden: 0, symlink: 0, unsupported: 0, tooLarge: 0 }
  const stack = [{ dir: absoluteRoot, rel: '' }]
  while (stack.length) {
    if (signal?.aborted) {
      const error = new Error('任务已取消')
      error.name = 'AbortError'
      throw error
    }
    const { dir, rel } = stack.pop()
    let entries
    try {
      entries = await readdir(dir, { withFileTypes: true })
    } catch {
      continue
    }
    entries.sort((a, b) => naturalCompare(a.name, b.name))
    for (const entry of entries) {
      const lower = entry.name.toLowerCase()
      if (entry.name.startsWith('.') || SKIP_NAMES.has(lower)) {
        skipped.hidden += 1
        continue
      }
      if (entry.isSymbolicLink()) {
        skipped.symlink += 1
        continue
      }
      const fullPath = join(dir, entry.name)
      const entryRel = rel ? join(rel, entry.name) : entry.name
      if (entry.isDirectory()) {
        stack.push({ dir: fullPath, rel: entryRel })
        continue
      }
      if (!entry.isFile()) continue
      const kind = fileKind(entry.name)
      if (!kind) {
        skipped.unsupported += 1
        continue
      }
      if (found.length >= maxFiles) {
        skipped.tooLarge += 1
        continue
      }
      let info
      try {
        info = await lstat(fullPath)
      } catch {
        continue
      }
      found.push({
        name: entry.name,
        relPath: entryRel,
        sourcePath: fullPath,
        kind,
        ext: extname(entry.name).toLowerCase(),
        size: info.size,
        mtimeMs: info.mtimeMs,
      })
    }
  }
  found.sort((a, b) => naturalCompare(a.relPath, b.relPath))
  return { root: absoluteRoot, files: found, skipped }
}

async function copyOne(source, destination, file) {
  let existing = null
  try {
    existing = await stat(destination)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  if (existing) {
    if (existing.isFile() && existing.size === file.size) return { status: 'skipped' }
    throw new Error('目标文件夹已有同名但内容不同的文件，为保护数据没有覆盖')
  }
  await mkdir(dirname(destination), { recursive: true })
  await copyFile(source, destination, fsConstants.COPYFILE_EXCL)
  try {
    const sec = file.mtimeMs / 1000
    await utimes(destination, sec, sec)
  } catch {
    // Timestamps are a nicety; a failed utime never invalidates a copied file.
  }
  return { status: 'copied' }
}

/** Copy the ingest plan into the working folder, skipping byte-identical names. */
export async function copyPlan(plan, { signal, onProgress, concurrency = 4 } = {}) {
  const results = new Array(plan.length)
  let cursor = 0
  let processed = 0
  const errors = []
  async function worker() {
    while (true) {
      if (signal?.aborted) {
        const error = new Error('任务已取消')
        error.name = 'AbortError'
        throw error
      }
      const index = cursor
      cursor += 1
      if (index >= plan.length) return
      const item = plan[index]
      try {
        const result = await copyOne(item.sourcePath, item.destinationPath, item)
        results[index] = result
      } catch (error) {
        if (error?.name === 'AbortError') throw error
        errors.push({ file: item.relPath, message: error.message })
        results[index] = { status: 'failed' }
      }
      processed += 1
      onProgress?.(processed, item, results[index])
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, plan.length || 1) }, () => worker()))
  return { results, errors }
}

export function buildPlan(files, sourceRoot, destinationRoot) {
  return files.map(file => ({
    ...file,
    destinationPath: join(destinationRoot, file.relPath),
  }))
}

export function outputPhotoId(index) {
  return `p${String(index + 1).padStart(4, '0')}`
}

/** Relative path from the session library root, used by exports and messages. */
export function relativeToRoot(root, filePath) {
  return relative(root, filePath).split(sep).join('/')
}

export { basename }

/** Read-only source stream helper used by tests and diagnostics. */
export function createSourceStream(filePath) {
  return createReadStream(filePath)
}
