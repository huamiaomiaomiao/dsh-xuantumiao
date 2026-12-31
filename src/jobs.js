import { randomBytes } from 'node:crypto'

function jobId() {
  return `j-${randomBytes(5).toString('hex')}`
}

function abortError() {
  const error = new Error('任务已取消')
  error.name = 'AbortError'
  return error
}

function conflictError(message) {
  const error = new Error(message)
  error.status = 409
  return error
}

export class JobManager {
  constructor() {
    this.jobs = new Map()
    this.active = new Map()
    this.cleanupTimer = null
  }

  create({ type, sessionId = null, exclusiveKey, title = type }) {
    const key = exclusiveKey ?? sessionId
    if (key && this.active.has(key)) {
      const running = this.active.get(key)
      throw conflictError(`这个${type === 'ingest' ? '导入' : '场次'}还有任务在进行中（${running.type}），请等它结束或先取消。`)
    }
    const job = {
      id: jobId(),
      type,
      sessionId,
      title,
      status: 'running',
      phase: 'queued',
      message: '',
      processed: 0,
      total: 0,
      succeeded: 0,
      failed: 0,
      skipped: 0,
      error: null,
      result: null,
      createdAt: new Date().toISOString(),
      startedAt: new Date().toISOString(),
      finishedAt: null,
      cancelRequested: false,
      controller: new AbortController(),
      waiters: [],
      exclusiveKey: key,
    }
    this.jobs.set(job.id, job)
    if (key) this.active.set(key, job)
    this.prune()
    return job
  }

  update(job, patch) {
    for (const [key, value] of Object.entries(patch)) {
      if (key === 'controller' || key === 'waiters' || key === 'id') continue
      job[key] = value
    }
    return job
  }

  start(job, task) {
    const signal = job.controller.signal
    const finishWithoutTask = () => {
      job.status = 'canceled'
      job.phase = 'done'
      job.finishedAt = new Date().toISOString()
      const { exclusiveKey, waiters } = job
      if (exclusiveKey && this.active.get(exclusiveKey) === job) this.active.delete(exclusiveKey)
      for (const waiter of waiters.splice(0)) waiter()
    }
    if (signal.aborted) {
      finishWithoutTask()
      return job
    }
    Promise.resolve()
      .then(() => {
        // Cancellation can arrive between create() and the first task tick.
        if (signal.aborted) throw signal.reason || abortError()
        return task(job, signal)
      })
      .then((result) => {
        if (job.status !== 'canceled') job.status = 'done'
        job.result = result ?? null
        job.phase = 'done'
        job.finishedAt = new Date().toISOString()
      })
      .catch((error) => {
        if (job.status === 'canceled' || signal.aborted || error?.name === 'AbortError' || error?.code === 'ABORT_ERR') {
          job.status = 'canceled'
          job.error = null
        } else {
          job.status = 'failed'
          job.error = error?.message || String(error)
        }
        job.phase = 'done'
        job.finishedAt = new Date().toISOString()
      })
      .finally(() => {
        const { exclusiveKey, waiters } = job
        if (exclusiveKey && this.active.get(exclusiveKey) === job) this.active.delete(exclusiveKey)
        job.waiterResolve?.()
        for (const waiter of waiters.splice(0)) waiter()
      })
    return job
  }

  cancel(id) {
    const job = this.jobs.get(id)
    if (!job) return null
    if (job.status === 'running') {
      job.cancelRequested = true
      job.message = '正在取消…'
      job.controller.abort(abortError())
    }
    return job
  }

  get(id) {
    return this.jobs.get(id) ?? null
  }

  activeForSession(sessionId) {
    return this.active.get(sessionId) ?? null
  }

  wait(job, signal) {
    if (job.status !== 'running') {
      return job.status === 'done'
        ? Promise.resolve(job.result)
        : Promise.reject(new Error(job.error || '任务已取消'))
    }
    return new Promise((resolve, reject) => {
      const finish = () => {
        signal?.removeEventListener('abort', onAbort)
        if (job.status === 'done') resolve(job.result)
        else reject(new Error(job.error || '任务已取消'))
      }
      const onAbort = () => {
        this.cancel(job.id)
        finish()
      }
      job.waiters.push(finish)
      if (signal) {
        if (signal.aborted) onAbort()
        else signal.addEventListener('abort', onAbort, { once: true })
      }
    })
  }

  public(job) {
    if (!job) return null
    return {
      id: job.id,
      type: job.type,
      sessionId: job.sessionId,
      title: job.title,
      status: job.status,
      phase: job.phase,
      message: job.message,
      processed: job.processed,
      total: job.total,
      succeeded: job.succeeded,
      failed: job.failed,
      skipped: job.skipped,
      error: job.error,
      result: job.result,
      createdAt: job.createdAt,
      startedAt: job.startedAt,
      finishedAt: job.finishedAt,
    }
  }

  prune() {
    if (this.jobs.size < 80) return
    const finished = [...this.jobs.values()].filter(job => job.status !== 'running')
      .sort((a, b) => Date.parse(a.finishedAt || a.createdAt) - Date.parse(b.finishedAt || b.createdAt))
    for (const job of finished.slice(0, Math.max(0, this.jobs.size - 60))) this.jobs.delete(job.id)
  }

  dispose() {
    for (const job of this.jobs.values()) {
      if (job.status === 'running') {
        job.cancelRequested = true
        job.status = 'canceled'
        job.controller.abort(abortError())
      }
    }
    this.active.clear()
  }
}
