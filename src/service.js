import { readFile, stat, mkdir } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { JobManager } from './jobs.js'
import { Store, pathExists, resolveHome, sessionId as newSessionId } from './store.js'
import { ensurePreview } from './preview.js'
import { computeImageHash, groupSimilarPhotos, refreshSimilarRecommendations } from './similar.js'
import {
  aiReady,
  batchList,
  callProvider,
  mapProviderResults,
  pingProvider,
  publicSettings,
} from './analyzer.js'
import {
  GROUP_DIMENSIONS,
  PROFILES,
  finalizeAnalysis,
  publicRubric,
} from './rubric.js'
import {
  absolutePath,
  buildPlan,
  copyPlan,
  isInside,
  outputPhotoId,
  scanFolder,
  statDirectory,
} from './scan.js'
import {
  defaultExportDestination,
  effectiveVerdict,
  exportSelection,
  selectionByRange,
} from './exporter.js'

function httpError(message, status = 400) {
  const error = new Error(message)
  error.status = status
  return error
}

function cleanText(value, max = 200) {
  return String(value ?? '').replace(/\u0000/g, '').trim().slice(0, max)
}

const VIDEO_MIME = {
  '.mp4': 'video/mp4', '.m4v': 'video/x-m4v', '.mov': 'video/quicktime', '.webm': 'video/webm',
  '.mkv': 'video/x-matroska', '.avi': 'video/x-msvideo', '.mts': 'video/mp2t', '.m2ts': 'video/mp2t',
  '.3gp': 'video/3gpp',
}

function dateStamp(date = new Date()) {
  const part = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}`
}

function summarizePhotos(photos) {
  const counts = { pick: 0, maybe: 0, reject: 0, unrated: 0 }
  let images = 0
  let videos = 0
  let analyzed = 0
  let manual = 0
  const similarGroupIds = new Set()
  for (const photo of photos) {
    if (photo.kind === 'image') images += 1
    else videos += 1
    if (photo.analysis) analyzed += 1
    if (photo.manualVerdict) manual += 1
    if (Number.isInteger(photo.similarGroup)) similarGroupIds.add(photo.similarGroup)
    counts[effectiveVerdict(photo)] += 1
  }
  return { total: photos.length, images, videos, analyzed, manual, similarGroups: similarGroupIds.size, counts }
}

function publicPhoto(photo) {
  return { ...photo, effectiveVerdict: effectiveVerdict(photo) }
}

function summarizeSession(session) {
  const stats = summarizePhotos(session.photos)
  const cover = session.photos.find(photo => photo.kind === 'image') ?? session.photos[0] ?? null
  return {
    id: session.id,
    title: session.title,
    sourceRoot: session.sourceRoot,
    libraryRoot: session.libraryRoot,
    createdAt: session.createdAt,
    updatedAt: session.updatedAt,
    ingest: session.ingest,
    lastProfile: session.lastProfile,
    stats,
    cover: cover ? { photoId: cover.id, kind: cover.kind } : null,
  }
}

function validateOpenAIStyleSection(source, target, { label, batchMax = 4 }) {
  if (source.baseUrl !== undefined) {
    const value = cleanText(source.baseUrl, 500)
    if (value) {
      let parsed
      try {
        parsed = new URL(value)
      } catch {
        throw httpError(`${label}地址不是有效 URL`)
      }
      if (!['http:', 'https:'].includes(parsed.protocol)) throw httpError(`${label}地址只支持 http/https`)
    }
    target.baseUrl = value
  }
  if (source.path !== undefined) {
    let path = cleanText(source.path, 200) || '/chat/completions'
    if (!path.startsWith('/')) path = `/${path}`
    target.path = path
  }
  if (source.model !== undefined) target.model = cleanText(source.model, 200)
  if (source.detail !== undefined) {
    if (!['low', 'high', 'auto'].includes(source.detail)) throw httpError('图片细节档位不支持')
    target.detail = source.detail
  }
  if (source.batchSize !== undefined) {
    const n = Number(source.batchSize)
    if (!Number.isInteger(n) || n < 1 || n > batchMax) throw httpError(`${label}的每批图片数需为 1–${batchMax}`)
    target.batchSize = n
  }
  if (source.maxTokens !== undefined) {
    const n = Number(source.maxTokens)
    if (!Number.isInteger(n) || n < 256 || n > 8192) throw httpError('最大输出 token 需在 256–8192 之间')
    target.maxTokens = n
  }
  if (source.timeoutSec !== undefined) {
    const n = Number(source.timeoutSec)
    if (!Number.isFinite(n) || n < 10 || n > 600) throw httpError('超时时间需在 10–600 秒之间')
    target.timeoutSec = Math.round(n)
  }
  if (source.outputLanguage !== undefined) {
    if (!['zh', 'en'].includes(source.outputLanguage)) throw httpError('评语语言不支持')
    target.outputLanguage = source.outputLanguage
  }
  if (source.clearKey) target.apiKey = ''
  else if (typeof source.apiKey === 'string' && source.apiKey.trim()) target.apiKey = source.apiKey.trim()
}

function validateSettingsPatch(patch, current) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) throw httpError('设置格式不正确')
  const next = structuredClone(current)
  if (patch.provider !== undefined) {
    if (!['openai', 'local', 'custom'].includes(patch.provider)) throw httpError('未知的模型来源')
    next.provider = patch.provider
  }
  if (patch.defaultProfile !== undefined) {
    if (!PROFILES[patch.defaultProfile]) throw httpError('未知的评价方案')
    next.defaultProfile = patch.defaultProfile
  }
  if (patch.openai && typeof patch.openai === 'object') {
    validateOpenAIStyleSection(patch.openai, next.openai, { label: 'OpenAI 兼容接口', batchMax: 4 })
  }
  if (patch.local && typeof patch.local === 'object') {
    validateOpenAIStyleSection(patch.local, next.local, { label: '本地模型', batchMax: 4 })
  }
  if (patch.custom && typeof patch.custom === 'object') {
    const source = patch.custom
    const target = next.custom
    if (source.endpoint !== undefined) {
      const value = cleanText(source.endpoint, 600)
      if (value) {
        let parsed
        try {
          parsed = new URL(value)
        } catch {
          throw httpError('自定义分析器地址不是有效 URL')
        }
        if (!['http:', 'https:'].includes(parsed.protocol)) throw httpError('自定义分析器地址只支持 http/https')
      }
      target.endpoint = value
    }
    if (source.authHeader !== undefined) target.authHeader = cleanText(source.authHeader, 80) || 'Authorization'
    if (source.authScheme !== undefined) target.authScheme = cleanText(source.authScheme, 40)
    if (source.batchSize !== undefined) {
      const n = Number(source.batchSize)
      if (!Number.isInteger(n) || n < 1 || n > 8) throw httpError('自定义分析器每批图片数需为 1–8')
      target.batchSize = n
    }
    if (source.timeoutSec !== undefined) {
      const n = Number(source.timeoutSec)
      if (!Number.isFinite(n) || n < 10 || n > 600) throw httpError('超时时间需在 10–600 秒之间')
      target.timeoutSec = Math.round(n)
    }
    if (source.outputLanguage !== undefined) {
      if (!['zh', 'en'].includes(source.outputLanguage)) throw httpError('评语语言不支持')
      target.outputLanguage = source.outputLanguage
    }
    if (source.clearToken) target.token = ''
    else if (typeof source.token === 'string' && source.token.trim()) target.token = source.token.trim()
  }
  return next
}

export class XuantumiaoService {
  constructor(ctx = null, { home } = {}) {
    this.ctx = ctx
    this.store = new Store(home ?? resolveHome())
    this.jobs = new JobManager()
    this.sessions = new Map()
    this.settings = null
    this.initPromise = null
  }

  init() {
    if (!this.initPromise) this.initPromise = this._init()
    return this.initPromise
  }

  async _init() {
    await this.store.init()
    this.settings = await this.store.readSettings()
    const ids = await this.store.listSessionIds()
    for (const id of ids) {
      try {
        const session = await this.store.readSession(id)
        if (session?.id && Array.isArray(session.photos)) this.sessions.set(id, session)
      } catch (error) {
        console.warn(`[xuantumiao] skipped unreadable session ${id}: ${error.message}`)
      }
    }
  }

  async ready() {
    await this.init()
  }

  async state() {
    await this.ready()
    return {
      settings: publicSettings(this.settings),
      rubric: publicRubric(),
      sessions: this.listSessionSummaries(),
      activeJobs: [...this.jobs.active.values()].map(job => this.jobs.public(job)),
    }
  }

  listSessionSummaries() {
    return [...this.sessions.values()]
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
      .map(summarizeSession)
  }

  requireSession(id) {
    const session = this.sessions.get(String(id))
    if (!session) throw httpError('找不到这个拍摄场次，可能已经被删除', 404)
    return session
  }

  async getSession(id) {
    await this.ready()
    const session = this.requireSession(id)
    return {
      ...session,
      photos: session.photos.map(publicPhoto),
      stats: summarizePhotos(session.photos),
    }
  }

  async touchSession(session) {
    session.updatedAt = new Date().toISOString()
    await this.store.writeSession(session)
  }

  async updateSettings(patch) {
    await this.ready()
    const next = validateSettingsPatch(patch, this.settings)
    this.settings = next
    await this.store.writeSettings(next)
    return publicSettings(next)
  }

  async testSettings() {
    await this.ready()
    return pingProvider(this.settings)
  }

  async startIngest(input = {}) {
    await this.ready()
    const source = absolutePath(cleanText(input.source, 2000))
    if (!source) throw httpError('请选择素材文件夹')
    await statDirectory(source)
    const copyRequested = input.copy !== false
    let workingDir = absolutePath(cleanText(input.workingDir, 2000))
    if (!copyRequested && workingDir) {
      throw httpError('已选择“不复制”时请不要填写工作文件夹')
    }
    let libraryRoot = source
    let destination = source
    if (copyRequested && workingDir) {
      await mkdir(workingDir, { recursive: true })
      await statDirectory(workingDir)
      if (resolve(workingDir) !== resolve(source)) {
        if (isInside(source, workingDir)) {
          throw httpError('工作文件夹不能位于素材文件夹内部，否则复制出来的文件会被再次扫描')
        }
        if (isInside(workingDir, source)) {
          throw httpError('素材文件夹不能位于工作文件夹内部，请换一个独立的素材目录')
        }
        libraryRoot = resolve(workingDir)
        destination = resolve(workingDir)
      }
    }
    const title = cleanText(input.title, 80) || `${basename(source)} · ${dateStamp()}`
    const job = this.jobs.create({ type: 'ingest', exclusiveKey: 'ingest', title })
    job.phase = 'scan'
    job.message = '正在扫描素材'
    this.jobs.start(job, async (job, signal) => this._runIngest(job, signal, {
      source, destination, libraryRoot, title, copy: destination !== source,
    }))
    return this.jobs.public(job)
  }

  async _runIngest(job, signal, { source, destination, libraryRoot, title, copy }) {
    const scan = await scanFolder(source, { signal })
    const files = scan.files
    if (!files.length) {
      throw httpError('这个文件夹里没有找到支持的照片或视频', 400)
    }
    job.total = files.length
    job.phase = copy ? 'copy' : 'scan'
    job.message = copy ? '正在复制原片' : '正在建立索引'

    let accepted = files.map(file => ({ ...file, newPath: join(source, file.relPath) }))
    let copySummary = { copied: 0, skipped: 0, failed: 0, errors: [] }
    if (copy) {
      const plan = buildPlan(files, source, destination)
      const result = await copyPlan(plan, {
        signal,
        concurrency: 4,
        onProgress: (processed, item, outcome) => {
          job.processed = processed
          if (outcome?.status === 'copied') {
            job.succeeded += 1
            copySummary.copied += 1
          } else if (outcome?.status === 'skipped') {
            job.skipped += 1
            copySummary.skipped += 1
          } else if (outcome?.status === 'failed') {
            job.failed += 1
            copySummary.failed += 1
          }
          job.message = `正在复制 ${processed}/${files.length}`
        },
      })
      copySummary.errors = result.errors
      accepted = files
        .map((file, index) => ({ file, outcome: result.results[index] }))
        .filter(({ outcome }) => outcome && (outcome.status === 'copied' || outcome.status === 'skipped'))
        .map(({ file, outcome }) => ({
          ...file,
          newPath: join(destination, file.relPath),
          copyStatus: outcome.status,
        }))
      if (!accepted.length) {
        const reason = result.errors[0]?.message ? `：${result.errors[0].message}` : ''
        throw httpError(`没有文件成功复制到工作文件夹${reason}`, 400)
      }
    } else {
      job.processed = files.length
      job.succeeded = files.length
      job.message = '正在建立索引'
    }

    let id = newSessionId()
    while (await pathExists(this.store.sessionPath(id))) id = newSessionId()
    const now = new Date().toISOString()
    const session = {
      id,
      title,
      sourceRoot: source,
      libraryRoot,
      createdAt: now,
      updatedAt: now,
      lastProfile: this.settings.defaultProfile,
      similarGroupedAt: null,
      ingest: {
        mode: copy ? 'copy' : 'in-place',
        destination: copy ? destination : null,
        sourceCount: files.length,
        copied: copySummary.copied,
        skipped: copySummary.skipped,
        failed: copySummary.failed,
        errors: copySummary.errors.slice(0, 20),
        scanSkipped: scan.skipped,
      },
      photos: accepted.map((file, index) => ({
        id: outputPhotoId(index),
        name: file.name,
        path: file.newPath,
        relPath: file.relPath,
        kind: file.kind,
        ext: file.ext,
        size: file.size,
        mtimeMs: file.mtimeMs,
        analysis: null,
        manualVerdict: null,
        aiError: null,
        similarHash: null,
        similarGroup: null,
        similarRecommended: false,
        importedAt: now,
      })),
    }
    this.sessions.set(id, session)
    await this.store.writeSession(session)
    job.total = files.length
    job.processed = files.length
    return {
      sessionId: id,
      title,
      photos: session.photos.filter(photo => photo.kind === 'image').length,
      videos: session.photos.filter(photo => photo.kind === 'video').length,
      copied: copySummary.copied,
      skipped: copySummary.skipped,
      failed: copySummary.failed,
      errors: copySummary.errors.slice(0, 20),
      session: summarizeSession(session),
    }
  }

  async startGrouping(sessionId) {
    await this.ready()
    const session = this.requireSession(sessionId)
    if (this.jobs.activeForSession(session.id)) {
      throw httpError('这个场次还有任务在进行中，请等它结束或先取消', 409)
    }
    const images = session.photos.filter(photo => photo.kind === 'image')
    if (!images.length) throw httpError('这个场次里没有可分组照片')
    const job = this.jobs.create({ type: 'group', sessionId: session.id, title: '相似分组' })
    job.phase = 'group'
    job.total = images.length
    job.message = `准备分组 0/${images.length}`
    this.jobs.start(job, async (job, signal) => this._runGroup(job, signal, session))
    return this.jobs.public(job)
  }

  async _runGroup(job, signal, session) {
    const images = session.photos.filter(photo => photo.kind === 'image')
    const failures = []
    let failed = 0
    job.phase = 'group'
    const abort = () => {
      const error = new Error('任务已取消')
      error.name = 'AbortError'
      return error
    }
    try {
      for (let index = 0; index < images.length; index += 1) {
        if (signal.aborted) throw abort()
        const photo = images[index]
        job.message = `正在计算相似哈希 ${index + 1}/${images.length}`
        if (!/^[0-9a-f]{16}$/i.test(photo.similarHash ?? '')) {
          try {
            const previewPath = this.store.previewPath(session.id, photo.id)
            await ensurePreview({ sourcePath: photo.path, previewPath })
            photo.similarHash = await computeImageHash(previewPath)
          } catch (error) {
            failed += 1
            failures.push(`${photo.name}：${error.message}`)
          }
        }
        job.processed = index + 1
        job.succeeded = job.processed - failed
        job.failed = failed
        if (signal.aborted) throw abort()
      }
      const result = groupSimilarPhotos(session.photos)
      session.similarGroupedAt = new Date().toISOString()
      job.processed = images.length
      job.succeeded = images.length - failed
      job.failed = failed
      return {
        sessionId: session.id,
        images: images.length,
        failed,
        groups: result.groups.length,
        recommended: result.groups.filter(group => group.recommendedId).length,
        failures: failures.slice(0, 20),
      }
    } finally {
      job.processed = images.length
      job.succeeded = images.length - failed
      job.failed = failed
      await this.touchSession(session).catch(() => {})
    }
  }

  async startAnalyze(input = {}) {
    await this.ready()
    const session = this.requireSession(input.sessionId)
    const profile = PROFILES[input.profile] ? input.profile : session.lastProfile || this.settings.defaultProfile || 'general'
    if (this.jobs.activeForSession(session.id)) {
      throw httpError('这个场次还有任务在进行中，请等它结束或先取消', 409)
    }
    const readiness = aiReady(this.settings)
    if (!readiness.ready) throw httpError(`${readiness.reason}。请到“模型”页完成配置。`)
    let images = session.photos.filter(photo => photo.kind === 'image')
    if (Array.isArray(input.photoIds) && input.photoIds.length) {
      const wanted = new Set(input.photoIds.map(String))
      images = images.filter(photo => wanted.has(photo.id))
    } else if ((input.scope ?? 'pending') === 'pending') {
      images = images.filter(photo => !photo.analysis)
    } else if (input.scope !== 'all') {
      throw httpError('未知的筛图范围')
    }
    if (!images.length) throw httpError('没有需要评分的照片')

    const job = this.jobs.create({ type: 'analyze', sessionId: session.id, title: '筛选' })
    job.phase = 'analyze'
    job.total = images.length
    job.message = `准备评分 0/${images.length}`
    session.lastProfile = profile
    this.jobs.start(job, async (job, signal) => this._runAnalyze(job, signal, session, images, profile))
    return this.jobs.public(job)
  }

  async _loadImagePayload(photo, sessionId) {
    const previewPath = this.store.previewPath(sessionId, photo.id)
    let path
    try {
      path = await ensurePreview({ sourcePath: photo.path, previewPath })
    } catch (error) {
      throw new Error(`无法读取画面：${error.message}`)
    }
    const buffer = await readFile(path)
    return {
      id: photo.id,
      filename: photo.name,
      kind: 'image',
      mimeType: 'image/jpeg',
      base64: buffer.toString('base64'),
    }
  }

  async _runAnalyze(job, signal, session, images, profile) {
    const settings = this.settings
    const provider = ['custom', 'local'].includes(settings.provider) ? settings.provider : 'openai'
    const providerSettings = provider === 'custom' ? settings.custom : provider === 'local' ? settings.local : settings.openai
    const batches = batchList(images, providerSettings.batchSize)
    let succeeded = 0
    let failed = 0
    const failures = []
    const total = images.length
    job.phase = 'analyze'
    try {
      for (const batch of batches) {
        if (signal.aborted) {
          const error = new Error('任务已取消')
          error.name = 'AbortError'
          throw error
        }
        const payloads = []
        for (const photo of batch) {
          try {
            payloads.push(await this._loadImagePayload(photo, session.id))
          } catch (error) {
            photo.aiError = error.message
            failed += 1
            job.failed = failed
            job.processed += 1
            failures.push(`${photo.name}：${error.message}`)
          }
        }
        if (!payloads.length) continue
        let response
        try {
          response = await callProvider(settings, payloads, profile, { signal })
        } catch (error) {
          if (error?.name === 'AbortError' || signal.aborted) throw error
          if (succeeded === 0) throw error
          // The service worked before; try each remaining image on its own so
          // one bad frame cannot sink a whole batch.
          for (const payload of payloads) {
            try {
              const single = await callProvider(settings, [payload], profile, { signal })
              const mapped = mapProviderResults(single.raw, [payload.id], payload.id)
              const normalized = mapped.get(payload.id)
              if (!normalized) throw new Error('模型没有返回这张照片的结果')
              const photo = batch.find(row => row.id === payload.id)
              photo.analysis = finalizeAnalysis(normalized, {
                provider, model: single.model || providerSettings.model || 'unknown', profile,
              })
              photo.aiError = null
              succeeded += 1
              job.succeeded = succeeded
            } catch (singleError) {
              if (singleError?.name === 'AbortError' || signal.aborted) throw singleError
              const photo = batch.find(row => row.id === payload.id)
              if (photo) {
                photo.aiError = singleError.message
                failed += 1
                job.failed = failed
                failures.push(`${photo.name}：${singleError.message}`)
              }
            }
            job.processed += 1
            job.message = `正在评分 ${Math.min(job.processed, total)}/${total}`
          }
          await this.touchSession(session)
          continue
        }
        let mapped
        try {
          mapped = mapProviderResults(response.raw, payloads.map(payload => payload.id), payloads[0].id)
        } catch (error) {
          if (succeeded === 0) throw error
          mapped = new Map()
        }
        for (const payload of payloads) {
          const photo = batch.find(row => row.id === payload.id)
          if (!photo) continue
          let normalized = mapped.get(payload.id)
          if (!normalized) {
            // Missing id or malformed row: retry this single frame once.
            try {
              const single = await callProvider(settings, [payload], profile, { signal })
              const singleMap = mapProviderResults(single.raw, [payload.id], payload.id)
              normalized = singleMap.get(payload.id)
            } catch (error) {
              if (error?.name === 'AbortError' || signal.aborted) throw error
              photo.aiError = error.message
              failed += 1
              job.failed = failed
              failures.push(`${photo.name}：${error.message}`)
              job.processed += 1
              job.message = `正在评分 ${Math.min(job.processed, total)}/${total}`
              continue
            }
          }
          if (!normalized) {
            photo.aiError = '模型没有返回这张照片的评分结果'
            failed += 1
            job.failed = failed
            failures.push(`${photo.name}：模型没有返回评分结果`)
          } else {
            photo.analysis = finalizeAnalysis(normalized, {
              provider,
              model: response.model || providerSettings.model || 'unknown',
              profile,
            })
            photo.aiError = null
            succeeded += 1
            job.succeeded = succeeded
          }
          job.processed += 1
          job.message = `正在评分 ${Math.min(job.processed, total)}/${total}`
        }
        await this.touchSession(session)
      }
      let similarGroups = 0
      try {
        similarGroups = refreshSimilarRecommendations(session.photos).groups
      } catch (error) {
        console.warn(`[xuantumiao] similar recommendation refresh failed: ${error.message}`)
      }
      const counts = { pick: 0, maybe: 0, reject: 0, unrated: 0 }
      for (const photo of session.photos) counts[effectiveVerdict(photo)] += 1
      return {
        sessionId: session.id,
        analyzed: succeeded,
        failed,
        total,
        profile,
        counts,
        similarGroups,
        failures: failures.slice(0, 20),
      }
    } finally {
      job.processed = total
      job.succeeded = succeeded
      job.failed = failed
      await this.touchSession(session).catch(() => {})
    }
  }

  async setDecision(sessionId, photoId, decision) {
    await this.ready()
    const session = this.requireSession(sessionId)
    const photo = session.photos.find(row => row.id === String(photoId))
    if (!photo) throw httpError('找不到这张照片', 404)
    if (![null, 'pick', 'maybe', 'reject'].includes(decision)) throw httpError('人工判断只能是留、待定或弃')
    photo.manualVerdict = decision
    await this.touchSession(session)
    return { ok: true, photo: publicPhoto(photo), stats: summarizePhotos(session.photos) }
  }

  async startExport(input = {}) {
    await this.ready()
    const session = this.requireSession(input.sessionId)
    if (this.jobs.activeForSession(session.id)) {
      throw httpError('这个场次还有任务在进行中，请等它结束或先取消', 409)
    }
    let selected
    if (Array.isArray(input.photoIds) && input.photoIds.length) {
      const wanted = new Set(input.photoIds.map(String))
      selected = session.photos.filter(photo => wanted.has(photo.id))
    } else {
      selected = selectionByRange(session.photos, input.range ?? 'pick')
    }
    if (!selected.length) throw httpError('当前范围内没有可导出的文件')
    const groupBy = input.groupBy || 'none'
    if (groupBy !== 'none' && !GROUP_DIMENSIONS.some(group => group.key === groupBy)) {
      throw httpError('未知的分组方式')
    }
    const locale = input.locale === 'en' ? 'en' : 'zh'
    let destination
    if (cleanText(input.destination, 2000)) {
      destination = absolutePath(cleanText(input.destination, 2000))
    } else {
      destination = defaultExportDestination(session)
    }
    if (resolve(destination) === resolve(session.libraryRoot) || resolve(destination) === resolve(session.sourceRoot)) {
      throw httpError('导出文件夹不能直接使用素材根目录，请选择一个新的子文件夹')
    }
    const job = this.jobs.create({ type: 'export', sessionId: session.id, title: '导出精选' })
    job.phase = 'export'
    job.total = selected.length
    job.message = `准备导出 0/${selected.length}`
    this.jobs.start(job, async (job, signal) => {
      const result = await exportSelection({
        session, photos: selected, destination, groupBy, locale, signal,
        onProgress: (processed, total) => {
          job.processed = processed
          job.total = total
          job.message = `正在导出 ${processed}/${total}`
        },
      })
      job.processed = result.total
      job.succeeded = result.copied
      job.skipped = result.skipped
      job.failed = result.failed
      return { ...result, sessionId: session.id, groupBy, locale }
    })
    return this.jobs.public(job)
  }

  async deleteSession(sessionId) {
    await this.ready()
    const session = this.requireSession(sessionId)
    if (this.jobs.activeForSession(session.id)) throw httpError('这个场次还有任务在进行中，请先取消任务', 409)
    await this.store.removeSession(session.id)
    this.sessions.delete(session.id)
    return { ok: true }
  }

  async previewFile(sessionId, photoId) {
    await this.ready()
    const session = this.requireSession(sessionId)
    const photo = session.photos.find(row => row.id === String(photoId))
    if (!photo) throw httpError('找不到这张照片', 404)
    const previewPath = this.store.previewPath(session.id, photo.id)
    await ensurePreview({ sourcePath: photo.path, previewPath })
    return { path: previewPath, mimeType: 'image/jpeg', photo }
  }

  /** Original video stream for the browser's native video preview. */
  async sourceFile(sessionId, photoId) {
    await this.ready()
    const session = this.requireSession(sessionId)
    const photo = session.photos.find(row => row.id === String(photoId))
    if (!photo) throw httpError('找不到这张照片', 404)
    if (photo.kind !== 'video') throw httpError('只有视频提供原始文件预览', 400)
    let info
    try {
      info = await stat(photo.path)
    } catch {
      throw httpError('视频文件已经不在原位置', 404)
    }
    return { path: photo.path, size: info.size, mimeType: VIDEO_MIME[photo.ext] || 'video/mp4' }
  }

  cancelJob(jobId) {
    const job = this.jobs.cancel(jobId)
    if (!job) throw httpError('找不到这个任务', 404)
    return this.jobs.public(job)
  }

  getJob(jobId) {
    const job = this.jobs.get(jobId)
    if (!job) throw httpError('找不到这个任务', 404)
    return this.jobs.public(job)
  }

  async waitForJob(jobId, signal) {
    const job = this.jobs.get(jobId)
    if (!job) throw httpError('找不到这个任务', 404)
    return this.jobs.wait(job, signal)
  }

  dispose() {
    this.jobs.dispose()
  }
}
