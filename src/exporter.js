import { constants as fsConstants } from 'node:fs'
import { copyFile, mkdir, stat, utimes, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { categoryLabel, CATEGORY_GROUPS, VERDICTS } from './rubric.js'
import { safeFolderName } from './scan.js'

export function effectiveVerdict(photo) {
  if (photo.manualVerdict) return photo.manualVerdict
  return photo.analysis?.verdict ?? 'unrated'
}

export function selectionByRange(photos, range) {
  if (range === 'all') return photos.slice()
  if (range === 'pick') return photos.filter(photo => effectiveVerdict(photo) === 'pick')
  if (range === 'maybe') return photos.filter(photo => effectiveVerdict(photo) === 'maybe')
  if (range === 'reject') return photos.filter(photo => effectiveVerdict(photo) === 'reject')
  if (range === 'photos') return photos.filter(photo => photo.kind === 'image')
  throw Object.assign(new Error(`未知的导出范围：${range}`), { status: 400 })
}

export function groupFolder(groupBy, photo, locale = 'zh') {
  if (!groupBy || groupBy === 'none') return ''
  if (groupBy === 'verdict') {
    const verdict = effectiveVerdict(photo)
    const label = VERDICTS[verdict] ?? VERDICTS.unrated
    return safeFolderName(locale === 'en' ? label.en : label.zh)
  }
  const category = CATEGORY_GROUPS[groupBy]
  if (!category) throw Object.assign(new Error(`未知的分组维度：${groupBy}`), { status: 400 })
  const value = photo.analysis?.categories?.[groupBy]?.primary ?? 'other'
  return safeFolderName(categoryLabel(groupBy, value))
}

function timestamp() {
  const now = new Date()
  const part = (value, length = 2) => String(value).padStart(length, '0')
  return `${now.getFullYear()}${part(now.getMonth() + 1)}${part(now.getDate())}-${part(now.getHours())}${part(now.getMinutes())}${part(now.getSeconds())}`
}

export function defaultExportDestination(session) {
  const root = session.libraryRoot || session.sourceRoot
  return join(root, `xuantumiao-export-${timestamp()}`)
}

export function pathWithin(parent, child) {
  const a = parent.endsWith('/') ? parent : `${parent}/`
  return child === parent || child.startsWith(a)
}

async function existingFile(path) {
  try {
    return await stat(path)
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

async function uniqueTarget(directory, name) {
  const dot = name.lastIndexOf('.')
  const stem = dot > 0 ? name.slice(0, dot) : name
  const ext = dot > 0 ? name.slice(dot) : ''
  let candidate = join(directory, name)
  let counter = 1
  while (await existingFile(candidate)) {
    counter += 1
    candidate = join(directory, `${stem}-${counter}${ext}`)
  }
  return candidate
}

async function copyPreservingTime(source, destination) {
  await copyFile(source, destination, fsConstants.COPYFILE_EXCL)
  try {
    const info = await stat(source)
    await utimes(destination, info.atime, info.mtime)
  } catch {
    // Preserving timestamps is best-effort.
  }
}

/**
 * Copy selected originals into the destination. Grouping only changes folder
 * names; files are copied byte-for-byte and the source is never modified.
 */
export async function exportSelection({
  session, photos, destination, groupBy = 'none', locale = 'zh',
  signal, onProgress,
}) {
  const total = photos.length
  const groups = new Map()
  const items = []
  let copied = 0
  let skipped = 0
  let failed = 0
  const errors = []
  await mkdir(destination, { recursive: true })
  for (let index = 0; index < photos.length; index += 1) {
    if (signal?.aborted) {
      const error = new Error('任务已取消')
      error.name = 'AbortError'
      throw error
    }
    const photo = photos[index]
    const folder = groupFolder(groupBy, photo, locale)
    const targetDir = folder ? join(destination, folder) : destination
    const target = join(targetDir, basename(photo.path))
    try {
      await mkdir(targetDir, { recursive: true })
      const existing = await existingFile(target)
      if (existing) {
        const source = await stat(photo.path)
        if (existing.size === source.size) {
          skipped += 1
          groups.set(folder || '.', (groups.get(folder || '.') ?? 0) + 1)
          items.push({
            photoId: photo.id, name: photo.name, original: photo.path, exported: target,
            group: folder || '', verdict: effectiveVerdict(photo), score: photo.analysis?.overall ?? null,
            status: 'skipped',
          })
          onProgress?.(index + 1, total, photo)
          continue
        }
        const alternative = await uniqueTarget(targetDir, basename(photo.path))
        await copyPreservingTime(photo.path, alternative)
        copied += 1
        groups.set(folder || '.', (groups.get(folder || '.') ?? 0) + 1)
        items.push({
          photoId: photo.id, name: photo.name, original: photo.path, exported: alternative,
          group: folder || '', verdict: effectiveVerdict(photo), score: photo.analysis?.overall ?? null,
          status: 'copied',
        })
      } else {
        await copyPreservingTime(photo.path, target)
        copied += 1
        groups.set(folder || '.', (groups.get(folder || '.') ?? 0) + 1)
        items.push({
          photoId: photo.id, name: photo.name, original: photo.path, exported: target,
          group: folder || '', verdict: effectiveVerdict(photo), score: photo.analysis?.overall ?? null,
          status: 'copied',
        })
      }
    } catch (error) {
      if (error?.name === 'AbortError') throw error
      failed += 1
      errors.push({ file: photo.name, message: error.message })
      items.push({
        photoId: photo.id, name: photo.name, original: photo.path, exported: null,
        group: folder || '', verdict: effectiveVerdict(photo), score: photo.analysis?.overall ?? null,
        status: 'failed', error: error.message,
      })
    }
    onProgress?.(index + 1, total, photo)
  }
  const manifest = {
    generator: 'dsh-xuantumiao',
    generatorVersion: 1,
    sessionId: session.id,
    sessionTitle: session.title,
    generatedAt: new Date().toISOString(),
    groupBy: groupBy || 'none',
    rubric: session.lastProfile ?? session.photos?.find(photo => photo.analysis)?.analysis?.profile ?? null,
    groups: [...groups.entries()].map(([name, count]) => ({ name: name === '.' ? '' : name, count })),
    copied,
    skipped,
    failed,
    items,
  }
  await writeFile(join(destination, 'xuantumiao-export.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  return { destination, total, copied, skipped, failed, groups: manifest.groups, errors }
}
