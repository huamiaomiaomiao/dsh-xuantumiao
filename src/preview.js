import { execFile } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { basename, dirname, extname, join } from 'node:path'
import { promisify } from 'node:util'
import { fileKind } from './scan.js'

const execFileAsync = promisify(execFile)
const PREVIEW_LONG_EDGE = 1280
const PREVIEW_QUALITY = 82

class Semaphore {
  constructor(limit) {
    this.limit = limit
    this.active = 0
    this.queue = []
  }
  async use(task) {
    if (this.active >= this.limit) await new Promise(resolve => this.queue.push(resolve))
    this.active += 1
    try {
      return await task()
    } finally {
      this.active -= 1
      const next = this.queue.shift()
      if (next) next()
    }
  }
}

const nativeQueue = new Semaphore(3)

async function fileReady(path) {
  try {
    const info = await stat(path)
    return info.isFile() && info.size > 0
  } catch {
    return false
  }
}

async function run(command, args, timeoutMs = 60_000) {
  try {
    const { stdout, stderr } = await execFileAsync(command, args, {
      timeout: timeoutMs,
      maxBuffer: 1024 * 1024,
      windowsHide: true,
    })
    return { ok: true, stdout, stderr }
  } catch (error) {
    return { ok: false, stdout: error.stdout ?? '', stderr: error.stderr ?? '', message: error.message }
  }
}

async function sipsConvert(source, destination, longEdge = PREVIEW_LONG_EDGE) {
  const args = ['-Z', String(longEdge), '-s', 'format', 'jpeg', '-s', 'formatOptions', String(PREVIEW_QUALITY), source, '--out', destination]
  const result = await run('sips', args)
  if (await fileReady(destination)) return true
  return result.ok && (await fileReady(destination))
}

/**
 * RAW containers (ARW, CR2/CR3, NEF, DNG, RAF, ORF, RW2...) usually embed one
 * or more camera-rendered JPEG previews. If ImageIO cannot open a RAW format,
 * the largest embedded JPEG is a useful last-resort preview source.
 */
export function findLargestEmbeddedJpeg(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 16) return null
  const soi = Buffer.from([0xff, 0xd8, 0xff])
  const eoi = Buffer.from([0xff, 0xd9])
  let best = null
  let from = 0
  while (true) {
    const start = buffer.indexOf(soi, from)
    if (start < 0) break
    const end = buffer.indexOf(eoi, start + 3)
    if (end > start) {
      const length = end + 2 - start
      if (length >= 8 * 1024 && (!best || length > best.length)) {
        best = { start, end: end + 2, length }
      }
    }
    from = start + 3
  }
  return best
}

async function embeddedJpegPreview(source, destination) {
  let info
  try {
    info = await stat(source)
  } catch {
    return false
  }
  if (info.size < 16 * 1024 || info.size > 220 * 1024 * 1024) return false
  let buffer
  try {
    buffer = await readFile(source)
  } catch {
    return false
  }
  const found = findLargestEmbeddedJpeg(buffer)
  if (!found) return false
  const temp = await mkdtemp(join(tmpdir(), 'xuantumiao-raw-'))
  try {
    const extracted = join(temp, 'embedded.jpg')
    await writeFile(extracted, buffer.subarray(found.start, found.end))
    // Re-encode through sips so the cached preview is still a <=1280px JPEG.
    return await sipsConvert(extracted, destination)
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
}

async function quickLookPreview(source, destination, longEdge = PREVIEW_LONG_EDGE) {
  const temp = await mkdtemp(join(tmpdir(), 'xuantumiao-ql-'))
  try {
    const result = await run('qlmanage', ['-t', '-s', String(longEdge * 2), '-o', temp, source], 90_000)
    if (!result.ok) return false
    const outputs = (await readdir(temp)).filter(name => /\.(png|jpe?g|tiff?)$/i.test(name))
    if (!outputs.length) return false
    const generated = join(temp, outputs[0])
    if (extname(generated).toLowerCase() === '.jpg' || extname(generated).toLowerCase() === '.jpeg') {
      await copyFile(generated, destination)
      return fileReady(destination)
    }
    const converted = await sipsConvert(generated, destination, longEdge)
    return converted || false
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
}

/**
 * Create (or reuse) a browser-safe JPEG preview. RAW and HEIC files go through
 * macOS ImageIO via `sips`, with Quick Look as a fallback for unusual formats
 * and for video posters. On non-macOS systems common web formats still work.
 */
export async function ensurePreview({ sourcePath, previewPath, onError }) {
  if (await fileReady(previewPath)) return previewPath
  const kind = fileKind(sourcePath)
  if (!kind) throw new Error('不支持的文件类型')
  await mkdir(dirname(previewPath), { recursive: true, mode: 0o700 })
  const created = await nativeQueue.use(async () => {
    if (await fileReady(previewPath)) return true
    const platform = process.platform
    if (platform === 'darwin') {
      if (kind === 'image') {
        if (await sipsConvert(sourcePath, previewPath)) return true
        if (await quickLookPreview(sourcePath, previewPath)) return true
        if (await embeddedJpegPreview(sourcePath, previewPath)) return true
      } else {
        if (await quickLookPreview(sourcePath, previewPath)) return true
      }
    }
    if (kind === 'image') {
      const ext = extname(sourcePath).toLowerCase()
      if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
        try {
          await copyFile(sourcePath, previewPath)
          return fileReady(previewPath)
        } catch (error) {
          onError?.(error)
        }
      }
    }
    return false
  })
  if (!created) {
    const error = new Error('无法为这个文件生成预览；素材仍会原样导出')
    error.status = 415
    throw error
  }
  return previewPath
}

export async function previewInfo(previewPath) {
  const info = await stat(previewPath)
  return { path: previewPath, size: info.size }
}

export { PREVIEW_LONG_EDGE, PREVIEW_QUALITY, basename }
