import { effectiveVerdict } from './exporter.js'

const VERDICTS = ['pick', 'maybe', 'reject', 'unrated']
const GROUPS = ['none', 'composition', 'tone', 'color', 'light', 'genre', 'verdict']
const SCORE_KEYS = ['focus', 'exposure', 'color', 'technical', 'composition', 'light', 'subject', 'emotion', 'originality']

function fail(message) {
  const error = new Error(message)
  error.status = 400
  return error
}

function str(args, key, { required = false, enumValues = null } = {}) {
  const value = args?.[key]
  if (value === undefined || value === null || value === '') {
    if (required) throw fail(`缺少参数 ${key}`)
    return undefined
  }
  if (typeof value !== 'string') throw fail(`参数 ${key} 必须是字符串`)
  const clean = value.trim()
  if (!clean) {
    if (required) throw fail(`缺少参数 ${key}`)
    return undefined
  }
  if (enumValues && !enumValues.includes(clean)) throw fail(`参数 ${key} 只能是：${enumValues.join('、')}`)
  return clean
}

function int(args, key, fallback, min, max) {
  const n = args?.[key] === undefined ? fallback : Number(args[key])
  if (!Number.isFinite(n)) return fallback
  return Math.max(min, Math.min(max, Math.round(n)))
}

const SORT_KEYS = ['overall', 'name', 'focus', 'composition', 'exposure', 'color', 'subject']

function scoreSchema() {
  return {
    type: 'object',
    additionalProperties: false,
    properties: Object.fromEntries(SCORE_KEYS.map(key => [key, { type: 'number' }])),
    required: SCORE_KEYS.slice(),
  }
}

function listSummary(session, items, total) {
  const counts = { pick: 0, maybe: 0, reject: 0, unrated: 0 }
  for (const photo of session.photos) counts[effectiveVerdict(photo)] += 1
  const top = items.slice(0, 5).map(item => `${item.id}（${item.verdict}${item.overall === undefined ? '' : `，${item.overall}`}）`).join('、')
  const lines = [
    `场次《${session.title}》共 ${session.photos.length} 个文件：${counts.pick} 个精选候选、${counts.maybe} 个待定、${counts.reject} 个淘汰、${counts.unrated} 个未评。`,
    `本次返回 ${items.length}/${total} 条。`,
    top ? `排在前面的有：${top}。` : '没有符合筛选条件的照片。',
  ]
  return lines.join('\n')
}

export function createXuantumiaoTools(service) {
  const version = { type: 'string' }

  return [
    {
      name: 'xuantumiao_scan',
      description: '扫描一个相机/存储卡/拍摄文件夹，建立“选图喵”拍摄场次。可选先把原片复制到工作文件夹（推荐），原文件只读、不移动不删除。返回场次 id 与文件数量。大目录请先征得用户同意。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          source: { type: 'string', description: '素材来源文件夹的绝对路径（SD 卡、相机目录或拍摄文件夹）' },
          workingDir: { type: 'string', description: '可选。把原片导出到这里；不填则直接读取原始文件夹。不能与 source 互相包含' },
          title: { type: 'string', description: '可选。场次名称，例如“2026 京都秋拍”' },
          copy: { type: 'boolean', description: '是否复制原片。默认 true；设为 false 时请不要填写 workingDir，直接读取 source。' },
        },
        required: ['source'],
      },
      output: {
        schema: {
          type: 'object', additionalProperties: false,
          properties: {
            sessionId: version, title: version, photos: { type: 'integer' }, videos: { type: 'integer' },
            copied: { type: 'integer' }, skipped: { type: 'integer' }, failed: { type: 'integer' }, summary: version,
          },
          required: ['sessionId', 'title', 'photos', 'videos', 'copied', 'skipped', 'failed', 'summary'],
        },
        render: (_args, value) => [{ type: 'text', text: value.summary }],
      },
      async execute(args, exec) {
        const job = await service.startIngest({
          source: str(args, 'source', { required: true }),
          workingDir: str(args, 'workingDir'),
          title: str(args, 'title'),
          copy: args?.copy !== false,
        })
        const result = await service.waitForJob(job.id, exec.signal)
        const photos = result.photos ?? 0
        const videos = result.videos ?? 0
        const summary = [
          `已建立场次 ${result.sessionId}《${result.title}》。`,
          `共 ${photos + videos} 个文件：${photos} 张照片、${videos} 个视频。`,
          result.copied || result.skipped ? `原片导出：复制 ${result.copied} 个，跳过已存在 ${result.skipped} 个。` : '未复制原片，直接读取原文件夹。',
          result.failed ? `有 ${result.failed} 个文件未导入：${(result.errors ?? []).slice(0, 3).map(error => error.message).join('；')}` : '',
        ].filter(Boolean).join('\n')
        return {
          sessionId: result.sessionId, title: result.title, photos, videos,
          copied: result.copied ?? 0, skipped: result.skipped ?? 0, failed: result.failed ?? 0, summary,
        }
      },
    },
    {
      name: 'xuantumiao_analyze',
      description: '用当前启用的模型（本地模型 / OpenAI 兼容 API / 自定义分析器）按照“三阶九维”评价体系筛选一个场次里的照片。只把降采样预览图发送到当前接口（本地模型时不出本机）；只在用户要求开始筛选时调用。完成后可再用 xuantumiao_list 查看结果。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          sessionId: { type: 'string', description: 'xuantumiao_scan 返回的场次 id' },
          profile: { type: 'string', enum: ['general', 'portrait', 'landscape', 'event', 'street'], description: '评价方案，默认沿用场次上次方案或设置里的默认方案' },
          scope: { type: 'string', enum: ['pending', 'all'], description: 'pending 只评未评过的照片（默认）；all 重评全部照片' },
        },
        required: ['sessionId'],
      },
      output: {
        schema: {
          type: 'object', additionalProperties: false,
          properties: {
            sessionId: version, analyzed: { type: 'integer' }, failed: { type: 'integer' }, total: { type: 'integer' },
            profile: version,
            counts: {
              type: 'object', additionalProperties: false,
              properties: { pick: { type: 'integer' }, maybe: { type: 'integer' }, reject: { type: 'integer' }, unrated: { type: 'integer' } },
              required: ['pick', 'maybe', 'reject', 'unrated'],
            },
            summary: version,
          },
          required: ['sessionId', 'analyzed', 'failed', 'total', 'profile', 'counts', 'summary'],
        },
        render: (_args, value) => [{ type: 'text', text: value.summary }],
      },
      async execute(args, exec) {
        const sessionId = str(args, 'sessionId', { required: true })
        const job = await service.startAnalyze({
          sessionId,
          profile: str(args, 'profile', { enumValues: ['general', 'portrait', 'landscape', 'event', 'street'] }),
          scope: str(args, 'scope', { enumValues: ['pending', 'all'] }) ?? 'pending',
        })
        const result = await service.waitForJob(job.id, exec.signal)
        const c = result.counts
        const summary = [
          `筛选完成：评分 ${result.analyzed} 张，失败 ${result.failed} 张，共 ${result.total} 张（方案 ${result.profile}）。`,
          `当前结论：精选候选 ${c.pick}、待定 ${c.maybe}、淘汰 ${c.reject}、未评 ${c.unrated}。`,
          result.failures?.length ? `失败示例：${result.failures.slice(0, 3).join('；')}` : '',
          '结论是初选参考，不是最终审美判断；可以再用 xuantumiao_list 查看每张的分数与理由。',
        ].filter(Boolean).join('\n')
        return {
          sessionId, analyzed: result.analyzed, failed: result.failed, total: result.total,
          profile: result.profile, counts: c, summary,
        }
      },
    },
    {
      name: 'xuantumiao_sessions',
      description: '列出“选图喵”中已有的拍摄场次及各自数量、精选/待定/淘汰统计。用于在对话里接着操作之前的场次。',
      parameters: { type: 'object', additionalProperties: false, properties: {} },
      output: {
        schema: {
          type: 'object', additionalProperties: false,
          properties: {
            sessions: {
              type: 'array',
              items: {
                type: 'object', additionalProperties: false,
                properties: {
                  id: version, title: version, total: { type: 'integer' }, images: { type: 'integer' },
                  videos: { type: 'integer' }, pick: { type: 'integer' }, maybe: { type: 'integer' },
                  reject: { type: 'integer' }, unrated: { type: 'integer' }, updatedAt: version,
                },
                required: ['id', 'title', 'total', 'images', 'videos', 'pick', 'maybe', 'reject', 'unrated', 'updatedAt'],
              },
            },
            summary: version,
          },
          required: ['sessions', 'summary'],
        },
        render: (_args, value) => [{ type: 'text', text: value.summary }],
      },
      async execute() {
        await service.ready()
        const sessions = service.listSessionSummaries()
        const rows = sessions.map(session => ({
          id: session.id, title: session.title, total: session.stats.total, images: session.stats.images,
          videos: session.stats.videos, pick: session.stats.counts.pick, maybe: session.stats.counts.maybe,
          reject: session.stats.counts.reject, unrated: session.stats.counts.unrated, updatedAt: session.updatedAt,
        }))
        const summary = sessions.length
          ? `共 ${sessions.length} 个场次：\n${rows.map(row => `- ${row.id}《${row.title}》：${row.images} 张照片、${row.videos} 个视频；精选候选 ${row.pick}，待定 ${row.maybe}，淘汰 ${row.reject}，未评 ${row.unrated}`).join('\n')}`
          : '选图喵里还没有拍摄场次。先调用 xuantumiao_scan 导入素材。'
        return { sessions: rows, summary }
      },
    },
    {
      name: 'xuantumiao_list',
      description: '读取一个场次的筛选结果：可按结论或综合分过滤/排序，返回每张照片的 id、文件名、结论、综合分、九维分数、评语与分组。对话展示时用 id 指代照片，不要暴露不必要的本地路径。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          sessionId: { type: 'string', description: '场次 id' },
          verdict: { type: 'string', enum: VERDICTS, description: '只返回这个结论的文件；默认全部' },
          sort: { type: 'string', enum: SORT_KEYS, description: '排序字段，默认 overall（综合分从高到低）' },
          limit: { type: 'integer', description: '最多返回多少条，默认 30，最大 200' },
        },
        required: ['sessionId'],
      },
      output: {
        schema: {
          type: 'object', additionalProperties: false,
          properties: {
            sessionId: version, total: { type: 'integer' }, returned: { type: 'integer' },
            items: {
              type: 'array',
              items: {
                type: 'object', additionalProperties: false,
                properties: {
                  id: version, name: version, kind: version, verdict: version, manual: { type: 'boolean' },
                  overall: { type: 'number', description: '综合分；未评分时省略' },
                  scores: scoreSchema(),
                  summary: version, profile: version, group: version,
                },
                required: ['id', 'name', 'kind', 'verdict', 'manual', 'summary', 'profile', 'group'],
              },
            },
            summary: version,
          },
          required: ['sessionId', 'total', 'returned', 'items', 'summary'],
        },
        render: (_args, value) => [{ type: 'text', text: value.summary }],
      },
      async execute(args) {
        const sessionId = str(args, 'sessionId', { required: true })
        const session = await service.getSession(sessionId)
        const verdict = str(args, 'verdict', { enumValues: VERDICTS })
        const sort = str(args, 'sort', { enumValues: SORT_KEYS }) ?? 'overall'
        const limit = int(args, 'limit', 30, 1, 200)
        let photos = session.photos.slice()
        if (verdict) photos = photos.filter(photo => photo.effectiveVerdict === verdict)
        photos.sort((a, b) => {
          if (sort === 'name') return a.name.localeCompare(b.name, 'zh-Hans-CN', { numeric: true })
          if (sort === 'overall') return (b.analysis?.overall ?? -1) - (a.analysis?.overall ?? -1) || a.name.localeCompare(b.name, 'zh-Hans-CN', { numeric: true })
          return (b.analysis?.scores?.[sort] ?? -1) - (a.analysis?.scores?.[sort] ?? -1) || a.name.localeCompare(b.name, 'zh-Hans-CN', { numeric: true })
        })
        const total = photos.length
        const items = photos.slice(0, limit).map(photo => {
          const groupKey = photo.analysis?.categories?.genre?.primary ?? 'other'
          const item = {
            id: photo.id,
            name: photo.name,
            kind: photo.kind,
            verdict: photo.effectiveVerdict,
            manual: Boolean(photo.manualVerdict),
            summary: photo.aiError ? `评分失败：${photo.aiError}` : photo.analysis?.summary ?? '',
            profile: photo.analysis?.profile ?? '',
            group: groupKey,
          }
          if (photo.analysis) {
            item.overall = photo.analysis.overall
            item.scores = photo.analysis.scores
          }
          return item
        })
        return { sessionId, total, returned: items.length, items, summary: listSummary(session, items, total) }
      },
    },
    {
      name: 'xuantumiao_decide',
      description: '人工覆盖一张照片的筛选结论。模型评分和理由会保留，但导出时的结论以人工判断为准。用户明确要求“留这张/弃这张”时调用。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          sessionId: { type: 'string', description: '场次 id' },
          photoId: { type: 'string', description: '照片 id，例如 p0012' },
          decision: { type: 'string', enum: ['pick', 'maybe', 'reject', 'clear'], description: 'pick 留、maybe 待定、reject 弃、clear 清除人工判断' },
        },
        required: ['sessionId', 'photoId', 'decision'],
      },
      output: {
        schema: {
          type: 'object', additionalProperties: false,
          properties: { ok: { type: 'boolean' }, photoId: version, verdict: version, summary: version },
          required: ['ok', 'photoId', 'verdict', 'summary'],
        },
        render: (_args, value) => [{ type: 'text', text: value.summary }],
      },
      async execute(args) {
        const sessionId = str(args, 'sessionId', { required: true })
        const photoId = str(args, 'photoId', { required: true })
        const raw = str(args, 'decision', { required: true, enumValues: ['pick', 'maybe', 'reject', 'clear'] })
        const decision = raw === 'clear' ? null : raw
        const result = await service.setDecision(sessionId, photoId, decision)
        const label = { pick: '保留', maybe: '待定', reject: '淘汰' }
        const summary = decision
          ? `已把 ${photoId} 标为人工“${label[decision]}”。现在这一张的导出结论是 ${result.photo.effectiveVerdict}。`
          : `已清除 ${photoId} 的人工判断，恢复为模型结论 ${result.photo.effectiveVerdict}。`
        return { ok: true, photoId, verdict: result.photo.effectiveVerdict, summary }
      },
    },
    {
      name: 'xuantumiao_export',
      description: '把筛选后的原片（RAW/JPEG/HEIC/视频等原始文件）复制到目标文件夹，可按构图、影调、色彩、光线、题材或结论分子文件夹。目标路径必须由用户明确给出；只复制，不移动不删除，目标有同名文件会保留并跳过或加编号。',
      parameters: {
        type: 'object',
        additionalProperties: false,
        properties: {
          sessionId: { type: 'string', description: '场次 id' },
          destination: { type: 'string', description: '导出目标文件夹绝对路径（必须由用户指定）' },
          range: { type: 'string', enum: ['pick', 'maybe', 'reject', 'all', 'photos'], description: '导出范围，默认 pick（精选候选，含人工保留）' },
          groupBy: { type: 'string', enum: GROUPS, description: '按哪个维度分子文件夹，默认 none' },
          locale: { type: 'string', enum: ['zh', 'en'], description: '分组文件夹名语言，默认 zh' },
        },
        required: ['sessionId', 'destination'],
      },
      output: {
        schema: {
          type: 'object', additionalProperties: false,
          properties: {
            destination: version, total: { type: 'integer' }, copied: { type: 'integer' },
            skipped: { type: 'integer' }, failed: { type: 'integer' },
            groups: {
              type: 'array',
              items: {
                type: 'object', additionalProperties: false,
                properties: { name: version, count: { type: 'integer' } },
                required: ['name', 'count'],
              },
            },
            summary: version,
          },
          required: ['destination', 'total', 'copied', 'skipped', 'failed', 'groups', 'summary'],
        },
        render: (_args, value) => [{ type: 'text', text: value.summary }],
      },
      async execute(args, exec) {
        const sessionId = str(args, 'sessionId', { required: true })
        const destination = str(args, 'destination', { required: true })
        const range = str(args, 'range', { enumValues: ['pick', 'maybe', 'reject', 'all', 'photos'] }) ?? 'pick'
        const groupBy = str(args, 'groupBy', { enumValues: GROUPS }) ?? 'none'
        const locale = str(args, 'locale', { enumValues: ['zh', 'en'] }) ?? 'zh'
        const job = await service.startExport({ sessionId, destination, range, groupBy, locale })
        const result = await service.waitForJob(job.id, exec.signal)
        const groups = (result.groups ?? []).map(group => ({ name: group.name || '根目录', count: group.count }))
        const summary = [
          `已导出 ${result.copied} 个原片到 ${result.destination}${result.skipped ? `，跳过已存在 ${result.skipped} 个` : ''}${result.failed ? `，失败 ${result.failed} 个` : ''}。`,
          groups.length && groupBy !== 'none' ? `分组：${groups.map(group => `${group.name} ${group.count} 个`).join('、')}。` : '',
          '目标文件夹里有 xuantumiao-export.json，记录了每张照片的评分与分组。原片没有被移动或删除。',
        ].filter(Boolean).join('\n')
        return {
          destination: result.destination, total: result.total, copied: result.copied,
          skipped: result.skipped, failed: result.failed, groups, summary,
        }
      },
    },
  ]
}


