import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { pipeline } from 'node:stream/promises'

const JSON_LIMIT = 2_000_000

function reply(res, status, payload) {
  if (res.headersSent) {
    res.end()
    return
  }
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.setHeader('x-content-type-options', 'nosniff')
  res.end(JSON.stringify(payload))
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > JSON_LIMIT) {
      const error = new Error('请求内容过大')
      error.status = 413
      throw error
    }
    chunks.push(chunk)
  }
  if (!chunks.length) return {}
  const text = Buffer.concat(chunks).toString('utf8')
  try {
    return JSON.parse(text)
  } catch {
    const error = new Error('请求不是有效的 JSON')
    error.status = 400
    throw error
  }
}

function decode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function stripPrefix(pathname) {
  let rest = pathname.replace(/^\/xuantumiao\/?/, '')
  if (!rest.startsWith('/')) rest = `/${rest}`
  return rest || '/'
}

function sendFile(req, res, info, head = false) {
  res.statusCode = 200
  res.setHeader('content-type', info.mimeType)
  res.setHeader('accept-ranges', 'bytes')
  res.setHeader('cache-control', 'private, max-age=3600')
  res.setHeader('x-content-type-options', 'nosniff')
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '')
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, info.size - Number(range[2]))
    const end = range[1] && range[2] ? Math.min(Number(range[2]), info.size - 1) : info.size - 1
    if (start >= info.size || start > end) {
      res.statusCode = 416
      res.setHeader('content-range', `bytes */${info.size}`)
      res.end()
      return Promise.resolve()
    }
    res.statusCode = 206
    res.setHeader('content-range', `bytes ${start}-${end}/${info.size}`)
    res.setHeader('content-length', end - start + 1)
    if (head) {
      res.end()
      return Promise.resolve()
    }
    return pipeline(createReadStream(info.path, { start, end }), res).catch(() => { if (!res.writableEnded) res.end() })
  }
  res.setHeader('content-length', info.size)
  if (head) {
    res.end()
    return Promise.resolve()
  }
  return pipeline(createReadStream(info.path), res).catch(() => { if (!res.writableEnded) res.end() })
}

function route(pathname, method) {
  let match
  if (pathname === '/api/state' && method === 'GET') return { name: 'state' }
  if (pathname === '/api/settings' && method === 'POST') return { name: 'updateSettings' }
  if (pathname === '/api/settings/test' && method === 'POST') return { name: 'testSettings' }
  if (pathname === '/api/sessions/import' && method === 'POST') return { name: 'ingest' }

  match = /^\/api\/sessions\/([^/]+)$/.exec(pathname)
  if (match && method === 'GET') return { name: 'session', sessionId: decode(match[1]) }
  if (match && method === 'DELETE') return { name: 'deleteSession', sessionId: decode(match[1]) }

  match = /^\/api\/sessions\/([^/]+)\/analyze$/.exec(pathname)
  if (match && method === 'POST') return { name: 'analyze', sessionId: decode(match[1]) }

  match = /^\/api\/sessions\/([^/]+)\/group$/.exec(pathname)
  if (match && method === 'POST') return { name: 'group', sessionId: decode(match[1]) }

  match = /^\/api\/sessions\/([^/]+)\/decision$/.exec(pathname)
  if (match && method === 'POST') return { name: 'decision', sessionId: decode(match[1]) }

  match = /^\/api\/sessions\/([^/]+)\/export$/.exec(pathname)
  if (match && method === 'POST') return { name: 'export', sessionId: decode(match[1]) }

  match = /^\/api\/sessions\/([^/]+)\/photos\/([^/]+)\/preview$/.exec(pathname)
  if (match && (method === 'GET' || method === 'HEAD')) {
    return { name: 'preview', sessionId: decode(match[1]), photoId: decode(match[2]), head: method === 'HEAD' }
  }

  match = /^\/api\/sessions\/([^/]+)\/photos\/([^/]+)\/source$/.exec(pathname)
  if (match && (method === 'GET' || method === 'HEAD')) {
    return { name: 'source', sessionId: decode(match[1]), photoId: decode(match[2]), head: method === 'HEAD' }
  }

  match = /^\/api\/jobs\/([^/]+)$/.exec(pathname)
  if (match && method === 'GET') return { name: 'job', jobId: decode(match[1]) }

  match = /^\/api\/jobs\/([^/]+)\/cancel$/.exec(pathname)
  if (match && method === 'POST') return { name: 'cancelJob', jobId: decode(match[1]) }

  return null
}

export function createXuantumiaoHandler(service) {
  return async function xuantumiaoHandler(req, res) {
    try {
      const connection = service.ctx?.get?.('connection')
      if (typeof connection?.requestRejection !== 'function') {
        return reply(res, 403, { error: '未授权' })
      }
      const rejection = connection.requestRejection({ headers: req.headers })
      if (rejection) return reply(res, rejection, { error: '未授权' })

      const url = new URL(req.url ?? '/', 'http://xuantumiao.local')
      const pathname = stripPrefix(url.pathname)
      const hit = route(pathname, req.method || 'GET')
      if (!hit) return reply(res, 404, { error: '接口不存在' })

      switch (hit.name) {
        case 'state':
          return reply(res, 200, await service.state())
        case 'session':
          return reply(res, 200, await service.getSession(hit.sessionId))
        case 'deleteSession':
          return reply(res, 200, await service.deleteSession(hit.sessionId))
        case 'ingest':
          return reply(res, 202, await service.startIngest(await readJson(req)))
        case 'analyze': {
          const body = await readJson(req)
          return reply(res, 202, await service.startAnalyze({ ...body, sessionId: hit.sessionId }))
        }
        case 'group':
          return reply(res, 202, await service.startGrouping(hit.sessionId))
        case 'decision': {
          const body = await readJson(req)
          return reply(res, 200, await service.setDecision(hit.sessionId, body.photoId, body.decision))
        }
        case 'export': {
          const body = await readJson(req)
          return reply(res, 202, await service.startExport({ ...body, sessionId: hit.sessionId }))
        }
        case 'updateSettings':
          return reply(res, 200, { settings: await service.updateSettings(await readJson(req)) })
        case 'testSettings':
          return reply(res, 200, await service.testSettings())
        case 'job':
          return reply(res, 200, service.getJob(hit.jobId))
        case 'cancelJob':
          return reply(res, 200, service.cancelJob(hit.jobId))
        case 'preview': {
          const file = await service.previewFile(hit.sessionId, hit.photoId)
          const info = await stat(file.path)
          return sendFile(req, res, { path: file.path, size: info.size, mimeType: 'image/jpeg' }, hit.head)
        }
        case 'source': {
          const file = await service.sourceFile(hit.sessionId, hit.photoId)
          return sendFile(req, res, file, hit.head)
        }
        default:
          return reply(res, 404, { error: '接口不存在' })
      }
    } catch (error) {
      if (res.headersSent) {
        if (!res.writableEnded) res.end()
        return
      }
      const status = Number.isInteger(error?.status) ? error.status : 500
      const message = error?.name === 'AbortError' ? '任务已取消' : error?.message || String(error)
      if (status >= 500) console.error('[xuantumiao] request failed:', error)
      return reply(res, status, { error: message })
    }
  }
}
