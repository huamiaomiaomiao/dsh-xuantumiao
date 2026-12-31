import { randomBytes } from 'node:crypto'
import { access, mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises'
import { constants as fsConstants } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

export function resolveHome(env = process.env) {
  if (env.XUANTUMIAO_HOME) return resolve(env.XUANTUMIAO_HOME)
  const dshHome = env.DSH_HOME || join(homedir(), '.dsh')
  return join(dshHome, 'xuantumiao')
}

export function defaultSettings() {
  return {
    version: 2,
    provider: 'openai',
    defaultProfile: 'general',
    openai: {
      baseUrl: 'https://api.openai.com/v1',
      path: '/chat/completions',
      model: '',
      apiKey: '',
      detail: 'low',
      batchSize: 2,
      maxTokens: 1800,
      timeoutSec: 120,
      outputLanguage: 'zh',
    },
    local: {
      baseUrl: 'http://127.0.0.1:11434/v1',
      path: '/chat/completions',
      model: '',
      apiKey: '',
      detail: 'low',
      batchSize: 1,
      maxTokens: 1800,
      timeoutSec: 300,
      outputLanguage: 'zh',
    },
    custom: {
      endpoint: '',
      token: '',
      authHeader: 'Authorization',
      authScheme: 'Bearer',
      batchSize: 3,
      timeoutSec: 180,
      outputLanguage: 'zh',
    },
  }
}

function mergeSettings(base, saved) {
  const next = structuredClone(base)
  if (!saved || typeof saved !== 'object') return next
  for (const key of ['provider', 'defaultProfile']) {
    if (typeof saved[key] === 'string') next[key] = saved[key]
  }
  for (const section of ['openai', 'local', 'custom']) {
    if (saved[section] && typeof saved[section] === 'object') {
      Object.assign(next[section], saved[section])
    }
  }
  return next
}

export class Store {
  constructor(home = resolveHome()) {
    this.home = resolve(home)
    this.sessionsDir = join(this.home, 'sessions')
    this.previewsDir = join(this.home, 'previews')
    this.settingsPath = join(this.home, 'settings.json')
  }

  async init() {
    await mkdir(this.sessionsDir, { recursive: true, mode: 0o700 })
    await mkdir(this.previewsDir, { recursive: true, mode: 0o700 })
  }

  async readSettings() {
    try {
      const raw = await readFile(this.settingsPath, 'utf8')
      return mergeSettings(defaultSettings(), JSON.parse(raw))
    } catch (error) {
      if (error.code === 'ENOENT') return defaultSettings()
      throw error
    }
  }

  async writeSettings(settings) {
    await writeJsonAtomic(this.settingsPath, settings, 0o600)
  }

  sessionPath(id) {
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error('场次 id 不合法')
    return join(this.sessionsDir, `${id}.json`)
  }

  async readSession(id) {
    const path = this.sessionPath(id)
    try {
      return JSON.parse(await readFile(path, 'utf8'))
    } catch (error) {
      if (error.code === 'ENOENT') return null
      throw error
    }
  }

  async writeSession(session) {
    await writeJsonAtomic(this.sessionPath(session.id), session, 0o600)
  }

  async listSessionIds() {
    try {
      const names = await readdir(this.sessionsDir)
      return names.filter(name => name.endsWith('.json')).map(name => name.slice(0, -5))
    } catch (error) {
      if (error.code === 'ENOENT') return []
      throw error
    }
  }

  async removeSession(id) {
    const path = this.sessionPath(id)
    await rm(path, { force: true })
    await rm(join(this.previewsDir, id), { recursive: true, force: true })
  }

  previewPath(sessionId, photoId) {
    if (!/^[a-z0-9-]+$/.test(sessionId)) throw new Error('场次 id 不合法')
    if (!/^[a-z0-9-]+$/.test(photoId)) throw new Error('照片 id 不合法')
    return join(this.previewsDir, sessionId, `${photoId}.jpg`)
  }

  async ensurePreviewDir(sessionId) {
    const dir = join(this.previewsDir, sessionId)
    await mkdir(dir, { recursive: true, mode: 0o700 })
    return dir
  }
}

export async function writeJsonAtomic(path, value, mode = 0o600) {
  await mkdir(dirname(path), { recursive: true, mode: 0o700 })
  const tmp = `${path}.${randomBytes(4).toString('hex')}.tmp`
  await writeFile(tmp, `${JSON.stringify(value, null, 2)}\n`, { encoding: 'utf8', mode })
  try {
    await rename(tmp, path)
  } catch (error) {
    await rm(tmp, { force: true })
    throw error
  }
}

export async function pathExists(path) {
  try {
    await access(path, fsConstants.F_OK)
    return true
  } catch {
    return false
  }
}

export function sessionId() {
  const date = new Date()
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}${m}${d}-${randomBytes(3).toString('hex')}`
}

export function maskSecret(secret) {
  if (!secret) return ''
  const text = String(secret)
  if (text.length <= 6) return '••••'
  return `${text.slice(0, 2)}••••${text.slice(-4)}`
}
