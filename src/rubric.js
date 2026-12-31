/**
 * 选图喵 photo-culling rubric: three layers, nine dimensions, five profiles.
 *
 * The three layers follow the appraisal model described by David Travis ARPS
 * (Skill / Craft / Artistry, Royal Photographic Society): technical execution
 * comes first, then composition and light, then story and originality. The
 * gate-style checks (closed eyes, missed focus, severe exposure) follow the
 * criteria used by Lightroom Classic Assisted Culling and Aftershoot.
 */

export const RUBRIC_VERSION = '1.0'

export const DIMENSION_KEYS = [
  'focus',
  'exposure',
  'color',
  'technical',
  'composition',
  'light',
  'subject',
  'emotion',
  'originality',
]

export const LAYERS = [
  {
    key: 'skill',
    label: { zh: '技术底线', en: 'Skill' },
    description: {
      zh: '先判断照片在技术上能不能用。明显失误会挡住它，除非模糊、噪点或非常规曝光是明确的创作意图。',
      en: 'Can the frame be used at all? Obvious technical faults hold a photo back unless the blur, grain or unusual exposure is clearly intentional.',
    },
  },
  {
    key: 'craft',
    label: { zh: '视觉表达', en: 'Craft' },
    description: {
      zh: '再看画面如何组织注意力：主体是否清楚，构图与光线是否服务内容，是否抓住了对的瞬间。',
      en: 'How does the frame organise attention? Clear subject, composition and light that serve the content, and the right moment.',
    },
  },
  {
    key: 'artistry',
    label: { zh: '作品价值', en: 'Artistry' },
    description: {
      zh: '最后看照片是否值得留下：它是否传达情绪、讲述故事、提供新鲜视角。',
      en: 'Should it be kept? Does it carry emotion, tell a story or offer a fresh point of view?',
    },
  },
]

export const DIMENSIONS = [
  {
    key: 'focus',
    layer: 'skill',
    label: { zh: '对焦与清晰度', en: 'Focus & sharpness' },
    gate: 4,
    lookFor: {
      zh: '主体是否合焦（人像优先看眼睛）；区分有意虚化、动态模糊与对焦失误；检查相机抖动、焦点偏移与焦点落在错误位置。',
      en: 'Is the subject in focus (eyes for people)? Distinguish intentional blur and motion from missed focus; check camera shake and focus landing on the wrong place.',
    },
  },
  {
    key: 'exposure',
    layer: 'skill',
    label: { zh: '曝光与动态范围', en: 'Exposure & dynamic range' },
    gate: 4,
    lookFor: {
      zh: '整体明暗与动态范围；高光是否溢出、阴影是否死黑、主体是否欠曝或过曝；区分有意的高调、暗调、剪影与失误。',
      en: 'Overall brightness and dynamic range; blown highlights, blocked shadows, under- or over-exposed subjects; distinguish intentional high key, low key and silhouettes from mistakes.',
    },
  },
  {
    key: 'color',
    layer: 'skill',
    label: { zh: '色彩与白平衡', en: 'Color & white balance' },
    lookFor: {
      zh: '白平衡与肤色是否自然或有明确风格；饱和度是否失控；色彩是协调、冲突还是形成有效的对比；是否存在明显色偏。',
      en: 'White balance and skin tones natural or deliberately styled; controlled saturation; colour harmony or purposeful contrast; obvious colour casts.',
    },
  },
  {
    key: 'technical',
    layer: 'skill',
    label: { zh: '技术瑕疵', en: 'Technical defects' },
    lookFor: {
      zh: '高感噪点、色散/紫边、镜头污点、暗角、畸变、压缩伪影、过度锐化或 HDR 光晕。只有明显且非作者本意的瑕疵才重扣。',
      en: 'High-ISO noise, chromatic aberration, sensor dust, vignetting, distortion, compression artefacts, over-sharpening or HDR halos. Penalise only clear, unintended defects.',
    },
  },
  {
    key: 'composition',
    layer: 'craft',
    label: { zh: '构图与取景', en: 'Composition & framing' },
    lookFor: {
      zh: '视觉主次是否清楚；取景、裁切与边缘巡查；三分、中心、引导线、对称、留白、重复等结构是否有效；水平线、呼吸空间与画面平衡。',
      en: 'Clear visual hierarchy; framing, crop and edge patrol; effective use of thirds, centre, leading lines, symmetry, negative space or pattern; horizon, breathing room and balance.',
    },
  },
  {
    key: 'light',
    layer: 'craft',
    label: { zh: '光线与影调', en: 'Light & tonality' },
    lookFor: {
      zh: '光的方向、软硬与质感；是否抓住黄金时刻、蓝调时刻等好时机；逆光、侧光、顶光或人造光是否服务主体；影调是否有层次。',
      en: 'Direction, quality and texture of light; golden hour, blue hour or other good timing; whether backlight, side light, top light or artificial light serves the subject; tonal depth.',
    },
  },
  {
    key: 'subject',
    layer: 'craft',
    label: { zh: '主体与瞬间', en: 'Subject & moment' },
    lookFor: {
      zh: '人物：眼神、表情、姿态、互动，是否眨眼、遮挡或出现尴尬瞬间；非人物：主体分离度、动作或决定性瞬间、被摄状态。',
      en: 'People: eyes, expression, pose, interaction, blinks or awkward moments. Non-people: subject separation, action, decisive moment and captured state.',
    },
  },
  {
    key: 'emotion',
    layer: 'artistry',
    label: { zh: '叙事与情感', en: 'Story & emotion' },
    lookFor: {
      zh: '照片传达的情绪、氛围、故事与余味；能否让人停留、好奇、共情，或感受到地点与时代的气息。',
      en: 'Mood, atmosphere, story and aftertaste; does it hold attention, create curiosity or empathy, and convey a sense of place or time?',
    },
  },
  {
    key: 'originality',
    layer: 'artistry',
    label: { zh: '原创性与辨识度', en: 'Originality & voice' },
    lookFor: {
      zh: '视点、取景与处理是否有独特性；是否避免陈词滥调；技法是否服务内容，而非用来挽救一张普通照片。',
      en: 'A distinctive viewpoint, framing or treatment; avoids cliché; technique serves the content instead of rescuing an ordinary picture.',
    },
  },
]

export const PROFILES = {
  general: {
    label: { zh: '通用', en: 'General' },
    description: {
      zh: '题材不明时的默认方案：兼顾技术底线、构图、主体与情感。',
      en: 'Default when the shoot has no single genre: balances technical floors, composition, subject and emotion.',
    },
    weights: {
      focus: 14, exposure: 12, color: 8, technical: 6, composition: 16,
      light: 12, subject: 14, emotion: 10, originality: 8,
    },
  },
  portrait: {
    label: { zh: '人像', en: 'Portrait' },
    description: {
      zh: '提高对焦、眼神表情与情感的权重；闭眼和脱焦仍然一票否决。',
      en: 'Raises the weight of focus, expression and emotion; closed eyes and missed focus still veto.',
    },
    weights: {
      focus: 16, exposure: 10, color: 8, technical: 5, composition: 12,
      light: 12, subject: 16, emotion: 12, originality: 9,
    },
  },
  landscape: {
    label: { zh: '风光', en: 'Landscape' },
    description: {
      zh: '更看重对焦、曝光、构图与光线；主体瞬间的权重较低。',
      en: 'Favours focus, exposure, composition and light; the subject-moment weight is low.',
    },
    weights: {
      focus: 16, exposure: 14, color: 10, technical: 8, composition: 18,
      light: 14, subject: 6, emotion: 7, originality: 7,
    },
  },
  event: {
    label: { zh: '活动 / 婚礼', en: 'Event / wedding' },
    description: {
      zh: '瞬间、表情与情绪优先；在大型拍摄中快速找出叙事关键帧。',
      en: 'Prioritises moments, expression and emotion to find key story frames quickly in a large shoot.',
    },
    weights: {
      focus: 13, exposure: 11, color: 7, technical: 5, composition: 13,
      light: 10, subject: 18, emotion: 14, originality: 9,
    },
  },
  street: {
    label: { zh: '街头 / 纪实', en: 'Street / documentary' },
    description: {
      zh: '更看重构图、瞬间、情绪与原创性；允许合理的粗粝感。',
      en: 'Emphasises composition, moment, emotion and originality; allows purposeful grit.',
    },
    weights: {
      focus: 12, exposure: 10, color: 8, technical: 6, composition: 16,
      light: 12, subject: 14, emotion: 12, originality: 10,
    },
  },
}

export const THRESHOLDS = {
  pick: 7.5,
  maybe: 5.5,
  gates: { focus: 4, exposure: 4 },
}

export const VERDICTS = {
  pick: { zh: '精选候选', en: 'Pick' },
  maybe: { zh: '待定', en: 'Maybe' },
  reject: { zh: '淘汰', en: 'Reject' },
  unrated: { zh: '未评', en: 'Unrated' },
}

export const GATE_LABELS = {
  focus: { zh: '对焦分低于 4', en: 'Focus score below 4' },
  exposure: { zh: '曝光分低于 4', en: 'Exposure score below 4' },
  eyesClosed: { zh: '人物闭眼', en: 'Closed eyes' },
  missedFocus: { zh: '主体脱焦', en: 'Missed focus' },
}

export const CATEGORY_GROUPS = {
  composition: {
    label: { zh: '构图', en: 'Composition' },
    values: [
      ['rule_of_thirds', '三分法', 'Rule of thirds'],
      ['centered', '中心构图', 'Centered'],
      ['leading_lines', '引导线', 'Leading lines'],
      ['symmetry', '对称构图', 'Symmetry'],
      ['frame_within_frame', '框景', 'Frame within a frame'],
      ['diagonal', '对角线', 'Diagonal'],
      ['negative_space', '留白', 'Negative space'],
      ['pattern_repetition', '重复与图案', 'Pattern & repetition'],
      ['fill_frame', '充满画面', 'Fill the frame'],
      ['layered_depth', '前后景层次', 'Layered depth'],
      ['other', '其他', 'Other'],
    ],
  },
  tone: {
    label: { zh: '影调', en: 'Tone' },
    values: [
      ['low_key', '暗调', 'Low key'],
      ['high_key', '高调', 'High key'],
      ['mid_key', '中间调', 'Mid key'],
      ['high_contrast', '高对比', 'High contrast'],
      ['low_contrast', '低对比 / 柔和', 'Low contrast / soft'],
      ['silhouette', '剪影', 'Silhouette'],
      ['other', '其他', 'Other'],
    ],
  },
  color: {
    label: { zh: '色彩', en: 'Color' },
    values: [
      ['neutral', '中性色', 'Neutral'],
      ['warm', '暖色', 'Warm'],
      ['cool', '冷色', 'Cool'],
      ['vivid', '浓郁', 'Vivid'],
      ['muted', '低饱和', 'Muted'],
      ['pastel', '柔色 / 粉彩', 'Pastel'],
      ['monochrome', '黑白 / 单色', 'Monochrome'],
      ['cinematic', '电影感', 'Cinematic'],
      ['other', '其他', 'Other'],
    ],
  },
  light: {
    label: { zh: '光线', en: 'Light' },
    values: [
      ['natural_soft', '自然柔光', 'Soft natural light'],
      ['natural_hard', '自然硬光', 'Hard natural light'],
      ['golden_hour', '黄金时刻', 'Golden hour'],
      ['blue_hour', '蓝调时刻', 'Blue hour'],
      ['backlight', '逆光', 'Backlight'],
      ['side_light', '侧光', 'Side light'],
      ['top_light', '顶光', 'Top light'],
      ['overcast', '阴天漫射光', 'Overcast / diffused'],
      ['low_light', '弱光 / 夜景', 'Low light / night'],
      ['artificial', '人造光', 'Artificial light'],
      ['studio', '棚拍布光', 'Studio lighting'],
      ['other', '其他', 'Other'],
    ],
  },
  genre: {
    label: { zh: '题材', en: 'Genre' },
    values: [
      ['portrait', '人像', 'Portrait'],
      ['landscape', '风光', 'Landscape'],
      ['street', '街头', 'Street'],
      ['architecture', '建筑', 'Architecture'],
      ['still_life', '静物', 'Still life'],
      ['food', '美食', 'Food'],
      ['wildlife', '生态 / 野生动物', 'Wildlife'],
      ['travel', '旅行', 'Travel'],
      ['event', '活动 / 婚礼', 'Event / wedding'],
      ['documentary', '纪实', 'Documentary'],
      ['sports', '体育', 'Sports'],
      ['macro', '微距', 'Macro'],
      ['fashion', '时尚', 'Fashion'],
      ['family', '家庭 / 儿童', 'Family / children'],
      ['night', '夜景', 'Night'],
      ['abstract', '抽象', 'Abstract'],
      ['other', '其他', 'Other'],
    ],
  },
}

/** Dimensions the finished selection can be grouped by. */
export const GROUP_DIMENSIONS = [
  { key: 'composition' },
  { key: 'tone' },
  { key: 'color' },
  { key: 'light' },
  { key: 'genre' },
  { key: 'verdict' },
]

const ALIASES = {
  composition: {
    thirds: 'rule_of_thirds', rule_of_third: 'rule_of_thirds', center: 'centered',
    centre: 'centered', centered_composition: 'centered', leading_line: 'leading_lines',
    lines: 'leading_lines', reflective: 'mirror', mirror: 'symmetry', frame: 'frame_within_frame',
    framing: 'frame_within_frame', negative: 'negative_space', pattern: 'pattern_repetition',
    repetition: 'pattern_repetition', fill: 'fill_frame', depth: 'layered_depth', layers: 'layered_depth',
  },
  tone: {
    lowkey: 'low_key', highkey: 'high_key', midkey: 'mid_key', medium: 'mid_key',
    soft: 'low_contrast', contrasty: 'high_contrast', silhouette_dark: 'silhouette',
  },
  color: {
    colourful: 'vivid', colorful: 'vivid', saturated: 'vivid', desaturated: 'muted',
    pastel_colors: 'pastel', black_and_white: 'monochrome', bw: 'monochrome',
    teal_and_orange: 'cinematic', teal_orange: 'cinematic',
  },
  light: {
    golden: 'golden_hour', sunrise: 'golden_hour', sunset: 'golden_hour', blue: 'blue_hour',
    backlit: 'backlight', side: 'side_light', top: 'top_light', cloudy: 'overcast',
    night: 'low_light', lowlight: 'low_light', artificial_lighting: 'artificial', flash: 'artificial',
  },
  genre: {
    people: 'portrait', human: 'portrait', nature: 'landscape', scenic: 'landscape',
    urban: 'street', city: 'street', architecture_building: 'architecture',
    stilllife: 'still_life', animal: 'wildlife', animals: 'wildlife', travel_photography: 'travel',
    wedding: 'event', party: 'event', reportage: 'documentary', sport: 'sports',
    close_up: 'macro', kids: 'family', children: 'family', nightscape: 'night',
  },
}

const REVERSE = {}
for (const [dim, group] of Object.entries(CATEGORY_GROUPS)) {
  REVERSE[dim] = {}
  for (const [key, zh, en] of group.values) {
    REVERSE[dim][key] = key
    REVERSE[dim][zh] = key
    REVERSE[dim][en.toLowerCase()] = key
    for (const alias of Object.keys(ALIASES[dim] ?? {})) {
      if (ALIASES[dim][alias] === key) REVERSE[dim][alias] = key
    }
  }
}

/** Turn provider output into one of the declared category keys. */
export function normalizeCategoryValue(dim, raw) {
  const group = CATEGORY_GROUPS[dim]
  if (!group) return 'other'
  if (raw && typeof raw === 'object') raw = raw.primary ?? raw.value ?? raw.label
  const clean = String(raw ?? '').trim().toLowerCase().replace(/[\s\-/]+/g, '_')
  const direct = REVERSE[dim]?.[clean] ?? REVERSE[dim]?.[clean.replace(/_/g, ' ')]
  if (direct) return direct
  const known = new Set(group.values.map(row => row[0]))
  return known.has(clean) ? clean : 'other'
}

export function categoryLabel(dim, key, andFallback = 'other') {
  const group = CATEGORY_GROUPS[dim]
  if (!group) return String(key ?? andFallback)
  const match = group.values.find(row => row[0] === key)
  return match ? match[1] : andFallback === 'other' ? '其他' : String(key ?? '')
}

export function categoryLabelEn(dim, key) {
  const group = CATEGORY_GROUPS[dim]
  const match = group?.values.find(row => row[0] === key)
  return match ? match[2] : 'Other'
}

export function weightSum(profileKey) {
  const weights = PROFILES[profileKey]?.weights ?? {}
  return DIMENSION_KEYS.reduce((sum, key) => sum + (Number(weights[key]) || 0), 0)
}

function asNumber(value, name) {
  const n = typeof value === 'string' ? Number(value.trim()) : Number(value)
  if (!Number.isFinite(n)) throw new Error(`模型返回的 ${name} 分数不是数字`)
  let normalized = n
  // Some providers answer 0–100 despite the 1–10 instruction.
  if (normalized > 10 && normalized <= 100) normalized /= 10
  return Math.round(Math.min(10, Math.max(0, normalized)) * 10) / 10
}

function asBool(value) {
  if (typeof value === 'boolean') return value
  if (typeof value === 'string') return /^(true|yes|1|是|闭眼)$/i.test(value.trim())
  return Boolean(value)
}

export function normalizeAiResult(raw, fallbackId) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('模型返回的照片结果格式不正确')
  const id = String(raw.id ?? raw.photoId ?? raw.photo_id ?? fallbackId ?? '').trim()
  if (!id) throw new Error('模型返回的照片结果缺少 id')
  const scoreSource = raw.scores && typeof raw.scores === 'object' ? raw.scores
    : raw.dimensions && typeof raw.dimensions === 'object' ? raw.dimensions
      : raw
  const scores = {}
  for (const key of DIMENSION_KEYS) {
    const dim = DIMENSIONS.find(d => d.key === key)
    scores[key] = asNumber(scoreSource[key], dim?.label?.zh ?? key)
  }
  const flagsRaw = raw.flags && typeof raw.flags === 'object' ? raw.flags : {}
  const flags = {
    eyesClosed: asBool(flagsRaw.eyesClosed ?? flagsRaw.eyes_closed),
    missedFocus: asBool(flagsRaw.missedFocus ?? flagsRaw.missed_focus),
    motionBlur: asBool(flagsRaw.motionBlur ?? flagsRaw.motion_blur),
    overexposed: asBool(flagsRaw.overexposed),
    underexposed: asBool(flagsRaw.underexposed),
    severeNoise: asBool(flagsRaw.severeNoise ?? flagsRaw.severe_noise),
  }
  const catsRaw = raw.categories && typeof raw.categories === 'object' ? raw.categories : {}
  const categories = {}
  for (const dim of ['composition', 'tone', 'color', 'light', 'genre']) {
    const source = catsRaw[dim]
    const primary = normalizeCategoryValue(dim, source)
    const secondarySource = source && typeof source === 'object' && Array.isArray(source.secondary)
      ? source.secondary : Array.isArray(source) ? source.slice(1) : []
    const secondary = []
    for (const item of secondarySource) {
      const normalized = normalizeCategoryValue(dim, item)
      if (normalized !== 'other' && !secondary.includes(normalized) && normalized !== primary) secondary.push(normalized)
    }
    categories[dim] = { primary, secondary: secondary.slice(0, 3) }
  }
  const subjectRaw = catsRaw.subject
  const subject = typeof subjectRaw === 'string'
    ? { primary: subjectRaw.trim(), tags: [] }
    : {
        primary: String(subjectRaw?.primary ?? subjectRaw?.value ?? '').trim(),
        tags: Array.isArray(subjectRaw?.tags) ? subjectRaw.tags.map(tag => String(tag).trim()).filter(Boolean).slice(0, 6) : [],
      }
  const list = value => Array.isArray(value) ? value.map(item => String(item).trim()).filter(Boolean).slice(0, 5) : []
  return {
    id,
    scores,
    flags,
    categories: { ...categories, subject },
    summary: String(raw.summary ?? raw.comment ?? raw.reason ?? '').trim().slice(0, 400),
    strengths: list(raw.strengths),
    improvements: list(raw.improvements),
  }
}

export function computeOverall(scores, profileKey = 'general') {
  const weights = PROFILES[profileKey]?.weights ?? PROFILES.general.weights
  let total = 0
  let weight = 0
  for (const key of DIMENSION_KEYS) {
    total += (scores[key] ?? 0) * (weights[key] ?? 0)
    weight += weights[key] ?? 0
  }
  return weight ? Math.round((total / weight) * 10) / 10 : 0
}

export function gateFailures(scores, flags) {
  const failures = []
  if (scores.focus < THRESHOLDS.gates.focus) failures.push('focus')
  if (scores.exposure < THRESHOLDS.gates.exposure) failures.push('exposure')
  if (flags.eyesClosed) failures.push('eyesClosed')
  if (flags.missedFocus) failures.push('missedFocus')
  return failures
}

/** Overall and verdict are computed by the plugin, not taken on trust from the model. */
export function finalizeAnalysis(normalized, { provider, model, profile = 'general', analyzedAt = new Date().toISOString() }) {
  const overall = computeOverall(normalized.scores, profile)
  const gates = gateFailures(normalized.scores, normalized.flags)
  const verdict = gates.length > 0 ? 'reject'
    : overall >= THRESHOLDS.pick ? 'pick'
      : overall >= THRESHOLDS.maybe ? 'maybe' : 'reject'
  return {
    provider,
    model,
    via: provider,
    profile,
    rubricVersion: RUBRIC_VERSION,
    scores: normalized.scores,
    overall,
    verdict,
    gateFailures: gates,
    flags: normalized.flags,
    categories: normalized.categories,
    summary: normalized.summary,
    strengths: normalized.strengths,
    improvements: normalized.improvements,
    analyzedAt,
  }
}

export function publicRubric() {
  return {
    version: RUBRIC_VERSION,
    dimensions: DIMENSIONS.map(dim => ({ ...dim, weight: PROFILES.general.weights[dim.key] })),
    layers: LAYERS,
    profiles: Object.entries(PROFILES).map(([key, profile]) => ({
      key, label: profile.label, description: profile.description, weights: profile.weights,
    })),
    thresholds: THRESHOLDS,
    verdicts: VERDICTS,
    gateLabels: GATE_LABELS,
    groupDimensions: GROUP_DIMENSIONS,
    categories: Object.fromEntries(Object.entries(CATEGORY_GROUPS).map(([key, group]) => [
      key,
      {
        label: group.label,
        values: group.values.map(([value, zh, en]) => ({ key: value, label: { zh, en } })),
      },
    ])),
  }
}

/** The model-facing rubric contract. */
export function buildSystemPrompt(profile = 'general', language = 'zh') {
  const p = PROFILES[profile] ?? PROFILES.general
  const languageLine = language === 'en'
    ? 'Write summary, strengths and improvements in English.'
    : 'summary、strengths 与 improvements 使用简体中文。'
  const scoreAnchors = `
评分锚点（每项 1–10 分，可有一位小数）：
- 1–2：不可用，硬伤明显。
- 3–4：明显缺陷，通常应淘汰。
- 5–6：及格但普通，或可通过后期补救，适合待定。
- 7–8：优秀，值得进入后期，但仍非完美。
- 9–10：罕见、作品级，几乎无需修补。
`.trim()
  const dimensions = DIMENSIONS.map((dim, index) => {
    const zhName = dim.label.zh
    const weight = p.weights[dim.key]
    const gate = dim.gate ? `；硬门槛：低于 ${dim.gate} 分将触发淘汰` : ''
    return `${index + 1}. ${dim.key}（${zhName}，权重 ${weight}%${gate}）：${dim.lookFor.zh}`
  }).join('\n')
  const enums = Object.entries(CATEGORY_GROUPS).map(([dim, group]) => {
    const values = group.values.map(([key, zh]) => `${key}（${zh}）`).join('、')
    return `- ${dim}: ${values}`
  }).join('\n')
  return `你是资深摄影编辑（photo editor），负责商业、人像、纪实与风光拍摄的初选。你的工作不是凭喜好说“好看”，而是依据下面的评价体系，为每张照片独立打分并决定它是否值得进入后期。

【评价体系：三阶九维】
技术底线（Skill）→ 视觉表达（Craft）→ 作品价值（Artistry）。
方案：${profile}（${p.label.zh}，${p.label.en}）。九个维度的权重如下。
${dimensions}

${scoreAnchors}

【必须遵守的判断规则】
1. 只依据画面中能看见的事实。看不清就保守处理，不虚构细节。
2. 严格区分“技术失误”和“创作意图”。有意的慢门动态、抽象模糊、高噪点风格、极端明暗不是缺陷；但如果无法判断是否故意，按失误处理——意图含混通常意味着执行不足。
3. 人物闭眼（eyesClosed）只在清楚看到眼睛闭合或半闭到影响表情时为 true。侧脸、背对、低头、墨镜、被遮挡、太远看不清时必须为 false。
4. missedFocus 只在主体（人物优先看眼睛）明确脱焦且非有意时为 true。景深很浅但焦点正确不算。
5. focus < 4、exposure < 4、eyesClosed=true 或 missedFocus=true 都会触发一票否决，最终结论会直接变成 reject；请只在确实如此时给出。
6. 不因题材偏好（人像 / 风光 / 街拍）改变尺度；用同一把尺子。组照中的“是否重复”不在这里判断。
7. 结论要具体、可执行：优点和可改进处各 0–3 条，不写空话。
8. ${languageLine}

【分类字段】
categories 中每个字段必须有 primary；secondary 为 0–3 个可选补充值。primary 与 secondary 必须从下面的枚举中选择，不要自造 key：
${enums}
- subject 不要求枚举：{"primary":"画面主体（如：海边逆光人像、雪山日落）","tags":["最多 6 个关键词"]}

【输出格式】
只输出一个 JSON 对象，不要 markdown 代码块、不要解释、不要额外文字。结构必须是：
{"results":[{"id":"照片id","scores":{"focus":8,"exposure":7.5,"color":8,"technical":8,"composition":7,"light":8,"subject":7,"emotion":7,"originality":6},"flags":{"eyesClosed":false,"missedFocus":false,"motionBlur":false,"overexposed":false,"underexposed":false,"severeNoise":false},"summary":"一句话结论","strengths":["优点"],"improvements":["可改进处"],"categories":{"composition":{"primary":"rule_of_thirds","secondary":[]},"tone":{"primary":"mid_key","secondary":[]},"color":{"primary":"warm","secondary":[]},"light":{"primary":"golden_hour","secondary":[]},"genre":{"primary":"portrait","secondary":[]},"subject":{"primary":"海边逆光人像","tags":["海边","逆光"]}}}]}
results 必须为每个输入照片 id 各返回一条，数量、id 与输入完全对应，顺序一致。`
}

export function buildUserText(photos, profile = 'general') {
  const p = PROFILES[profile] ?? PROFILES.general
  const weightText = DIMENSION_KEYS.map(key => `${key} ${p.weights[key]}`).join(', ')
  const list = photos.map(photo => `${photo.id}（${photo.filename}）`).join('、')
  return `请评价本组的 ${photos.length} 张照片：${list}。
权重：${weightText}。
逐张独立打分；不要把一张的结论套到另一张。按系统要求只输出 JSON。`
}

export function profileLabel(profileKey, locale = 'zh') {
  const profile = PROFILES[profileKey] ?? PROFILES.general
  return profile.label[locale] ?? profile.label.zh
}
