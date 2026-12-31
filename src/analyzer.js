import {
  DIMENSION_KEYS,
  GATE_LABELS,
  RUBRIC_VERSION,
  THRESHOLDS,
  buildSystemPrompt,
  buildUserText,
  normalizeAiResult,
} from './rubric.js'

export const ANALYZER_PROTOCOL = 'xuantumiao-analyzer-v1'

function openAILikeSlot(settings) {
  return settings.provider === 'local' ? settings.local : settings.openai
}

function withOpenAISlot(settings, slot) {
  return { ...settings, openai: slot }
}

export function aiReady(settings) {
  if (settings.provider === 'custom') {
    return { ready: Boolean(settings.custom?.endpoint?.trim()), reason: settings.custom?.endpoint?.trim() ? '' : '请填写自定义分析器地址' }
  }
  if (settings.provider === 'local') {
    const baseUrl = settings.local?.baseUrl?.trim()
    const model = settings.local?.model?.trim()
    if (!baseUrl || !model) return { ready: false, reason: '请填写本地模型地址和模型名称' }
    return { ready: true, reason: '' }
  }
  const baseUrl = settings.openai?.baseUrl?.trim()
  const model = settings.openai?.model?.trim()
  if (!baseUrl || !model) return { ready: false, reason: '请填写接口地址和模型名称' }
  return { ready: true, reason: '' }
}

function maskedKeySection(section = {}) {
  return { ...section, apiKey: '', hasKey: Boolean(section.apiKey), keyHint: section.apiKey ? section.apiKey.slice(-4) : '' }
}

export function publicSettings(settings) {
  const readiness = aiReady(settings)
  const openai = maskedKeySection(settings.openai)
  const local = maskedKeySection(settings.local)
  const custom = { ...settings.custom, token: '', hasToken: Boolean(settings.custom?.token), tokenHint: settings.custom?.token ? settings.custom.token.slice(-4) : '' }
  return {
    version: settings.version,
    provider: settings.provider,
    defaultProfile: settings.defaultProfile,
    openai,
    local,
    custom,
    aiReady: readiness.ready,
    aiReadyReason: readiness.reason,
  }
}

export function resolveOpenAIUrl(settings) {
  const base = String(settings.openai?.baseUrl ?? '').trim().replace(/\/+$/, '')
  if (!base) throw new Error('请先填写 OpenAI 兼容接口地址')
  let path = String(settings.openai?.path ?? '/chat/completions').trim()
  if (!path) path = '/chat/completions'
  if (!path.startsWith('/')) path = `/${path}`
  if (base.endsWith(path)) return base
  return `${base}${path}`
}

function isRetryable(status) {
  return status === 408 || status === 409 || status === 425 || status === 429 || status >= 500
}

function abortError() {
  const error = new Error('任务已取消')
  error.name = 'AbortError'
  return error
}

function timeoutSignal(seconds, outerSignal) {
  const ms = Math.max(5, Number(seconds) || 120) * 1000
  const controller = new AbortController()
  let timedOut = false
  const timer = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, ms)
  const outerAbort = () => controller.abort(outerSignal.reason)
  if (outerSignal) {
    if (outerSignal.aborted) controller.abort(outerSignal.reason)
    else outerSignal.addEventListener('abort', outerAbort, { once: true })
  }
  return {
    signal: controller.signal,
    cleanup() {
      clearTimeout(timer)
      outerSignal?.removeEventListener('abort', outerAbort)
    },
    timedOut: () => timedOut,
  }
}

async function sleep(ms, signal) {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = () => {
      clearTimeout(timer)
      reject(signal.reason || abortError())
    }
    if (signal) {
      if (signal.aborted) onAbort()
      else signal.addEventListener('abort', onAbort, { once: true })
    }
  })
}

async function fetchWithRetry(url, init, { signal, retries = 2, fetchImpl = fetch, label = '模型服务' } = {}) {
  let attempt = 0
  while (true) {
    if (signal?.aborted) throw signal.reason || abortError()
    let response
    try {
      response = await fetchImpl(url, { ...init, signal })
    } catch (error) {
      if (signal?.aborted) throw signal.reason || abortError()
      if (attempt >= retries) {
        const wrapped = new Error(`${label} 连接失败：${error.message || error}`)
        wrapped.status = 502
        throw wrapped
      }
      attempt += 1
      await sleep(600 * attempt, signal)
      continue
    }
    const text = await response.text().catch(() => '')
    if (!response.ok) {
      if (isRetryable(response.status) && attempt < retries) {
        attempt += 1
        await sleep(600 * attempt, signal)
        continue
      }
      const detail = text.replace(/\s+/g, ' ').slice(0, 500)
      const error = new Error(`${label} 返回 HTTP ${response.status}${detail ? `：${detail}` : ''}`)
      error.status = response.status >= 500 ? 502 : 400
      throw error
    }
    try {
      return text ? JSON.parse(text) : {}
    } catch {
      const error = new Error(`${label} 返回的不是 JSON`)
      error.status = 502
      throw error
    }
  }
}

function contentText(content) {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content.map((part) => {
      if (typeof part === 'string') return part
      if (part && typeof part === 'object' && (part.type === 'text' || part.type === 'output_text')) return part.text ?? ''
      return ''
    }).join('')
  }
  if (content && typeof content === 'object' && typeof content.text === 'string') return content.text
  return ''
}

export function parseJsonLoose(text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('模型没有返回内容')
  let trimmed = text.trim()
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(trimmed)
  if (fence) trimmed = fence[1].trim()
  try {
    return JSON.parse(trimmed)
  } catch {
    // Models often prepend a sentence; try the outermost JSON span.
    const starts = [trimmed.indexOf('{'), trimmed.indexOf('[')].filter(index => index >= 0)
    if (!starts.length) throw new Error('模型返回内容里没有可解析的 JSON')
    const start = Math.min(...starts)
    const open = trimmed[start]
    const close = open === '{' ? '}' : ']'
    const end = trimmed.lastIndexOf(close)
    if (end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1))
      } catch {
        // fall through to the descriptive error below
      }
    }
    const error = new Error(`模型返回的 JSON 无法解析：${trimmed.slice(0, 240)}`)
    error.status = 502
    throw error
  }
}

export function extractResultArray(raw, expectedIds) {
  if (Array.isArray(raw)) return raw
  if (raw && typeof raw === 'object') {
    if (Array.isArray(raw.results)) return raw.results
    if (Array.isArray(raw.photos)) return raw.photos
    if (Array.isArray(raw.items)) return raw.items
    if (raw.scores && typeof raw.scores === 'object' && expectedIds?.length === 1) {
      return [{ ...raw, id: raw.id ?? expectedIds[0] }]
    }
    if (expectedIds?.length === 1 && typeof raw.id !== 'string' && !raw.scores) {
      // A map such as {"p0001": {scores...}}.
      const value = raw[expectedIds[0]]
      if (value && typeof value === 'object') return [{ ...value, id: expectedIds[0] }]
    }
    const keys = Object.keys(raw)
    if (keys.length && keys.every(key => /^[A-Za-z0-9_-]+$/.test(key)) && keys.every(key => raw[key] && typeof raw[key] === 'object')) {
      return keys.map(key => ({ ...raw[key], id: raw[key].id ?? key }))
    }
  }
  throw new Error('模型返回的结果不是数组')
}

export function makeOpenAIBody(settings, photos, profile) {
  const language = settings.openai?.outputLanguage === 'en' ? 'en' : 'zh'
  const system = buildSystemPrompt(profile, language)
  const userText = buildUserText(photos, profile)
  const detail = ['low', 'high', 'auto'].includes(settings.openai?.detail) ? settings.openai.detail : 'low'
  const content = [{ type: 'text', text: userText }]
  for (const photo of photos) {
    content.push({ type: 'text', text: `PHOTO ${photo.id}：${photo.filename}` })
    content.push({ type: 'image_url', image_url: { url: `data:${photo.mimeType};base64,${photo.base64}`, detail } })
  }
  return {
    model: settings.openai.model,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content },
    ],
    temperature: 0.2,
    max_tokens: Math.max(256, Math.min(8192, Number(settings.openai.maxTokens) || 1800)),
    stream: false,
  }
}

export function parseOpenAIResponse(response) {
  const choice = response?.choices?.[0]
  if (!choice) {
    const detail = response?.error?.message || response?.message || response?.msg || '缺少 choices'
    throw Object.assign(new Error(`模型服务响应异常：${detail}`), { status: 502 })
  }
  const text = contentText(choice.message?.content) || contentText(choice.text)
  if (!text.trim()) {
    const refusal = choice.message?.refusal ? `（${choice.message.refusal}）` : ''
    throw Object.assign(new Error(`模型没有返回评分内容${refusal}`), { status: 502 })
  }
  return parseJsonLoose(text)
}

export async function callOpenAI(settings, photos, profile, { signal, fetchImpl = fetch } = {}) {
  const url = resolveOpenAIUrl(settings)
  const timeout = timeoutSignal(settings.openai?.timeoutSec, signal)
  try {
    const headers = { 'content-type': 'application/json' }
    if (settings.openai?.apiKey) headers.authorization = `Bearer ${settings.openai.apiKey}`
    const raw = await fetchWithRetry(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(makeOpenAIBody(settings, photos, profile)),
    }, { signal: timeout.signal, fetchImpl, label: '模型服务' })
    const parsed = parseOpenAIResponse(raw)
    return { raw: parsed, requestId: raw.id ?? null, model: raw.model ?? settings.openai.model }
  } catch (error) {
    if (timeout.timedOut()) {
      throw Object.assign(new Error('模型请求超时，可以在“模型”页调大超时时间'), { status: 504 })
    }
    throw error
  } finally {
    timeout.cleanup()
  }
}

export function customAnalyzerBody(settings, photos, profile) {
  const language = settings.custom?.outputLanguage === 'en' ? 'en' : 'zh'
  return {
    protocol: ANALYZER_PROTOCOL,
    request: 'analyze',
    profile,
    rubric: {
      version: RUBRIC_VERSION,
      thresholds: THRESHOLDS,
      gateLabels: GATE_LABELS,
      dimensions: DIMENSION_KEYS,
    },
    outputLanguage: language,
    photos: photos.map(photo => ({
      id: photo.id,
      filename: photo.filename,
      kind: photo.kind,
      width: photo.width ?? null,
      height: photo.height ?? null,
      preview: { mimeType: photo.mimeType, base64: photo.base64 },
    })),
  }
}

export async function callCustomAnalyzer(settings, photos, profile, { signal, fetchImpl = fetch } = {}) {
  const endpoint = settings.custom?.endpoint?.trim()
  if (!endpoint) throw Object.assign(new Error('请先填写自定义分析器地址'), { status: 400 })
  const timeout = timeoutSignal(settings.custom?.timeoutSec, signal)
  try {
    const headers = { 'content-type': 'application/json' }
    if (settings.custom?.token) {
      const header = String(settings.custom.authHeader || 'Authorization').trim() || 'Authorization'
      const scheme = String(settings.custom.authScheme ?? 'Bearer').trim()
      headers[header] = scheme ? `${scheme} ${settings.custom.token}` : settings.custom.token
    }
    const raw = await fetchWithRetry(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(customAnalyzerBody(settings, photos, profile)),
    }, { signal: timeout.signal, fetchImpl, label: '自定义分析器' })
    return { raw, requestId: raw.requestId ?? raw.request_id ?? null, model: raw.model ?? 'custom-analyzer' }
  } catch (error) {
    if (timeout.timedOut()) {
      throw Object.assign(new Error('自定义分析器请求超时'), { status: 504 })
    }
    throw error
  } finally {
    timeout.cleanup()
  }
}

export async function callProvider(settings, photos, profile, options = {}) {
  if (settings.provider === 'custom') return callCustomAnalyzer(settings, photos, profile, options)
  if (settings.provider === 'local') return callOpenAI(withOpenAISlot(settings, settings.local), photos, profile, options)
  return callOpenAI(settings, photos, profile, options)
}

/** Convert one provider's raw payload into validated, normalized rows. */
export function mapProviderResults(raw, expectedIds, fallbackId) {
  const rows = extractResultArray(raw, expectedIds)
  const out = new Map()
  rows.forEach((row, index) => {
    const fallback = expectedIds?.[index] ?? fallbackId
    // When a model omits ids, trust the declared order of the input batch.
    const candidate = { ...row, id: row?.id ?? fallback }
    const normalized = normalizeAiResult(candidate, fallback)
    if (!out.has(normalized.id)) out.set(normalized.id, normalized)
  })
  return out
}

export function batchList(photos, size) {
  const limit = Math.max(1, Math.min(8, Number(size) || 1))
  const batches = []
  for (let index = 0; index < photos.length; index += limit) batches.push(photos.slice(index, index + limit))
  return batches
}

export async function pingProvider(settings, { fetchImpl = fetch } = {}) {
  const readiness = aiReady(settings)
  if (!readiness.ready) throw Object.assign(new Error(readiness.reason), { status: 400 })
  if (settings.provider === 'custom') {
    const timeout = timeoutSignal(settings.custom?.timeoutSec || 120, undefined)
    try {
      const headers = { 'content-type': 'application/json' }
      if (settings.custom?.token) {
        const header = String(settings.custom.authHeader || 'Authorization').trim() || 'Authorization'
        const scheme = String(settings.custom.authScheme ?? 'Bearer').trim()
        headers[header] = scheme ? `${scheme} ${settings.custom.token}` : settings.custom.token
      }
      const raw = await fetchWithRetry(settings.custom.endpoint.trim(), {
        method: 'POST',
        headers,
        body: JSON.stringify({ protocol: ANALYZER_PROTOCOL, request: 'ping' }),
      }, { signal: timeout.signal, fetchImpl, retries: 0, label: '自定义分析器' })
      if (raw?.ok !== true) throw Object.assign(new Error('自定义分析器没有返回 {"ok":true}'), { status: 502 })
      return { ok: true, message: raw.message || '自定义分析器可用' }
    } finally {
      timeout.cleanup()
    }
  }
  // Local servers may spend tens of seconds loading the model on the first call.
  // Respect the configured request timeout instead of imposing a short cap.
  const target = openAILikeSlot(settings)
  const targetSettings = settings.provider === 'local' ? withOpenAISlot(settings, target) : settings
  const timeout = timeoutSignal(target?.timeoutSec || 120, undefined)
  try {
    const headers = { 'content-type': 'application/json' }
    if (target?.apiKey) headers.authorization = `Bearer ${target.apiKey}`
    const raw = await fetchWithRetry(resolveOpenAIUrl(targetSettings), {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: target.model,
        messages: [{ role: 'user', content: 'Reply with exactly: OK' }],
        max_tokens: 8,
        temperature: 0,
        stream: false,
      }),
    }, { signal: timeout.signal, fetchImpl, retries: 0, label: '模型服务' })
    const text = contentText(raw?.choices?.[0]?.message?.content)
    if (!text) throw Object.assign(new Error('接口有响应，但没有返回文本'), { status: 502 })
    return { ok: true, message: `接口可用：${text.trim().slice(0, 40)}` }
  } finally {
    timeout.cleanup()
  }
}
