import { execFile } from 'node:child_process'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, extname, join } from 'node:path'
import { promisify } from 'node:util'
import { naturalCompare } from './scan.js'

const execFileAsync = promisify(execFile)

/**
 * Similar-shot grouping settings. A 64-bit difference hash (dHash) decides
 * whether two previews look alike, but grouping only connects photos that also
 * share a capture-time, filename-sequence, or same-stem relationship. That
 * metadata gate keeps coarse hash collisions from chaining unrelated moments
 * together (especially in large mixed libraries).
 */
export const SIMILARITY_SETTINGS = Object.freeze({
  burstWindowMs: 3000,
  burstDistance: 14,
  sequenceWindow: 2,
  sequenceDistance: 8,
  sameStemDistance: 10,
})

const RAW_EXTENSIONS = new Set([
  '.3fr', '.arw', '.cr2', '.cr3', '.dng', '.fff', '.iiq', '.nef', '.nrw', '.orf',
  '.pef', '.raf', '.rw2', '.sr2', '.srf', '.srw', '.x3f',
])
const LOSSLESS_EXTENSIONS = new Set(['.tif', '.tiff', '.heic', '.heif', '.png', '.avif'])

const POPCOUNT = new Uint8Array(65536)
for (let index = 1; index < POPCOUNT.length; index += 1) {
  POPCOUNT[index] = POPCOUNT[index >> 1] + (index & 1)
}

/** Hamming distance between two hexadecimal difference hashes. */
export function hammingDistance(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || a.length !== b.length || a.length % 2) {
    return Infinity
  }
  if (!/^[0-9a-f]+$/i.test(a) || !/^[0-9a-f]+$/i.test(b)) return Infinity
  let distance = 0
  for (let index = 0; index < a.length; index += 2) {
    distance += POPCOUNT[parseInt(a.slice(index, index + 2), 16) ^ parseInt(b.slice(index, index + 2), 16)]
  }
  return distance
}

function hashParts(hash) {
  if (typeof hash !== 'string' || !/^[0-9a-f]{16}$/i.test(hash)) return null
  return [parseInt(hash.slice(0, 8), 16) >>> 0, parseInt(hash.slice(8, 16), 16) >>> 0]
}

function distanceOfParts(a, b) {
  return POPCOUNT[(a[0] ^ b[0]) >>> 16] + POPCOUNT[(a[0] ^ b[0]) & 0xffff]
    + POPCOUNT[(a[1] ^ b[1]) >>> 16] + POPCOUNT[(a[1] ^ b[1]) & 0xffff]
}

/**
 * Compute a 64-bit dHash via sips. The tiny BMP is read directly so the plugin
 * does not need an image-decoding dependency. Each preview produces the same
 * hash every time it is recalculated.
 */
export async function computeImageHash(imagePath) {
  const temp = await mkdtemp(join(tmpdir(), 'xuantumiao-hash-'))
  try {
    const output = join(temp, 'thumb.bmp')
    await execFileAsync('sips', ['-s', 'format', 'bmp', '-z', '8', '9', imagePath, '--out', output], {
      timeout: 30_000,
      maxBuffer: 1024 * 1024,
      windowsHide: true,
    })
    return bitmapHash(await readFile(output))
  } finally {
    await rm(temp, { recursive: true, force: true })
  }
}

function bitmapHash(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 54 || buffer[0] !== 0x42 || buffer[1] !== 0x4d) {
    throw new Error('图片哈希输入不是有效的 BMP')
  }
  const offset = buffer.readUInt32LE(10)
  const width = buffer.readInt32LE(18)
  const signedHeight = buffer.readInt32LE(22)
  const bitsPerPixel = buffer.readUInt16LE(28)
  const compression = buffer.readUInt32LE(30)
  const height = Math.abs(signedHeight)
  if (width <= 0 || height <= 0 || (bitsPerPixel !== 24 && bitsPerPixel !== 32) || compression !== 0) {
    throw new Error('图片哈希只支持未压缩的 24/32 位 BMP')
  }
  const bytesPerPixel = bitsPerPixel / 8
  const stride = Math.ceil((width * bytesPerPixel) / 4) * 4
  if (buffer.length < offset + stride * height) throw new Error('图片哈希 BMP 数据不完整')
  const topDown = signedHeight < 0
  let accumulator = 0
  let bitCount = 0
  let hash = ''
  for (let y = 0; y < height; y += 1) {
    const rowStart = offset + (topDown ? y : height - 1 - y) * stride
    const gray = new Array(width)
    for (let x = 0; x < width; x += 1) {
      const pixel = rowStart + x * bytesPerPixel
      const blue = buffer[pixel]
      const green = buffer[pixel + 1]
      const red = buffer[pixel + 2]
      gray[x] = Math.floor((red * 299 + green * 587 + blue * 114 + 500) / 1000)
    }
    for (let x = 0; x < width - 1; x += 1) {
      accumulator = (accumulator << 1) | (gray[x] < gray[x + 1] ? 1 : 0)
      bitCount += 1
      if (bitCount === 8) {
        hash += accumulator.toString(16).padStart(2, '0')
        accumulator = 0
        bitCount = 0
      }
    }
  }
  if (bitCount) hash += (accumulator << (8 - bitCount)).toString(16).padStart(2, '0')
  if (hash.length !== 16) throw new Error('图片哈希尺寸异常')
  return hash
}

function directoryOf(photo) {
  return photo.relPath ? dirname(String(photo.relPath)) : ''
}

function stemOf(photo) {
  const name = String(photo.name ?? photo.relPath ?? '')
  const ext = extname(name)
  return ext ? name.slice(0, -ext.length) : name
}

function metadataOf(photo, index) {
  const stem = stemOf(photo)
  const match = /^(.*?)(\d+)$/.exec(stem)
  return {
    index,
    directory: directoryOf(photo),
    stemKey: `${directoryOf(photo)}\u0000${stem.toLowerCase()}`,
    sequenceKey: match ? `${directoryOf(photo)}\u0000${match[1].toLowerCase()}` : null,
    sequenceNumber: match ? Number(match[2]) : null,
  }
}

function formatRank(photo) {
  const ext = String(photo.ext ?? extname(photo.name ?? '')).toLowerCase()
  if (RAW_EXTENSIONS.has(ext)) return 0
  if (LOSSLESS_EXTENSIONS.has(ext)) return 1
  return 2
}

function recommendationRank(a, b) {
  const score = Number(b.analysis?.overall ?? 0) - Number(a.analysis?.overall ?? 0)
  if (score) return score
  for (const key of ['focus', 'exposure', 'technical']) {
    const difference = Number(b.analysis?.scores?.[key] ?? 0) - Number(a.analysis?.scores?.[key] ?? 0)
    if (difference) return difference
  }
  const format = formatRank(a) - formatRank(b)
  if (format) return format
  return naturalCompare(String(a.name ?? ''), String(b.name ?? ''))
}

function pickRecommendation(members) {
  return members
    .filter(photo => photo.analysis && photo.analysis.verdict !== 'reject')
    .sort(recommendationRank)[0] ?? null
}

/**
 * Recompute only the recommendation marks for already formed similar groups.
 * Used after AI evaluation so grouping does not silently happen as a side
 * effect of scoring.
 */
export function refreshSimilarRecommendations(photos) {
  for (const photo of photos) photo.similarRecommended = false
  const grouped = new Map()
  for (const photo of photos) {
    if (photo.kind !== 'image' || !Number.isInteger(photo.similarGroup)) continue
    if (!grouped.has(photo.similarGroup)) grouped.set(photo.similarGroup, [])
    grouped.get(photo.similarGroup).push(photo)
  }
  let groups = 0
  let recommended = 0
  for (const members of grouped.values()) {
    if (members.length < 2) continue
    groups += 1
    const best = pickRecommendation(members)
    if (best) {
      best.similarRecommended = true
      recommended += 1
    }
  }
  return { groups, recommended }
}

/**
 * Group near-duplicate images and mark one recommendation per group. Scores
 * and verdicts stay untouched; recommendation only considers photos that the
 * analysis did not reject. Manual verdicts deliberately do not rewrite the AI
 * recommendation, so the suggested frame remains stable while reviewing.
 */
export function groupSimilarPhotos(photos, settings = {}) {
  const options = { ...SIMILARITY_SETTINGS, ...settings }
  for (const photo of photos) {
    photo.similarGroup = null
    photo.similarRecommended = false
  }
  const valid = []
  photos.forEach((photo, index) => {
    if (photo.kind !== 'image') return
    const parts = hashParts(photo.similarHash)
    if (!parts) return
    valid.push({
      photo,
      parts,
      metadata: metadataOf(photo, index),
      time: Number.isFinite(photo.mtimeMs) ? photo.mtimeMs : null,
    })
  })
  if (valid.length < 2) return { groups: [] }

  const parent = valid.map((_, index) => index)
  const find = (index) => {
    let root = index
    while (parent[root] !== root) root = parent[root]
    while (parent[index] !== index) {
      const next = parent[index]
      parent[index] = root
      index = next
    }
    return root
  }
  const union = (a, b) => {
    const rootA = find(a)
    const rootB = find(b)
    if (rootA !== rootB) parent[rootB] = rootA
  }

  for (let i = 0; i < valid.length; i += 1) {
    for (let j = i + 1; j < valid.length; j += 1) {
      const a = valid[i]
      const b = valid[j]
      const distance = distanceOfParts(a.parts, b.parts)
      if (distance > Math.max(options.burstDistance, options.sequenceDistance, options.sameStemDistance)) continue
      let similar = false
      if (distance <= options.sameStemDistance && a.metadata.stemKey === b.metadata.stemKey) {
        similar = true
      }
      if (!similar && distance <= options.burstDistance && a.time !== null && b.time !== null
        && Math.abs(a.time - b.time) <= options.burstWindowMs) {
        similar = true
      }
      if (!similar && distance <= options.sequenceDistance
        && a.metadata.sequenceKey && a.metadata.sequenceKey === b.metadata.sequenceKey
        && Math.abs(a.metadata.sequenceNumber - b.metadata.sequenceNumber) <= options.sequenceWindow) {
        similar = true
      }
      if (similar) union(i, j)
    }
  }

  const clusters = new Map()
  for (let index = 0; index < valid.length; index += 1) {
    const root = find(index)
    if (!clusters.has(root)) clusters.set(root, [])
    clusters.get(root).push(index)
  }
  const clustersOfSize = [...clusters.values()]
    .filter(members => members.length > 1)
    .sort((a, b) => a[0] - b[0])

  const groups = clustersOfSize.map((members, index) => {
    const recommended = pickRecommendation(members.map(member => valid[member].photo))
    const group = {
      id: index + 1,
      photoIds: members.map(member => valid[member].photo.id),
      recommendedId: recommended?.id ?? null,
    }
    for (const member of members) {
      const photo = valid[member].photo
      photo.similarGroup = group.id
      photo.similarRecommended = photo.id === group.recommendedId
    }
    return group
  })
  return { groups }
}
