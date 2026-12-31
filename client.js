window.__ModuleLoader__.load({
  id: 'dsh-xuantumiao',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useMemo, useRef, useCallback } = React

    const DICT = {
      zh: {
        'panel.title': '选图喵',
        'brand.name': '选图喵',
        'brand.tagline': "筛选 · 整理 · 导出",
        'nav.cull': '筛选台',
        'nav.rubric': '评价体系',
        'nav.ai': "模型",
        'action.close': '关闭',
        'action.cancel': '取消',
        'action.back': '返回修改',
        'action.save': '保存',
        'action.saving': '正在保存…',
        'action.saveTest': '保存并测试',
        'action.testing': '正在测试…',
        'action.delete': '删除',
        'action.confirm': '确认',
        'action.done': '完成',
        'action.cancelTask': '取消任务',
        'action.chooseFolder': '选择文件夹…',
        'action.retry': '重试',
        'action.reload': '重新加载',
        'loading.text': '正在打开选图喵…',
        'bootError.title': '选图喵暂时打不开',
        'bootError.retry': '重新加载',
        'topbar.newSession': "导入",
        'topbar.sessionLabel': '选择拍摄场次',
        'topbar.deleteSession': '删除当前场次',
        'topbar.aiReady': "模型可用",
        'topbar.aiNotReady': "模型未配置",
        'topbar.jobRunning': '任务进行中',
        'topbar.showJob': '查看当前任务',
        'topbar.noSession': '还没有拍摄场次',
        'topbar.newBlocked': '当前有任务正在运行，等它完成后再开始新的导入',
        'welcome.title': "选图喵",
        'welcome.lead': "导入一次拍摄，自动初筛候选，再按你的标准复核和导出。",
        'welcome.step1.title': "导入素材",
        'welcome.step1.desc': "从相机卡或文件夹导入照片和视频，可复制到工作文件夹；原片只读。",
        'welcome.step2.title': "自动初筛",
        'welcome.step2.desc': "按九个维度评分，给出淘汰、待定或精选候选。",
        'welcome.step3.title': "复核与导出",
        'welcome.step3.desc': "人工留弃优先；精选原片可按构图、影调、色彩、光线或题材分组复制。",
        'welcome.ctaImport': "导入素材",
        'welcome.ctaAi': "模型设置",
        'welcome.emptyTitle': "还没有拍摄场次",
        'welcome.emptyLead': "先导入一次拍摄，场次会出现在这里。",
        'welcome.stepsLabel': "工作流程",
        'cull.filterAll': '全部',
        'cull.filterLabel': '按结论筛选',
        'cull.sortLabel': '排序',
        'cull.sort.overall': '综合分最高',
        'cull.sort.name': '文件名 A → Z',
        'cull.sort.focus': '对焦分最高',
        'cull.sort.composition': '构图分最高',
        'cull.sort.light': '光线分最高',
        'cull.sort.exposure': '曝光分最高',
        'cull.sort.color': '色彩分最高',
        'cull.groupLabel': '分组方式',
        'cull.groupNone': '不分组',
        'cull.groupUngrouped': '未分类',
        'cull.groupVerdict': '结论',
        'cull.groupSimilar': '相似组',
        'cull.groupOthers': '其余照片',
        'cull.groupBest': '组内推荐',
        'cull.similarEmpty': '还没有相似组。先点「相似分组」，再开始评价。',
        'cull.similarAwaitingEvaluation': '相似组已生成。点击「筛选评价」后，会标出每组推荐。',
        'cull.similarNone': '没有发现相似组。',
        'cull.startGroup': '相似分组',
        'cull.startingGroup': '正在分组…',
        'cull.startGroupHint': '只计算相似组，不调用模型。',
        'cull.profileLabel': '评价方案',
        'cull.analyzePending': "筛选评价",
        'cull.groupAndEvaluate': '相似分组并开始筛选评价',
        'cull.evaluateMenu': '更多评价操作',
        'cull.analyzeAll': '重评全部',
        'cull.export': '导出',
        'cull.aiNotReadyTitle': "模型未配置",
        'cull.aiNotReadyBody': "在“模型”页连接本地模型或云端 API 后即可开始筛选；也可以先人工留弃并导出。",
        'cull.aiNotReadyCta': "模型设置",
        'cull.noFiltered': '当前筛选下没有文件。',
        'cull.clearFilter': '清除筛选',
        'cull.noImages': '这个场次里没有照片；视频仍可人工标记后导出。',
        'cull.analyzedLabel': '已评分',
        'cull.pendingLabel': '待评',
        'cull.videosNote': "视频不参与自动评分",
        'cull.manualTag': '人工',
        'cull.failedTag': '失败',
        'cull.openDetail': '查看照片详情',
        'cull.rootHint': '原片位置',
        'cull.showing': '显示',
        'cull.filtered': '筛选结果',
        'cull.loadMore': '加载更多',
        'cull.of': '/',
        'cull.pick': '精选',
        'cull.maybe': '待定',
        'cull.reject': '淘汰',
        'cull.unrated': '未评',
        'cull.noAnalysisHint': "还没有筛选结果。点击“筛选评价”开始。",
        'cull.reviewHint': "点击照片查看详情并人工留弃",
        'cull.confirmReanalyzeTitle': '重评全部照片？',
        'cull.confirmReanalyzeBody': "这会再次调用模型，覆盖本场次已有的评分、结论和分组；人工留弃会保留。",
        'cull.confirmReanalyzeAction': '重评全部',
        'cull.starting': '正在启动…',
        'cull.ungroupedLabel': '未分类',
        'cull.defaultProfile': '默认方案',
        'cull.aiFailedCount': '张评分失败',
        'cull.cardUnrated': '未评分',
        'cull.cardFailed': '评分失败',
        'cull.noPendingTitle': "没有未评照片（视频不参与自动评分）",
        'cull.viewUnrated': '查看未评',
        'dim.focus': '对焦',
        'dim.composition': '构图',
        'dim.exposure': '曝光',
        'dim.color': '色彩',
        'dim.light': '光线',
        'dim.subject': '主体',
        'dim.technical': '技术',
        'dim.emotion': '情感',
        'dim.originality': '原创',
        'rubric.title': "评价体系",
        'rubric.lead': "九个维度各 1–10 分；权重由评价方案决定，结论由插件按加权分和硬门槛计算，不采用模型自报的总分。",
        'rubric.source': '参考：David Travis ARPS 在 RPS 提出的 Skill / Craft / Artistry 照片评估框架，以及 Lightroom Classic Assisted Culling 与 Aftershoot 对闭眼、脱焦、曝光问题的门槛式筛选。',
        'rubric.sourceLink': '阅读 RPS 原文',
        'rubric.profileTitle': '选择评价方案',
        'rubric.profileHint': "方案只改变九个维度的权重，不改门槛与评分尺度。新场次的默认方案在“模型”页设置。",
        'rubric.verdictTitle': "结论",
        'rubric.thresholdTitle': '结论怎么来',
        'rubric.thresholdOverall': '综合分 = 九维分数按权重加权平均（由插件计算）。',
        'rubric.thresholdPick': '未触发任何门槛 → 精选候选。',
        'rubric.thresholdMaybe': '未触发任何门槛 → 待定。',
        'rubric.thresholdReject': '或触发任一门槛 → 淘汰。',
        'rubric.gateTitle': '一票否决门槛',
        'rubric.gateLine': '对焦分 < 4；曝光分 < 4；人物明确闭眼；主体明确脱焦。',
        'rubric.gateIntent': '判断时会区分技术失误与创作意图；意图含糊时按失误处理。有意的动态模糊、高噪点风格或极端明暗不会被误判为缺陷。',
        'rubric.layerWeight': '权重',
        'rubric.gateTag': '门槛 < 4',
        'rubric.categoryTitle': '分类维度',
        'rubric.categoryHint': "分类由模型在评分时给出；归类键始终来自固定枚举。",
        'rubric.note': "模型评分只用于初选，最终选择权始终在你。",
        'ai.title': "模型设置",
        'ai.lead': "本地模型、云端 API 和自定义分析器分别保存；可在筛选台随时切换。",
        'ai.providerTitle': "模型来源",
        'ai.providerOpenai': "云端 API",
        'ai.providerOpenaiDesc': "适用于 OpenAI、阿里云百炼兼容模式、硅基流动、OpenRouter 等远程服务。",
        'ai.providerLocal': "本地模型",
        'ai.providerLocalDesc': "在本机 Ollama 上运行 Qwen3-VL 等模型，预览不离开电脑，也没有按次费用。",
        'ai.providerLocalShort': "本地模型",
        'ai.providerOpenaiShort': "云端 API",
        'ai.providerCustomShort': "自定义分析器",
        'ai.providerCustom': '自定义 HTTP 分析器',
        'ai.providerCustomDesc': "你自己的服务接收预览图和评价规则，返回同一套结果结构。",
        'ai.localTitle': '本地模型连接',
        'ai.localIntro': '在 Ollama 或兼容的本地服务上运行视觉模型。预览只在本机处理；建议每批 1 张，并把上下文设为 8k–16k。',
        'ai.localHint': "先启动 Ollama 并拉取模型；模型名称要与 ollama list 显示的一致。",
        'ai.localUrlHint': 'Ollama 默认 http://127.0.0.1:11434/v1；LM Studio 通常是 http://127.0.0.1:1234/v1。',
        'ai.localModelPlaceholder': '例如 qwen3-vl:8b-instruct-q4_K_M',
        'ai.notConfiguredSuffix': '（未配置）',
        'ai.providerUnsaved': "模型来源已更改，保存后生效。",
        'cull.aiSource': "模型",
        'ai.baseUrl': '接口地址',
        'ai.baseUrlPlaceholder': 'https://api.openai.com/v1',
        'ai.baseUrlHint': '填到 /v1 为止，具体路径由下面的请求路径决定。',
        'ai.path': '请求路径',
        'ai.model': '模型名称',
        'ai.modelPlaceholder': '例如 gpt-4.1-mini、qwen-vl-max、qwen2.5vl:7b',
        'ai.apiKey': 'API 密钥',
        'ai.apiKeyStored': '已保存，末四位',
        'ai.apiKeyKeep': '留空表示不修改',
        'ai.apiKeyPlaceholder': 'sk-…',
        'ai.clearKey': '清除已保存的密钥',
        'ai.advanced': '模型参数',
        'ai.detail': '图片细节档位',
        'ai.detailLow': 'low · 最省 token',
        'ai.detailHigh': 'high · 更利于看表情与焦点',
        'ai.detailAuto': 'auto · 交给模型决定',
        'ai.detailHint': '常用 low；重视闭眼、眼神和焦点判断时可换 high，费用更高。',
        'ai.outputLanguage': "评语语言",
        'ai.outputLanguageZh': '简体中文',
        'ai.outputLanguageEn': 'English',
        'ai.outputLanguageHint': "只影响模型写的评语；界面语言跟随 DeepSeek Harness。",
        'ai.batchSize': '每批图片数',
        'ai.batchSizeHint': '1–4。第一次建议 1 或 2，更好定位失败原因。',
        'ai.maxTokens': '最大输出 token',
        'ai.timeout': '超时（秒）',
        'ai.customTitle': '分析器连接',
        'ai.endpoint': '分析器地址',
        'ai.endpointPlaceholder': 'https://your-service.example/analyze',
        'ai.token': '访问令牌',
        'ai.tokenStored': '已保存，末四位',
        'ai.tokenKeep': '留空表示不修改',
        'ai.clearToken': '清除已保存的令牌',
        'ai.authHeader': '认证 Header',
        'ai.authScheme': '认证前缀',
        'ai.customBatchSize': '每批图片数',
        'ai.customBatchHint': '1–8，由你的服务决定一次能处理多少张。',
        'ai.protocolTitle': '预留协议 xuantumiao-analyzer-v1',
        'ai.protocolDesc': '插件以 POST JSON 调用你的地址：request 为 analyze 时逐张评价并返回 results；为 ping 时只需返回 {"ok":true}。',
        'ai.protocolShow': '查看请求与响应示例',
        'ai.protocolNote': '完整约定见插件文档 docs/AI-INTERFACE.md。',
        'ai.defaultProfile': '新场次的默认评价方案',
        'ai.defaultProfileHint': '仍可在筛选台临时切换方案。',
        'ai.save': '保存',
        'ai.saving': '正在保存…',
        'ai.saved': '设置已保存。',
        'ai.tested': '连接测试通过。',
        'ai.privacyTitle': '数据与隐私',
        'ai.privacyBody': "密钥只保存在本机的插件数据文件里（权限 600）。只有你点击“筛选评价”时，插件才会把不超过 1280 像素的 JPEG 预览图发送给你配置的模型服务；原片和原始文件不会被上传。",
        'ai.privacyNote': '使用云端模型会把预览图发送给该服务商，请先确认其隐私政策。',
        'ai.statusReady': "可用",
        'ai.statusNotReady': "未完成",
        'ai.formHint': '测试连接会先保存当前设置。',
        'ai.providerLabel': "当前模型",
        'ai.insecureHttp': '这个地址使用未加密的 http。访问令牌或预览图可能以明文经过网络；建议改用 https，或只在可信的本机 / 局域网环境中使用。',
        'ingest.title': "导入素材",
        'ingest.lead': "从相机、SD 卡或拍摄文件夹建立场次；可先把原片复制到工作文件夹。",
        'ingest.source': '素材来源',
        'ingest.sourcePlaceholder': '/Volumes/…/DCIM 或 ~/Pictures/2026-京都',
        'ingest.sourceHint': '会递归扫描其中的照片与视频（RAW、HEIC、JPEG、MOV、MP4 等）。',
        'ingest.working': '工作文件夹',
        'ingest.workingPlaceholder': '/Users/you/Pictures/2026-京都',
        'ingest.workingHint': '推荐填写。原片会按原有相对路径复制到这里；留空则直接读取来源文件夹，不复制任何文件。',
        'ingest.titleLabel': '场次名称',
        'ingest.titlePlaceholder': '例如：2026 京都秋拍',
        'ingest.titleHint': '留空则用“文件夹名 · 日期”。',
        'ingest.note': '原片只会被读取和复制，不会被移动、重命名或删除。',
        'ingest.start': '扫描并导入',
        'ingest.starting': '正在启动…',
        'ingest.busyTitle': '正在整理素材',
        'ingest.resultTitle': '原片已经整理好',
        'ingest.resultLine': "拍摄场次已建立，可以进入筛选台开始初筛。",
        'ingest.resultCopied': '已复制',
        'ingest.resultSkipped': '跳过已存在',
        'ingest.resultFailed': '失败',
        'ingest.resultPhotos': '张照片',
        'ingest.resultVideos': '个视频',
        'ingest.where': '原片位置',
        'ingest.enter': '进入筛选台',
        'ingest.cancelTask': '取消导入',
        'ingest.errorTitle': '导入没有完成',
        'ingest.back': '返回修改',
        'ingest.needSource': '请先选择素材文件夹。',
        'ingest.pickerUnavailable': '当前环境没有提供目录选择器，请直接输入文件夹路径。',
        'ingest.scanSkipped': '已忽略隐藏文件或不支持的格式',
        'ingest.inPlace': '未复制原片，直接读取原文件夹',
        'ingest.libraryLabel': '工作文件夹',
        'export.title': '导出原片',
        'export.lead': '把选中的原片按分组复制到目标文件夹，交给 Lightroom、Capture One 或其他后期软件。',
        'export.range': '导出范围',
        'export.range.pick': '精选候选',
        'export.range.maybe': '待定',
        'export.range.all': '全部文件',
        'export.range.visible': '当前筛选结果',
        'export.rangeHintPick': "包含筛选判定的精选候选，以及你人工标为“留”的文件。",
        'export.rangeHintMaybe': "包含筛选判定的待定候选，以及你人工标为“待定”的文件。",
        'export.rangeHintAll': '导出这个场次里的所有照片和视频。',
        'export.rangeHintVisible': '使用筛选台当前的结论筛选结果（包括视频）。',
        'export.groupBy': '按什么分组',
        'export.groupNone': '全部放在同一层',
        'export.destination': '目标文件夹',
        'export.destinationHint': '不能与素材根目录相同；文件夹不存在会自动创建。',
        'export.note': '只复制，不移动不删除；目标里已有同名且大小相同的文件会跳过，大小不同会加编号。',
        'export.submit': '开始导出',
        'export.starting': '正在启动…',
        'export.busyTitle': '正在复制原片',
        'export.resultTitle': '导出完成',
        'export.copied': '已复制',
        'export.skipped': '已存在并跳过',
        'export.failed': '失败',
        'export.groupsTitle': '分组',
        'export.manifest': '目标文件夹里的 xuantumiao-export.json 记录了本次评分、结论和分组。',
        'export.needDest': '请填写目标文件夹。',
        'export.none': '这个范围内没有可导出的文件，请换一个范围。',
        'export.folderRoot': '根目录',
        'export.pickerUnavailable': '当前环境没有提供目录选择器，请直接输入文件夹路径。',
        'export.tooMany': '选中数量过多，请缩小范围',
        'detail.overall': '综合',
        'detail.tagline': '照片详情',
        'detail.profile': '评价方案',
        'detail.aiVerdict': "模型结论",
        'detail.manualVerdict': '人工判断',
        'detail.markPick': '留',
        'detail.markMaybe': '待定',
        'detail.markReject': '弃',
        'detail.clearManual': '清除人工判断',
        'detail.aiSummary': "评语",
        'detail.strengths': '优点',
        'detail.improvements': '可改进',
        'detail.categories': '分类',
        'detail.flags': '触发的问题',
        'detail.gates': '否决门槛',
        'detail.scores': '九维评分',
        'detail.unrated': "还没有筛选结果。",
        'detail.videoNote': "视频不参与自动评分；可以人工标记后导出。",
        'detail.failed': '评分失败',
        'detail.previewFailed': '预览暂时不可用',
        'detail.file': '文件',
        'detail.manualSaved': '人工判断已更新',
        'detail.weight': '权重',
        'detail.tags': '标签',
        'detail.prev': '上一张',
        'detail.next': '下一张',
        'detail.noCategories': '还没有分类。',
        'detail.scored': '已评分',
        'flag.eyesClosed': '人物闭眼',
        'flag.missedFocus': '主体脱焦',
        'flag.motionBlur': '运动模糊',
        'flag.overexposed': '高光溢出',
        'flag.underexposed': '欠曝',
        'flag.severeNoise': '噪点明显',
        'confirm.deleteTitle': '删除这个场次？',
        'confirm.deleteBody': '只会从选图喵的场次列表和预览缓存中移除；素材文件夹里的原片不会被删除。',
        'confirm.deleteAction': '删除场次',
        'confirm.cancel': '取消',
        'toast.ingestDone': '原片已导入，可以开始筛选。',
        'toast.analyzeDone': "筛选完成。",
        'toast.groupDone': '相似分组完成。',
        'toast.exportDone': '原片已导出。',
        'toast.jobFailed': '任务失败。',
        'toast.loadFailed': '加载失败。',
        'toast.cannotStart': '暂时不能开始新任务。',
        'toast.manualSaved': '人工判断已更新。',
        'toast.sessionDeleted': '场次已删除；原片没有被改动。',
        'toast.providerSwitched': "已切换模型：",
        'job.phase.queued': '排队中',
        'job.phase.scan': '扫描素材',
        'job.phase.copy': '复制原片',
        'job.phase.analyze': "模型评分",
        'job.phase.group': '相似分组',
        'job.phase.export': '导出原片',
        'job.phase.done': '完成',
        'job.failed': '任务失败',
        'job.canceled': '已取消',
        'job.canceling': '正在取消…',
        'job.processed': '已处理',
        'preview.photo': '照片',
        'preview.video': '视频',
        'preview.unavailable': '预览不可用',
        'preview.loading': '正在生成预览…',
        'cull.imageCount': '张照片',
        'cull.videoCount': '个视频',
        'ingest.copyingNote': '正在复制原片，请保持磁盘连接。',
        'ingest.noWorkingTitle': '未设置工作文件夹',
        'ingest.noWorkingBody': '这次不会复制原片，只读取来源文件夹。更稳妥的做法是填一个工作文件夹，把相机里的原片先导出过来。',
        'ai.testFailed': '连接测试没有通过。',
        'ai.needSaveFirst': '保存后再测试。',
        'ai.proxy': '不填写密钥也可以，适用于本地免鉴权服务。',
      },
      en: {
        'panel.title': '选图喵',
        'brand.name': '选图喵',
        'brand.tagline': "Cull · sort · export",
        'nav.cull': 'Cull',
        'nav.rubric': 'Rubric',
        'nav.ai': "Model",
        'action.close': 'Close',
        'action.cancel': 'Cancel',
        'action.back': 'Back to form',
        'action.save': 'Save',
        'action.saving': 'Saving…',
        'action.saveTest': 'Save & test',
        'action.testing': 'Testing…',
        'action.delete': 'Delete',
        'action.confirm': 'Confirm',
        'action.done': 'Done',
        'action.cancelTask': 'Cancel task',
        'action.chooseFolder': 'Choose folder…',
        'action.retry': 'Try again',
        'action.reload': 'Reload',
        'loading.text': 'Opening 选图喵…',
        'bootError.title': "选图喵 couldn't open",
        'bootError.retry': 'Reload',
        'topbar.newSession': "Import",
        'topbar.sessionLabel': 'Choose a shoot',
        'topbar.deleteSession': 'Delete this shoot',
        'topbar.aiReady': "Model ready",
        'topbar.aiNotReady': "Model not set up",
        'topbar.jobRunning': 'Task running',
        'topbar.showJob': 'View current task',
        'topbar.noSession': 'No shoots yet',
        'topbar.newBlocked': 'A task is running. Finish it before importing another shoot.',
        'welcome.title': "选图喵",
        'welcome.lead': "Import a shoot, run the first pass, then review and export by your own criteria.",
        'welcome.step1.title': "Import",
        'welcome.step1.desc': "Bring photos and videos in from a camera card or folder; originals stay read-only.",
        'welcome.step2.title': "First pass",
        'welcome.step2.desc': "Score each frame across nine dimensions and propose reject, maybe or pick.",
        'welcome.step3.title': "Review & export",
        'welcome.step3.desc': "Your manual calls take priority; copy picks into folders by composition, tone, color, light or genre.",
        'welcome.ctaImport': "Import",
        'welcome.ctaAi': "Model settings",
        'welcome.emptyTitle': "No shoots yet",
        'welcome.emptyLead': "Import a shoot and it will show up here.",
        'welcome.stepsLabel': "Workflow",
        'cull.filterAll': 'All',
        'cull.filterLabel': 'Filter by verdict',
        'cull.sortLabel': 'Sort',
        'cull.sort.overall': 'Highest overall',
        'cull.sort.name': 'File name A → Z',
        'cull.sort.focus': 'Highest focus',
        'cull.sort.composition': 'Highest composition',
        'cull.sort.light': 'Highest light',
        'cull.sort.exposure': 'Highest exposure',
        'cull.sort.color': 'Highest color',
        'cull.groupLabel': 'Group by',
        'cull.groupNone': 'No grouping',
        'cull.groupUngrouped': 'Uncategorized',
        'cull.groupVerdict': 'Verdict',
        'cull.groupSimilar': 'Similar groups',
        'cull.groupOthers': 'Other photos',
        'cull.groupBest': 'Group pick',
        'cull.similarEmpty': 'No similar groups yet. Group similar shots first, then evaluate.',
        'cull.similarAwaitingEvaluation': 'Similar groups are ready. Click “Screen & evaluate” to mark the group pick.',
        'cull.similarNone': 'No similar groups found.',
        'cull.startGroup': 'Group similar',
        'cull.startingGroup': 'Grouping…',
        'cull.startGroupHint': 'Groups similar shots without calling the model.',
        'cull.profileLabel': 'Profile',
        'cull.analyzePending': "Screen & evaluate",
        'cull.groupAndEvaluate': 'Group similar & evaluate',
        'cull.evaluateMenu': 'More evaluation actions',
        'cull.analyzeAll': 'Re-score all',
        'cull.export': 'Export',
        'cull.aiNotReadyTitle': "No model configured",
        'cull.aiNotReadyBody': "Connect a local or cloud model on the Model page. You can still mark keeps and export without one.",
        'cull.aiNotReadyCta': "Model settings",
        'cull.noFiltered': 'Nothing matches this filter.',
        'cull.clearFilter': 'Clear filter',
        'cull.noImages': 'There are no still photos in this shoot. Videos can still be marked by hand and exported.',
        'cull.analyzedLabel': 'Scored',
        'cull.pendingLabel': 'pending',
        'cull.videosNote': "Videos are not scored",
        'cull.manualTag': 'Manual',
        'cull.failedTag': 'Failed',
        'cull.openDetail': 'Open photo details',
        'cull.rootHint': 'Library root',
        'cull.showing': 'Showing',
        'cull.filtered': 'Filtered',
        'cull.loadMore': 'Load more',
        'cull.of': 'of',
        'cull.pick': 'Pick',
        'cull.maybe': 'Maybe',
        'cull.reject': 'Reject',
        'cull.unrated': 'Unrated',
        'cull.noAnalysisHint': "No scores yet. Click “Screen & evaluate” to start.",
        'cull.reviewHint': "Click a photo for details and manual calls",
        'cull.confirmReanalyzeTitle': 'Re-score every photo?',
        'cull.confirmReanalyzeBody': "This calls the model again and replaces existing scores, verdicts and groups. Manual calls stay.",
        'cull.confirmReanalyzeAction': 'Re-score all',
        'cull.starting': 'Starting…',
        'cull.ungroupedLabel': 'Uncategorized',
        'cull.defaultProfile': 'Default profile',
        'cull.aiFailedCount': 'failed',
        'cull.cardUnrated': 'Not scored',
        'cull.cardFailed': 'Scoring failed',
        'cull.noPendingTitle': "No unrated stills (videos are not scored)",
        'cull.viewUnrated': 'View unrated',
        'dim.focus': 'Focus',
        'dim.composition': 'Comp.',
        'dim.exposure': 'Exp.',
        'dim.color': 'Color',
        'dim.light': 'Light',
        'dim.subject': 'Subj.',
        'dim.technical': 'Tech',
        'dim.emotion': 'Emo.',
        'dim.originality': 'Orig.',
        'rubric.title': "Rubric",
        'rubric.lead': "Nine dimensions score 1–10. Profiles set the weights; the plugin computes the overall and applies the gates, never trusting a model’s own total.",
        'rubric.source': 'Reference: David Travis ARPS’s Skill / Craft / Artistry appraisal framework published by the Royal Photographic Society, plus the gate-style checks for closed eyes, missed focus and exposure used by Lightroom Classic Assisted Culling and Aftershoot.',
        'rubric.sourceLink': 'Read the RPS article',
        'rubric.profileTitle': 'Choose a profile',
        'rubric.profileHint': "Profiles change only the nine weights, not the gates or scale. Set the default for new shoots on the Model page.",
        'rubric.verdictTitle': "Verdicts",
        'rubric.thresholdTitle': 'How the verdict is decided',
        'rubric.thresholdOverall': 'Overall = weighted mean of the nine scores (computed by the plugin).',
        'rubric.thresholdPick': 'No gate triggered → Pick.',
        'rubric.thresholdMaybe': 'No gate triggered → Maybe.',
        'rubric.thresholdReject': 'or any gate triggered → Reject.',
        'rubric.gateTitle': 'Veto gates',
        'rubric.gateLine': 'Focus below 4; exposure below 4; clearly closed eyes; clearly missed focus.',
        'rubric.gateIntent': 'Judging separates technical faults from intent. Ambiguous intent counts as a fault; intentional motion blur, gritty noise or extreme tonality is not penalised as a defect.',
        'rubric.layerWeight': 'Weight',
        'rubric.gateTag': 'Gate < 4',
        'rubric.categoryTitle': 'Grouping dimensions',
        'rubric.categoryHint': "The model labels each photo during scoring; keys always come from fixed enums.",
        'rubric.note': "Scores are a first-pass aid; the final call is always yours.",
        'ai.title': "Model settings",
        'ai.lead': "Local, cloud and custom analyzer configurations are saved separately and can be switched from the Cull view.",
        'ai.providerTitle': "Model source",
        'ai.providerOpenai': "Cloud API",
        'ai.providerOpenaiDesc': "For OpenAI, Alibaba Cloud Bailian compatible mode, SiliconFlow, OpenRouter and other remote services.",
        'ai.providerLocal': "Local model",
        'ai.providerLocalDesc': "Run Qwen3-VL and other models on local Ollama. Previews stay on this machine, with no per-call fees.",
        'ai.providerLocalShort': "Local model",
        'ai.providerOpenaiShort': "Cloud API",
        'ai.providerCustomShort': "Custom analyzer",
        'ai.providerCustom': 'Custom HTTP analyzer',
        'ai.providerCustomDesc': "Your own service receives previews and the rubric, and returns the same result structure.",
        'ai.localTitle': 'Local model connection',
        'ai.localIntro': 'Run a vision model on Ollama or a compatible local server. Previews are processed locally; use one image per request and set the context window to 8k–16k.',
        'ai.localHint': "Start Ollama and pull a model first; the name must match ollama list.",
        'ai.localUrlHint': 'Ollama defaults to http://127.0.0.1:11434/v1; LM Studio usually uses http://127.0.0.1:1234/v1.',
        'ai.localModelPlaceholder': 'e.g. qwen3-vl:8b-instruct-q4_K_M',
        'ai.notConfiguredSuffix': ' (not configured)',
        'ai.providerUnsaved': "Model source changed; save to apply.",
        'cull.aiSource': "Model",
        'ai.baseUrl': 'Base URL',
        'ai.baseUrlPlaceholder': 'https://api.openai.com/v1',
        'ai.baseUrlHint': 'Enter the root up to /v1; the request path is set separately below.',
        'ai.path': 'Request path',
        'ai.model': 'Model',
        'ai.modelPlaceholder': 'e.g. gpt-4.1-mini, qwen-vl-max, qwen2.5vl:7b',
        'ai.apiKey': 'API key',
        'ai.apiKeyStored': 'Saved, ends in',
        'ai.apiKeyKeep': 'Leave blank to keep',
        'ai.apiKeyPlaceholder': 'sk-…',
        'ai.clearKey': 'Clear saved key',
        'ai.advanced': 'Model options',
        'ai.detail': 'Image detail',
        'ai.detailLow': 'low · fewest tokens',
        'ai.detailHigh': 'high · better for expression & focus',
        'ai.detailAuto': 'auto · let the model decide',
        'ai.detailHint': 'Usually low; switch to high when closed eyes, expression and focus matter most, at a higher cost.',
        'ai.outputLanguage': "Notes language",
        'ai.outputLanguageZh': 'Simplified Chinese',
        'ai.outputLanguageEn': 'English',
        'ai.outputLanguageHint': "Only affects model-written notes; the UI follows DeepSeek Harness.",
        'ai.batchSize': 'Images per request',
        'ai.batchSizeHint': '1–4. Start with 1 or 2 to make failures easy to isolate.',
        'ai.maxTokens': 'Max output tokens',
        'ai.timeout': 'Timeout (seconds)',
        'ai.customTitle': 'Analyzer connection',
        'ai.endpoint': 'Analyzer endpoint',
        'ai.endpointPlaceholder': 'https://your-service.example/analyze',
        'ai.token': 'Access token',
        'ai.tokenStored': 'Saved, ends in',
        'ai.tokenKeep': 'Leave blank to keep',
        'ai.clearToken': 'Clear saved token',
        'ai.authHeader': 'Auth header',
        'ai.authScheme': 'Auth scheme',
        'ai.customBatchSize': 'Images per batch',
        'ai.customBatchHint': '1–8, depending on how many your service can handle in one request.',
        'ai.protocolTitle': 'Reserved protocol: xuantumiao-analyzer-v1',
        'ai.protocolDesc': 'The plugin POSTs JSON to your endpoint. With request=analyze, score each photo and return results; with request=ping, just return {"ok":true}.',
        'ai.protocolShow': 'Show request and response examples',
        'ai.protocolNote': 'Full contract: docs/AI-INTERFACE.md in the plugin.',
        'ai.defaultProfile': 'Default profile for new shoots',
        'ai.defaultProfileHint': 'You can still switch profiles in Cull for each run.',
        'ai.save': 'Save',
        'ai.saving': 'Saving…',
        'ai.saved': 'Settings saved.',
        'ai.tested': 'Connection test passed.',
        'ai.privacyTitle': 'Data & privacy',
        'ai.privacyBody': "Secrets stay in the local plugin data file (mode 600). Only when you click “Screen & evaluate” does the plugin send JPEG previews of at most 1280px to your configured model service. Originals and source folders are never uploaded.",
        'ai.privacyNote': 'Cloud models receive those previews from the provider. Check the provider’s privacy policy first.',
        'ai.statusReady': "Ready",
        'ai.statusNotReady': "Not ready",
        'ai.formHint': 'Testing will save the current settings first.',
        'ai.providerLabel': "Current model",
        'ai.insecureHttp': 'This URL uses unencrypted http. An access token or previews could cross the network in clear text; prefer https or use it only on a trusted local or LAN endpoint.',
        'ingest.title': "Import",
        'ingest.lead': "Create a shoot from a camera, SD card or folder. You can copy the originals to a working folder first.",
        'ingest.source': 'Source folder',
        'ingest.sourcePlaceholder': '/Volumes/…/DCIM or ~/Pictures/2026-kyoto',
        'ingest.sourceHint': 'Recursively scans photos and videos: RAW, HEIC, JPEG, MOV, MP4 and more.',
        'ingest.working': 'Working folder',
        'ingest.workingPlaceholder': '/Users/you/Pictures/2026-kyoto',
        'ingest.workingHint': 'Recommended. Originals are copied here keeping their relative paths. Leave blank to read the source folder in place without copying.',
        'ingest.titleLabel': 'Shoot name',
        'ingest.titlePlaceholder': 'e.g. Kyoto autumn 2026',
        'ingest.titleHint': 'Leave blank to use “folder name · date”.',
        'ingest.note': 'Originals are only read and copied. They are never moved, renamed or deleted.',
        'ingest.start': 'Scan & import',
        'ingest.starting': 'Starting…',
        'ingest.busyTitle': 'Preparing your shoot',
        'ingest.resultTitle': 'Originals are ready',
        'ingest.resultLine': "The shoot is ready. Open Cull to start the first pass.",
        'ingest.resultCopied': 'Copied',
        'ingest.resultSkipped': 'Already present',
        'ingest.resultFailed': 'Failed',
        'ingest.resultPhotos': 'photos',
        'ingest.resultVideos': 'videos',
        'ingest.where': 'Library location',
        'ingest.enter': 'Open culling',
        'ingest.cancelTask': 'Cancel import',
        'ingest.errorTitle': "Import didn't finish",
        'ingest.back': 'Back to form',
        'ingest.needSource': 'Choose a source folder first.',
        'ingest.pickerUnavailable': 'No folder picker in this environment. Enter the folder path directly.',
        'ingest.scanSkipped': 'Hidden files and unsupported formats were ignored',
        'ingest.inPlace': 'No files copied; reading the source folder in place',
        'ingest.libraryLabel': 'Working folder',
        'export.title': 'Export originals',
        'export.lead': 'Copy selected originals into a destination folder grouped for Lightroom, Capture One or another editor.',
        'export.range': 'What to export',
        'export.range.pick': 'Picks',
        'export.range.maybe': 'Maybes',
        'export.range.all': 'All files',
        'export.range.visible': 'Current filter',
        'export.rangeHintPick': "Scored picks plus files you marked keep by hand.",
        'export.rangeHintMaybe': "Scored maybes plus files you marked maybe by hand.",
        'export.rangeHintAll': 'Export every photo and video in this shoot.',
        'export.rangeHintVisible': 'Uses the current verdict filter in Cull (videos included).',
        'export.groupBy': 'Group folders by',
        'export.groupNone': 'All in one folder',
        'export.destination': 'Destination folder',
        'export.destinationHint': 'Must differ from the library root; created automatically if missing.',
        'export.note': 'Copy only: originals are never moved or deleted. Existing same-size files are skipped; different files get a numbered name.',
        'export.submit': 'Start export',
        'export.starting': 'Starting…',
        'export.busyTitle': 'Copying originals',
        'export.resultTitle': 'Export complete',
        'export.copied': 'Copied',
        'export.skipped': 'Already present',
        'export.failed': 'Failed',
        'export.groupsTitle': 'Groups',
        'export.manifest': 'xuantumiao-export.json in the destination records these scores, verdicts and groups.',
        'export.needDest': 'Enter a destination folder.',
        'export.none': 'Nothing to export in this range. Try another scope.',
        'export.folderRoot': 'Root',
        'export.pickerUnavailable': 'No folder picker in this environment. Enter the folder path directly.',
        'export.tooMany': 'Too many selected files; narrow the range.',
        'detail.overall': 'Overall',
        'detail.tagline': 'Photo details',
        'detail.profile': 'Profile',
        'detail.aiVerdict': "Model verdict",
        'detail.manualVerdict': 'Manual call',
        'detail.markPick': 'Keep',
        'detail.markMaybe': 'Maybe',
        'detail.markReject': 'Reject',
        'detail.clearManual': 'Clear manual call',
        'detail.aiSummary': "Notes",
        'detail.strengths': 'Strengths',
        'detail.improvements': 'To improve',
        'detail.categories': 'Categories',
        'detail.flags': 'Flags',
        'detail.gates': 'Vetoes',
        'detail.scores': 'Dimension scores',
        'detail.unrated': "Not scored yet.",
        'detail.videoNote': "Videos are not scored. Mark them by hand before exporting.",
        'detail.failed': 'Scoring failed',
        'detail.previewFailed': 'Preview is unavailable',
        'detail.file': 'File',
        'detail.manualSaved': 'Manual call updated',
        'detail.weight': 'Weight',
        'detail.tags': 'Tags',
        'detail.prev': 'Previous',
        'detail.next': 'Next',
        'detail.noCategories': 'No categories yet.',
        'detail.scored': 'Scored',
        'flag.eyesClosed': 'Closed eyes',
        'flag.missedFocus': 'Missed focus',
        'flag.motionBlur': 'Motion blur',
        'flag.overexposed': 'Overexposed',
        'flag.underexposed': 'Underexposed',
        'flag.severeNoise': 'Heavy noise',
        'confirm.deleteTitle': 'Delete this shoot?',
        'confirm.deleteBody': 'This removes it from 选图喵 and deletes preview cache only. Originals in your source folders are not touched.',
        'confirm.deleteAction': 'Delete shoot',
        'confirm.cancel': 'Cancel',
        'toast.ingestDone': 'Shoot imported. Ready to cull.',
        'toast.analyzeDone': "Culling finished.",
        'toast.groupDone': 'Similar groups ready.',
        'toast.exportDone': 'Originals exported.',
        'toast.jobFailed': 'Task failed.',
        'toast.loadFailed': 'Failed to load.',
        'toast.cannotStart': 'Cannot start a new task yet.',
        'toast.manualSaved': 'Manual call updated.',
        'toast.sessionDeleted': 'Shoot deleted. Originals were not touched.',
        'toast.providerSwitched': "Model switched: ",
        'job.phase.queued': 'Queued',
        'job.phase.scan': 'Scanning',
        'job.phase.copy': 'Copying',
        'job.phase.analyze': "Scoring",
        'job.phase.group': 'Grouping',
        'job.phase.export': 'Exporting',
        'job.phase.done': 'Finished',
        'job.failed': 'Task failed',
        'job.canceled': 'Canceled',
        'job.canceling': 'Canceling…',
        'job.processed': 'Processed',
        'preview.photo': 'Photo',
        'preview.video': 'Video',
        'preview.unavailable': 'Preview unavailable',
        'preview.loading': 'Generating preview…',
        'cull.imageCount': 'photos',
        'cull.videoCount': 'videos',
        'ingest.copyingNote': 'Copying originals. Keep the card or disk connected.',
        'ingest.noWorkingTitle': 'No working folder set',
        'ingest.noWorkingBody': 'Originals will not be copied; the source folder is read in place. For a safer workflow, set a working folder and export from the card first.',
        'ai.testFailed': 'Connection test failed.',
        'ai.needSaveFirst': 'Save before testing.',
        'ai.proxy': 'A key is optional for local services without authentication.',
      },
    }

    let ctxRef = null
    let tr = (key) => key
    let currentLang = 'zh'
    const API = 'xuantumiao/api'
    const PROFILE_KEYS = ['general', 'portrait', 'landscape', 'event', 'street']
    const VERDICT_ORDER = ['pick', 'maybe', 'reject', 'unrated']
    const SORT_KEYS = ['overall', 'name', 'focus', 'composition', 'light', 'exposure', 'color']

    function activeLocale() {
      try {
        const active = ctxRef?.locale?.getLocale?.().active
        return active || 'zh'
      } catch {
        return 'zh'
      }
    }

    function isRemotePlainHttp(value) {
      try {
        const url = new URL(String(value).trim())
        if (url.protocol !== 'http:') return false
        return !['localhost', '127.0.0.1', '::1', '[::1]'].includes(url.hostname)
      } catch {
        return false
      }
    }
    function langNow() {
      return activeLocale().toLowerCase().startsWith('zh') ? 'zh' : 'en'
    }
    function L(label) {
      if (label == null) return ''
      if (typeof label === 'string') return label
      return langNow() === 'zh' ? (label.zh ?? label.en ?? '') : (label.en ?? label.zh ?? '')
    }
    function verdictLabel(verdict) {
      return L(RUBRIC_CACHE?.verdicts?.[verdict] ?? verdict)
    }
    function profileLabelOf(key) {
      const profile = RUBRIC_CACHE?.profiles?.find(item => item.key === key)
      return profile ? L(profile.label) : key
    }
    function providerLabel(provider) {
      return tr(provider === 'custom' ? 'ai.providerCustom' : provider === 'local' ? 'ai.providerLocal' : 'ai.providerOpenai')
    }
    function providerShortLabel(provider) {
      return tr(provider === 'custom' ? 'ai.providerCustomShort' : provider === 'local' ? 'ai.providerLocalShort' : 'ai.providerOpenaiShort')
    }
    function providerEndpointReady(settings, provider) {
      if (provider === 'custom') return Boolean(settings?.custom?.endpoint?.trim())
      const section = provider === 'local' ? settings?.local : settings?.openai
      return Boolean(section?.baseUrl?.trim() && section?.model?.trim())
    }
    function providerEndpointLabel(settings, provider) {
      if (provider === 'custom') return settings?.custom?.endpoint || ''
      const section = provider === 'local' ? settings?.local : settings?.openai
      return section?.model || ''
    }
    let RUBRIC_CACHE = null

    async function api(path, options = {}) {
      const init = { method: options.method ?? 'GET', credentials: 'same-origin', headers: {} }
      if (options.body !== undefined) {
        init.headers['content-type'] = 'application/json'
        init.body = JSON.stringify(options.body)
      }
      if (options.signal) init.signal = options.signal
      let response
      try {
        response = await fetch(`${API}${path}`, init)
      } catch (error) {
        throw new Error(error?.message || 'Network error')
      }
      const text = await response.text()
      let data = null
      if (text) {
        try { data = JSON.parse(text) } catch { data = null }
      }
      if (!response.ok) {
        const error = new Error(data?.error || `HTTP ${response.status}`)
        error.status = response.status
        throw error
      }
      return data
    }

    function previewUrl(sessionId, photoId, retry = 0) {
      const suffix = retry ? `?retry=${retry}` : ''
      return `${API}/sessions/${encodeURIComponent(sessionId)}/photos/${encodeURIComponent(photoId)}/preview${suffix}`
    }

    function sourceUrl(sessionId, photoId, retry = 0) {
      const suffix = retry ? `?retry=${retry}` : ''
      return `${API}/sessions/${encodeURIComponent(sessionId)}/photos/${encodeURIComponent(photoId)}/source${suffix}`
    }

    function fmtScore(value) {
      return Number.isFinite(Number(value)) ? Number(value).toFixed(1) : '—'
    }

    function joinPath(root, name) {
      if (!root) return name
      const sep = root.includes('\\') && !root.includes('/') ? '\\' : '/'
      return `${root.replace(/[\\/]+$/, '')}${sep}${name}`
    }

    function autoExportDir(session) {
      const now = new Date()
      const p = (n) => String(n).padStart(2, '0')
      const stamp = `${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}-${p(now.getHours())}${p(now.getMinutes())}${p(now.getSeconds())}`
      return joinPath(session.libraryRoot || session.sourceRoot, `xuantumiao-export-${stamp}`)
    }

    function categoryText(dim, key) {
      const group = RUBRIC_CACHE?.categories?.[dim]
      const found = group?.values?.find(item => item.key === key)
      return found ? L(found.label) : key
    }
    function groupLabel(groupBy) {
      if (groupBy === 'verdict') return tr('cull.groupVerdict')
      if (groupBy === 'similar') return tr('cull.groupSimilar')
      return L(RUBRIC_CACHE?.categories?.[groupBy]?.label ?? groupBy)
    }
    function phaseLabel(phase) {
      const key = `job.phase.${phase}`
      const text = tr(key)
      return text === key ? tr('topbar.jobRunning') : text
    }
    function flagLabel(key) {
      return tr(`flag.${key}`)
    }
    const SCORE_KEYS = ['focus', 'exposure', 'color', 'technical', 'composition', 'light', 'subject', 'emotion', 'originality']

    function normalizeProfile(profile) {
      return PROFILE_KEYS.includes(profile) ? profile : 'general'
    }
    function sortPhotos(photos, key) {
      const copy = photos.slice()
      const score = (photo, name) => photo.analysis?.scores?.[name]
      copy.sort((a, b) => {
        if (key === 'name') return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
        if (key === 'overall') {
          const aHas = a.analysis?.overall !== undefined
          const bHas = b.analysis?.overall !== undefined
          if (aHas !== bHas) return aHas ? -1 : 1
          return (b.analysis?.overall ?? 0) - (a.analysis?.overall ?? 0) || a.name.localeCompare(b.name, undefined, { numeric: true })
        }
        const av = score(a, key)
        const bv = score(b, key)
        if ((av === undefined) !== (bv === undefined)) return av === undefined ? 1 : -1
        return (bv ?? 0) - (av ?? 0) || a.name.localeCompare(b.name, undefined, { numeric: true })
      })
      return copy
    }

    function Icon({ name, size = 18, strokeWidth = 1.7 }) {
      const common = {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
      }
      switch (name) {
        case 'sliders':
          return h('svg', common,
            h('path', { d: 'M4 7h10M18 7h2M4 17h2M10 17h10M4 12h4M12 12h8' }),
            h('circle', { cx: 16, cy: 7, r: 2 }), h('circle', { cx: 8, cy: 17, r: 2 }), h('circle', { cx: 10, cy: 12, r: 2 }))
        case 'folder':
          return h('svg', common, h('path', { d: 'M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10z' }))
        case 'export':
          return h('svg', common, h('path', { d: 'M12 4v10m0 0l-4-4m4 4l4-4' }), h('path', { d: 'M5 17v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2' }))
        case 'plus':
          return h('svg', common, h('path', { d: 'M12 5v14M5 12h14' }))
        case 'x':
          return h('svg', common, h('path', { d: 'M6 6l12 12M18 6L6 18' }))
        case 'check':
          return h('svg', common, h('path', { d: 'M5 12.5l4.2 4.2L19 7' }))
        case 'alert':
          return h('svg', common, h('path', { d: 'M12 4.5l9 15.5H3L12 4.5z' }), h('path', { d: 'M12 10v4.5M12 17.2v.2' }))
        case 'refresh':
          return h('svg', common, h('path', { d: 'M20 7.5v5h-5M4 16.5v-5h5' }), h('path', { d: 'M6.2 8.4A7 7 0 0 1 19 11M17.8 15.6A7 7 0 0 1 5 13' }))
        case 'trash':
          return h('svg', common, h('path', { d: 'M4 7h16M9 7V5h6v2M6.5 7l.8 12h9.4l.8-12M10 11v5M14 11v5' }))
        case 'left':
          return h('svg', common, h('path', { d: 'M14.5 5.5L8 12l6.5 6.5' }))
        case 'right':
          return h('svg', common, h('path', { d: 'M9.5 5.5L16 12l-6.5 6.5' }))
        case 'down':
          return h('svg', common, h('path', { d: 'M6 9.5l6 6 6-6' }))
        case 'image':
          return h('svg', common, h('rect', { x: 3.5, y: 5, width: 17, height: 14, rx: 2 }), h('circle', { cx: 8.5, cy: 10, r: 1.4 }), h('path', { d: 'M4 17l5-4.5 3.5 3 2.5-2 5 4' }))
        case 'video':
          return h('svg', common, h('rect', { x: 3.5, y: 6, width: 12.5, height: 12, rx: 2 }), h('path', { d: 'M16 10.3l4.5-2.6v8.6L16 13.7' }))
        case 'chip':
          return h('svg', common, h('rect', { x: 7, y: 7, width: 10, height: 10, rx: 2 }), h('path', { d: 'M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3' }))
        case 'shield':
          return h('svg', common, h('path', { d: 'M12 3.5l7 2.6v5.4c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6.1l7-2.6z' }), h('path', { d: 'M9 12l2.1 2.1L15.2 10' }))
        case 'info':
          return h('svg', common, h('circle', { cx: 12, cy: 12, r: 8.5 }), h('path', { d: 'M12 10.8v5M12 7.8v.2' }))
        case 'external':
          return h('svg', common, h('path', { d: 'M13 5h6v6M19 5l-8 8M10 7H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-4' }))
        case 'filter':
          return h('svg', common, h('path', { d: 'M4 6h16l-6 7v5l-4 2v-7L4 6z' }))
        case 'play':
          return h('svg', common, h('path', { d: 'M8 5.5l10 6.5-10 6.5v-13z' }))
        case 'star':
          return h('svg', common, h('path', { d: 'M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3.8z' }))
        case 'eye':
          return h('svg', common, h('path', { d: 'M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12z' }), h('circle', { cx: 12, cy: 12, r: 2.5 }))
        case 'layers':
          return h('svg', common, h('path', { d: 'M12 4l8 4.2-8 4.2-8-4.2L12 4z' }), h('path', { d: 'M4 12.2l8 4.2 8-4.2M4 16.2l8 4.2 8-4.2' }))
        default:
          return h('svg', common, h('circle', { cx: 12, cy: 12, r: 8 }))
      }
    }

    function handleRadioKeys(event) {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']
      if (!keys.includes(event.key)) return
      const items = [...event.currentTarget.querySelectorAll('[role="radio"]:not(:disabled)')]
      if (!items.length) return
      const currentEl = event.target?.closest?.('[role="radio"]')
      const current = items.indexOf(currentEl)
      let next
      if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = items.length - 1
      else {
        const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
        if (current < 0) next = forward ? 0 : items.length - 1
        else next = (current + (forward ? 1 : -1) + items.length) % items.length
      }
      if (next === current || next < 0) return
      event.preventDefault()
      items[next].focus()
      items[next].click()
    }

    function ApertureGlyph({ size = 28 }) {
      const blades = [0, 60, 120, 180, 240, 300]
      return h('svg', {
        width: size, height: size, viewBox: '0 0 36 36', fill: 'none', 'aria-hidden': 'true', focusable: 'false',
        className: 'xtm-aperture',
      },
      h('circle', { cx: 18, cy: 18, r: 12.6, stroke: 'currentColor', strokeWidth: 2 }),
      h('circle', { cx: 18, cy: 18, r: 4.3, stroke: 'currentColor', strokeWidth: 1.8 }),
      blades.map(angle => h('path', {
        key: angle, d: 'M18 5.4L23.4 9', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round',
        transform: `rotate(${angle} 18 18)`,
      })),
      h('circle', { cx: 18, cy: 18, r: 1.4, fill: 'var(--dsw-alias-state-warn-primary)' }))
    }

    function XuantumiaoIcon({ size = 24, active = false }) {
      return h('span', { className: `xtm-panel-icon ${active ? 'is-active' : ''}`, style: { display: 'inline-flex' } },
        h(ApertureGlyph, { size }))
    }

    function Spinner({ size = 14 }) {
      return h('span', { className: 'xtm-spinner', style: { width: size, height: size }, role: 'status', 'aria-hidden': 'true' })
    }

    function VerdictBadge({ verdict, manual = false, compact = false }) {
      const safe = verdict || 'unrated'
      return h('span', { className: `xtm-verdict is-${safe} ${compact ? 'is-compact' : ''}` },
        h('i', { 'aria-hidden': 'true' }),
        h('span', null, verdictLabel(safe)),
        manual ? h('em', null, tr('cull.manualTag')) : null)
    }

    function Thumb({ sessionId, photo, alt, contain = false, loading = 'lazy', allowRetry = false, className = '', controls = false }) {
      const [state, setState] = useState('loading')
      const [attempt, setAttempt] = useState(0)
      useEffect(() => {
        setState('loading')
        setAttempt(0)
      }, [sessionId, photo.id, photo.kind])
      const kind = photo.kind === 'video' ? 'video' : 'image'
      const failed = state === 'error'
      const fallback = h('span', { className: 'xtm-thumb-fallback' },
        h(Icon, { name: kind === 'video' ? 'video' : 'image', size: 26 }),
        h('span', null, failed ? tr('preview.unavailable') : tr(kind === 'video' ? 'preview.video' : 'preview.photo')),
        allowRetry && failed ? h('button', {
          type: 'button', className: 'xtm-thumb-retry',
          onClick: (event) => { event.stopPropagation(); setState('loading'); setAttempt(value => value + 1) },
        }, h(Icon, { name: 'refresh', size: 12 }), tr('action.retry')) : null)
      const videoSrc = kind === 'video' ? `${sourceUrl(sessionId, photo.id, attempt)}${controls ? '' : '#t=0.1'}` : null
      return h('span', { className: `xtm-thumb ${kind === 'video' ? 'is-video' : ''} ${contain ? 'is-contain' : ''} ${controls ? 'is-controls' : ''} ${failed ? 'is-failed' : ''} ${className}` },
        !failed && kind === 'video' ? h('video', {
          src: videoSrc, controls, muted: !controls, playsInline: true, preload: controls ? 'metadata' : 'metadata',
          draggable: false, tabIndex: controls ? 0 : -1,
          onLoadedMetadata: () => setState('ready'), onLoadedData: () => setState('ready'), onCanPlay: () => setState('ready'), onError: () => setState('error'),
        }) : null,
        !failed && kind === 'image' ? h('img', {
          src: previewUrl(sessionId, photo.id, attempt), alt: alt ?? photo.name, loading, draggable: false,
          onLoad: () => setState('ready'), onError: () => setState('error'),
        }) : null,
        !failed && state === 'loading' ? h('span', { className: 'xtm-thumb-loading' }, h(Spinner, { size: 18 })) : null,
        failed ? fallback : null)
    }

    function ProgressBar({ value, max, ariaLabel }) {
      const total = Number(max) || 0
      const done = total > 0 ? Math.min(total, Math.max(0, Number(value) || 0)) : 0
      const pct = total > 0 ? Math.round((done / total) * 100) : 0
      return h('div', {
        className: `xtm-progress ${total > 0 ? '' : 'is-indeterminate'}`,
        role: 'progressbar', 'aria-label': ariaLabel || tr('topbar.jobRunning'),
        'aria-valuemin': 0, 'aria-valuemax': total || undefined, 'aria-valuenow': total ? done : undefined,
      }, h('i', { style: { width: total > 0 ? `${pct}%` : '34%' } }))
    }

    function JobProgress({ job, onCancel, cancelLabel, busy = false }) {
      if (!job) return null
      const running = job.status === 'running'
      const done = job.status === 'done'
      const failed = job.status === 'failed'
      const canceled = job.status === 'canceled'
      return h('div', { className: `xtm-job ${failed ? 'is-error' : ''} ${done ? 'is-done' : ''} ${canceled ? 'is-canceled' : ''}` },
        h('div', { className: 'xtm-job-head' },
          h('span', { className: 'xtm-job-icon' },
            running ? h(Spinner, { size: 16 }) : h(Icon, { name: done ? 'check' : failed ? 'alert' : 'x', size: 17 })),
          h('div', { className: 'xtm-job-copy' },
            h('strong', null, running ? phaseLabel(job.phase) : done ? tr('job.phase.done') : failed ? tr('job.failed') : tr('job.canceled')),
            job.total > 0 ? h('span', null,
              tr('job.processed'), ' ', job.processed ?? 0, ' ', tr('cull.of'), ' ', job.total,
              job.skipped ? ` · ${tr('export.skipped')} ${job.skipped}` : '',
              job.failed ? ` · ${tr('export.failed')} ${job.failed}` : '') : null),
          running && onCancel ? h('button', {
            type: 'button', className: 'xtm-btn xtm-btn-ghost xtm-btn-small', disabled: busy || job.cancelRequested,
            onClick: onCancel,
          }, job.cancelRequested ? tr('job.canceling') : (cancelLabel || tr('action.cancelTask'))) : null),
        h(ProgressBar, { value: job.processed, max: job.total, ariaLabel: phaseLabel(job.phase) }),
        job.error ? h('p', { className: 'xtm-job-error' }, job.error) : null)
    }

    function Toast({ notice, onClose }) {
      if (!notice) return null
      return h('div', { className: `xtm-toast ${notice.type === 'error' ? 'is-error' : notice.type === 'success' ? 'is-success' : ''}`, role: 'status', 'aria-live': 'polite' },
        h(Icon, { name: notice.type === 'error' ? 'alert' : notice.type === 'success' ? 'check' : 'info', size: 15 }),
        h('span', null, notice.text),
        h('button', { type: 'button', onClick: onClose, 'aria-label': tr('action.close') }, h(Icon, { name: 'x', size: 13 })))
    }

    function Modal({ title, subtitle, onClose, busy = false, size = 'md', children, footer, onKeyDown, closeAutofocus = true }) {
      const dialogRef = useRef(null)
      const previousFocus = useRef(null)
      const live = useRef({})
      live.current = { onClose, onKeyDown, busy, closeAutofocus }
      useEffect(() => {
        previousFocus.current = document.activeElement
        const root = dialogRef.current
        if (!root) return undefined
        const focusables = () => [...root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
          .filter(element => !element.disabled && element.getAttribute('aria-hidden') !== 'true' && element.offsetParent !== null)
        const explicit = root.querySelector('[data-autofocus]:not(.xtm-modal-close)')
        const closeButton = root.querySelector('.xtm-modal-close')
        const closeFocusable = live.current.closeAutofocus && closeButton && !closeButton.disabled ? closeButton : null
        const initial = explicit || closeFocusable || focusables()[0] || root
        initial.focus?.()
        const onDocumentKey = (event) => {
          const current = live.current
          if (event.key === 'Escape') {
            if (!current.busy) {
              event.preventDefault()
              event.stopPropagation()
              current.onClose?.()
            }
            return
          }
          if (event.key === 'Tab') {
            const items = focusables()
            if (!items.length) {
              event.preventDefault()
              root.focus?.()
              return
            }
            const first = items[0]
            const last = items[items.length - 1]
            if (event.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
              event.preventDefault()
              last.focus()
            } else if (!event.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
              event.preventDefault()
              first.focus()
            }
            return
          }
          current.onKeyDown?.(event)
        }
        document.addEventListener('keydown', onDocumentKey, true)
        return () => {
          document.removeEventListener('keydown', onDocumentKey, true)
          const target = previousFocus.current
          if (target && typeof target.focus === 'function' && document.contains(target)) target.focus()
        }
      }, [])
      return h('div', {
        className: 'xtm-modal-layer', role: 'presentation',
        onMouseDown: (event) => { if (event.target === event.currentTarget && !busy) onClose?.() },
      },
      h('div', {
        ref: dialogRef, className: `xtm-modal xtm-modal-${size}`, role: 'dialog', 'aria-modal': 'true',
        'aria-label': title, tabIndex: -1,
      },
      h('header', { className: 'xtm-modal-head' },
        h('div', { className: 'xtm-modal-title' }, h('h2', null, title), subtitle ? h('p', null, subtitle) : null),
        h('button', {
          type: 'button', className: 'xtm-iconbtn xtm-modal-close', onClick: onClose, disabled: busy,
          'aria-label': tr('action.close'),
        }, h(Icon, { name: 'x', size: 18 }))),
      h('div', { className: 'xtm-modal-body' }, children),
      footer ? h('footer', { className: 'xtm-modal-foot' }, footer) : null))
    }

    function Welcome({ busy, onImport, onOpenAi }) {
      const steps = [
        ['1', 'welcome.step1.title', 'welcome.step1.desc'],
        ['2', 'welcome.step2.title', 'welcome.step2.desc'],
        ['3', 'welcome.step3.title', 'welcome.step3.desc'],
      ]
      return h('div', { className: 'xtm-page xtm-home' },
        h('header', { className: 'xtm-home-head' },
          h('div', { className: 'xtm-home-copy' },
            h('h1', null, tr('welcome.title')),
            h('p', { className: 'xtm-lead' }, tr('welcome.lead'))),
          h('div', { className: 'xtm-home-actions' },
            h('button', {
              type: 'button', className: 'xtm-btn xtm-btn-light xtm-btn-large', onClick: onImport, disabled: busy,
              title: busy ? tr('topbar.newBlocked') : undefined,
            }, h(Icon, { name: 'plus', size: 15 }), tr('welcome.ctaImport')),
            h('button', { type: 'button', className: 'xtm-btn xtm-btn-large', onClick: onOpenAi },
              h(Icon, { name: 'sliders', size: 14 }), tr('welcome.ctaAi')))),
        h('section', { className: 'xtm-onboarding' },
          h('h2', null, tr('welcome.emptyTitle')),
          h('p', null, tr('welcome.emptyLead')),
          h('ol', { className: 'xtm-flow', 'aria-label': tr('welcome.stepsLabel') },
            steps.map(([number, title, desc]) => h('li', { key: number, className: 'xtm-flow-step' },
              h('span', { className: 'xtm-flow-number' }, number),
              h('div', null,
                h('h3', null, tr(title)),
                h('p', null, tr(desc))))))))
    }

    function RubricView({ rubric, profile, onProfileChange, disabled = false }) {
      if (!rubric) return null
      const active = rubric.profiles.find(item => item.key === profile) || rubric.profiles.find(item => item.key === 'general') || rubric.profiles[0]
      const weights = active?.weights ?? {}
      const layers = rubric.layers ?? []
      const dims = rubric.dimensions ?? []
      return h('div', { className: 'xtm-page xtm-rubric' },
        h('section', { className: 'xtm-view-head' },
          h('div', null,
            h('h1', null, tr('rubric.title')),
            h('p', { className: 'xtm-lead' }, tr('rubric.lead'))),
          h('a', {
            className: 'xtm-btn xtm-btn-ghost xtm-source-link', href: 'https://rps.org/news/groups/landscape/news/newsletter-articles/2024-articles/july-2024/a-series-of-checkpoints-to-appraise-photographs/',
            target: '_blank', rel: 'noreferrer',
          }, h(Icon, { name: 'external', size: 14 }), tr('rubric.sourceLink'))),
        h('section', { className: 'xtm-panel xtm-profile-panel' },
          h('div', { className: 'xtm-panel-head' },
            h('div', null, h('h2', null, tr('rubric.profileTitle')), h('p', null, tr('rubric.profileHint'))),
            h('span', { className: 'xtm-count-badge' }, `${weights ? Object.values(weights).reduce((a, b) => a + b, 0) : 0}%`)),
          h('div', { className: 'xtm-profile-tabs', role: 'radiogroup', 'aria-label': tr('rubric.profileTitle'), onKeyDown: handleRadioKeys },
            rubric.profiles.map(item => h('button', {
              key: item.key, type: 'button', role: 'radio', 'aria-checked': item.key === active?.key,
              className: `xtm-profile-tab ${item.key === active?.key ? 'is-on' : ''}`,
              disabled,
              title: disabled ? tr('topbar.newBlocked') : undefined,
              onClick: () => { if (!disabled) onProfileChange?.(item.key) },
            }, L(item.label))),
            h('span', { className: 'xtm-grow' })),
          h('p', { className: 'xtm-profile-desc' }, L(active?.description))),
        h('div', { className: 'xtm-rubric-grid' },
          h('section', { className: 'xtm-panel xtm-rules-panel' },
            h('h2', null, h(Icon, { name: 'shield', size: 17 }), tr('rubric.thresholdTitle')),
            h('p', null, tr('rubric.thresholdOverall')),
            h('ul', { className: 'xtm-rule-list' },
              h('li', { className: 'is-pick' }, h('b', null, '≥ ', (rubric.thresholds?.pick ?? 7.5)), h('span', null, tr('rubric.thresholdPick'))),
              h('li', { className: 'is-maybe' }, h('b', null, `${(rubric.thresholds?.maybe ?? 5.5)}–${((rubric.thresholds?.pick ?? 7.5) - 0.1).toFixed(1)}`), h('span', null, tr('rubric.thresholdMaybe'))),
              h('li', { className: 'is-reject' }, h('b', null, `< ${(rubric.thresholds?.maybe ?? 5.5)}`), h('span', null, tr('rubric.thresholdReject'))),
            ),
            h('div', { className: 'xtm-gate-box' },
              h('strong', null, h(Icon, { name: 'alert', size: 14 }), tr('rubric.gateTitle')),
              h('p', null, tr('rubric.gateLine')),
              h('div', { className: 'xtm-gate-chips' }, Object.values(rubric.gateLabels ?? {}).map(label => h('span', { key: L(label), className: 'xtm-chip' }, L(label)))),
              h('p', { className: 'xtm-gate-intent' }, tr('rubric.gateIntent')))),
          h('section', { className: 'xtm-panel xtm-verdict-panel' },
            h('h2', null, h(Icon, { name: 'layers', size: 17 }), tr('rubric.verdictTitle')),
            h('div', { className: 'xtm-verdict-legend' },
              VERDICT_ORDER.map((verdict, index) => h('div', { key: verdict, className: `xtm-verdict-row is-${verdict}` },
                h('span', { className: 'xtm-verdict-dot' }),
                h('strong', null, verdictLabel(verdict)),
                h('span', null, index === 0 ? `≥ ${rubric.thresholds?.pick ?? 7.5}` : index === 1 ? `${rubric.thresholds?.maybe ?? 5.5}–${((rubric.thresholds?.pick ?? 7.5) - 0.1).toFixed(1)}` : index === 2 ? `< ${rubric.thresholds?.maybe ?? 5.5}` : tr('cull.unrated'))))),
            )),
        h('section', { className: 'xtm-layers' },
          layers.map((layer, layerIndex) => h('article', { key: layer.key, className: `xtm-layer-card is-layer-${layerIndex + 1}` },
            h('header', { className: 'xtm-layer-head' },
              h('div', null, h('h2', null, L(layer.label)), h('p', null, L(layer.description)))),
            h('div', { className: 'xtm-dim-list' },
              dims.filter(dim => dim.layer === layer.key).map(dim => h('div', { key: dim.key, className: 'xtm-dim' },
                h('div', { className: 'xtm-dim-head' },
                  h('strong', null, L(dim.label)),
                  h('span', { className: 'xtm-dim-weight' }, `${weights[dim.key] ?? 0}%`),
                  dim.gate ? h('span', { className: 'xtm-dim-gate' }, tr('rubric.gateTag')) : null),
                h('p', null, L(dim.lookFor)))))))),
        h('section', { className: 'xtm-panel xtm-category-panel' },
          h('div', { className: 'xtm-panel-head' },
            h('div', null, h('h2', null, tr('rubric.categoryTitle')), h('p', null, tr('rubric.categoryHint')))),
          h('div', { className: 'xtm-category-grid' },
            Object.entries(rubric.categories ?? {}).map(([key, group]) => h('div', { key, className: 'xtm-category-group' },
              h('strong', null, L(group.label)),
              h('div', { className: 'xtm-chip-wrap' },
                group.values.map(value => h('span', {
                  key: value.key, className: `xtm-chip ${value.key === 'other' ? 'is-muted' : ''}`,
                }, L(value.label)))))))),
        h('div', { className: 'xtm-notes' },
          h('p', { className: 'xtm-rubric-note' }, h(Icon, { name: 'info', size: 13 }), tr('rubric.note')),
          h('p', { className: 'xtm-source-note' }, h(Icon, { name: 'info', size: 13 }), tr('rubric.source'))))
    }

    function formFromSettings(settings) {
      return {
        provider: settings?.provider ?? 'openai',
        defaultProfile: settings?.defaultProfile ?? 'general',
        openai: {
          baseUrl: settings?.openai?.baseUrl ?? '',
          path: settings?.openai?.path ?? '/chat/completions',
          model: settings?.openai?.model ?? '',
          apiKey: '',
          detail: settings?.openai?.detail ?? 'low',
          batchSize: settings?.openai?.batchSize ?? 2,
          maxTokens: settings?.openai?.maxTokens ?? 1800,
          timeoutSec: settings?.openai?.timeoutSec ?? 120,
          outputLanguage: settings?.openai?.outputLanguage ?? 'zh',
          hasKey: Boolean(settings?.openai?.hasKey),
          keyHint: settings?.openai?.keyHint ?? '',
          clearKey: false,
        },
        local: {
          baseUrl: settings?.local?.baseUrl ?? 'http://127.0.0.1:11434/v1',
          path: settings?.local?.path ?? '/chat/completions',
          model: settings?.local?.model ?? '',
          apiKey: '',
          detail: settings?.local?.detail ?? 'low',
          batchSize: settings?.local?.batchSize ?? 1,
          maxTokens: settings?.local?.maxTokens ?? 1800,
          timeoutSec: settings?.local?.timeoutSec ?? 300,
          outputLanguage: settings?.local?.outputLanguage ?? 'zh',
          hasKey: Boolean(settings?.local?.hasKey),
          keyHint: settings?.local?.keyHint ?? '',
          clearKey: false,
        },
        custom: {
          endpoint: settings?.custom?.endpoint ?? '',
          token: '',
          authHeader: settings?.custom?.authHeader ?? 'Authorization',
          authScheme: settings?.custom?.authScheme ?? 'Bearer',
          batchSize: settings?.custom?.batchSize ?? 3,
          timeoutSec: settings?.custom?.timeoutSec ?? 180,
          outputLanguage: settings?.custom?.outputLanguage ?? 'zh',
          hasToken: Boolean(settings?.custom?.hasToken),
          tokenHint: settings?.custom?.tokenHint ?? '',
          clearToken: false,
        },
      }
    }

    function buildSettingsPayload(form) {
      const openai = {
        baseUrl: form.openai.baseUrl, path: form.openai.path, model: form.openai.model,
        detail: form.openai.detail, batchSize: Number(form.openai.batchSize), maxTokens: Number(form.openai.maxTokens),
        timeoutSec: Number(form.openai.timeoutSec), outputLanguage: form.openai.outputLanguage,
        clearKey: Boolean(form.openai.clearKey),
      }
      if (form.openai.apiKey.trim()) openai.apiKey = form.openai.apiKey.trim()
      const local = {
        baseUrl: form.local.baseUrl, path: form.local.path, model: form.local.model,
        detail: form.local.detail, batchSize: Number(form.local.batchSize), maxTokens: Number(form.local.maxTokens),
        timeoutSec: Number(form.local.timeoutSec), outputLanguage: form.local.outputLanguage,
        clearKey: Boolean(form.local.clearKey),
      }
      if (form.local.apiKey.trim()) local.apiKey = form.local.apiKey.trim()
      const custom = {
        endpoint: form.custom.endpoint, authHeader: form.custom.authHeader, authScheme: form.custom.authScheme,
        batchSize: Number(form.custom.batchSize), timeoutSec: Number(form.custom.timeoutSec),
        outputLanguage: form.custom.outputLanguage, clearToken: Boolean(form.custom.clearToken),
      }
      if (form.custom.token.trim()) custom.token = form.custom.token.trim()
      return { provider: form.provider, defaultProfile: form.defaultProfile, openai, local, custom }
    }

    const ANALYZER_REQUEST_EXAMPLE = `POST /analyze
Content-Type: application/json

{
  "protocol": "xuantumiao-analyzer-v1",
  "request": "analyze",
  "profile": "general",
  "photos": [
    {
      "id": "p0001",
      "filename": "DSC01234.ARW",
      "preview": { "mimeType": "image/jpeg", "base64": "/9j/4AAQ..." }
    }
  ]
}`

    const ANALYZER_RESPONSE_EXAMPLE = `{
  "results": [
    {
      "id": "p0001",
      "scores": {
        "focus": 8, "exposure": 7.5, "color": 8, "technical": 8,
        "composition": 7, "light": 8, "subject": 7,
        "emotion": 7, "originality": 6
      },
      "flags": {
        "eyesClosed": false, "missedFocus": false, "motionBlur": false,
        "overexposed": false, "underexposed": false, "severeNoise": false
      },
      "summary": "一句话结论",
      "strengths": ["眼神清楚"],
      "improvements": ["背景略乱"],
      "categories": {
        "composition": { "primary": "rule_of_thirds", "secondary": [] },
        "tone": { "primary": "mid_key", "secondary": [] },
        "color": { "primary": "warm", "secondary": [] },
        "light": { "primary": "golden_hour", "secondary": [] },
        "genre": { "primary": "portrait", "secondary": [] },
        "subject": { "primary": "海边逆光人像", "tags": ["海边", "逆光"] }
      }
    }
  ]
}`

    function AiView({ settings, rubric, onSave, onTest, currentProvider }) {
      const [form, setForm] = useState(() => formFromSettings(settings))
      const [dirty, setDirty] = useState(false)
      const [busy, setBusy] = useState(null)
      const [status, setStatus] = useState(null)
      useEffect(() => {
        if (!dirty) setForm(formFromSettings(settings))
      }, [settings, dirty])
      const patch = (section, field, value) => {
        setDirty(true)
        setStatus(null)
        setForm(previous => section
          ? { ...previous, [section]: { ...previous[section], [field]: value } }
          : { ...previous, [field]: value })
      }
      const payload = () => buildSettingsPayload(form)
      const save = async (event) => {
        event?.preventDefault()
        if (busy) return
        setBusy('save')
        setStatus(null)
        try {
          await onSave(payload())
          setDirty(false)
          setForm(previous => ({
            ...previous,
            openai: { ...previous.openai, apiKey: '', clearKey: false },
            custom: { ...previous.custom, token: '', clearToken: false },
          }))
          setStatus({ type: 'success', text: tr('ai.saved') })
        } catch (error) {
          setStatus({ type: 'error', text: error.message })
        } finally {
          setBusy(null)
        }
      }
      const saveAndTest = async () => {
        if (busy) return
        setBusy('test')
        setStatus(null)
        try {
          await onSave(payload())
          setDirty(false)
          setForm(previous => ({
            ...previous,
            openai: { ...previous.openai, apiKey: '', clearKey: false },
            custom: { ...previous.custom, token: '', clearToken: false },
          }))
          const result = await onTest()
          setStatus({ type: 'success', text: `${tr('ai.tested')} ${result?.message ?? ''}`.trim() })
        } catch (error) {
          setStatus({ type: 'error', text: error.message })
        } finally {
          setBusy(null)
        }
      }
      const provider = form.provider
      const insecureOpenAI = isRemotePlainHttp(form.openai.baseUrl) && Boolean(form.openai.apiKey || form.openai.hasKey)
      const insecureCustom = isRemotePlainHttp(form.custom.endpoint) && Boolean(form.custom.token || form.custom.hasToken)
      const insecureLocal = isRemotePlainHttp(form.local.baseUrl)
      const savedProvider = settings?.provider ?? 'openai'
      const savedModel = providerEndpointLabel(settings, savedProvider)
      const localForm = h('div', { className: 'xtm-form-section' },
        h('h2', null, tr('ai.localTitle')),
        h('p', { className: 'xtm-form-note' }, h(Icon, { name: 'chip', size: 15 }), tr('ai.localIntro')),
        h('div', { className: 'xtm-field-grid' },
          h('label', { className: 'xtm-field xtm-field-wide' },
            h('span', { className: 'xtm-label' }, tr('ai.baseUrl')),
            h('input', {
              className: 'xtm-input', type: 'url', value: form.local.baseUrl, spellCheck: false,
              placeholder: 'http://127.0.0.1:11434/v1',
              onChange: event => patch('local', 'baseUrl', event.target.value),
            }),
            h('small', null, tr('ai.localUrlHint')),
            insecureLocal ? h('small', { className: 'xtm-warn-text' }, h(Icon, { name: 'alert', size: 13 }), tr('ai.insecureHttp')) : null),
          h('label', { className: 'xtm-field' },
            h('span', { className: 'xtm-label' }, tr('ai.model')),
            h('input', {
              className: 'xtm-input', value: form.local.model, spellCheck: false,
              placeholder: tr('ai.localModelPlaceholder'),
              onChange: event => patch('local', 'model', event.target.value),
            })),
          h('label', { className: 'xtm-field' },
            h('span', { className: 'xtm-label' }, tr('ai.batchSize')),
            h('input', {
              className: 'xtm-input', type: 'number', min: 1, max: 4, step: 1,
              value: form.local.batchSize, onChange: event => patch('local', 'batchSize', event.target.value),
            }),
            h('small', null, tr('ai.batchSizeHint'))),
          h('label', { className: 'xtm-field' },
            h('span', { className: 'xtm-label' }, tr('ai.timeout')),
            h('input', {
              className: 'xtm-input', type: 'number', min: 10, max: 600, step: 5,
              value: form.local.timeoutSec, onChange: event => patch('local', 'timeoutSec', event.target.value),
            }))),
        h('p', { className: 'xtm-form-note' }, h(Icon, { name: 'info', size: 14 }), tr('ai.localHint')),
        h('details', { className: 'xtm-options' },
          h('summary', null, h(Icon, { name: 'sliders', size: 15 }), tr('ai.advanced')),
          h('div', { className: 'xtm-field-grid xtm-field-grid-tight' },
            h('label', { className: 'xtm-field' },
              h('span', { className: 'xtm-label' }, tr('ai.path')),
              h('input', {
                className: 'xtm-input', value: form.local.path, spellCheck: false,
                onChange: event => patch('local', 'path', event.target.value),
              })),
            h('label', { className: 'xtm-field' },
              h('span', { className: 'xtm-label' }, tr('ai.detail')),
              h('select', { className: 'xtm-input', value: form.local.detail, onChange: event => patch('local', 'detail', event.target.value) },
                h('option', { value: 'low' }, tr('ai.detailLow')), h('option', { value: 'high' }, tr('ai.detailHigh')), h('option', { value: 'auto' }, tr('ai.detailAuto')))),
            h('label', { className: 'xtm-field' },
              h('span', { className: 'xtm-label' }, tr('ai.maxTokens')),
              h('input', {
                className: 'xtm-input', type: 'number', min: 256, max: 8192, step: 64,
                value: form.local.maxTokens, onChange: event => patch('local', 'maxTokens', event.target.value),
              })),
            h('label', { className: 'xtm-field' },
              h('span', { className: 'xtm-label' }, tr('ai.outputLanguage')),
              h('select', { className: 'xtm-input', value: form.local.outputLanguage, onChange: event => patch('local', 'outputLanguage', event.target.value) },
                h('option', { value: 'zh' }, tr('ai.outputLanguageZh')), h('option', { value: 'en' }, tr('ai.outputLanguageEn'))),
              h('small', null, tr('ai.outputLanguageHint'))))))
      return h('div', { className: 'xtm-page xtm-ai' },
        h('section', { className: 'xtm-view-head' },
          h('div', null,
            h('h1', null, tr('ai.title')),
            h('p', { className: 'xtm-lead' }, tr('ai.lead')))),
        h('div', { className: 'xtm-model-summary' },
          h('span', { className: `xtm-status-dot ${settings?.aiReady ? 'is-ready' : 'is-idle'}`, 'aria-hidden': 'true' }),
          h('span', { className: 'xtm-model-summary-label' }, tr('ai.providerLabel')),
          h('strong', null, providerLabel(savedProvider)),
          savedModel ? h('span', { className: 'xtm-model-summary-model', title: savedModel }, savedModel) : null,
          h('span', { className: 'xtm-grow' }),
          h('span', { className: `xtm-model-summary-state ${settings?.aiReady ? 'is-ready' : ''}` }, tr(settings?.aiReady ? 'ai.statusReady' : 'ai.statusNotReady'))),
        h('form', { className: 'xtm-panel xtm-ai-form', onSubmit: save },
          h('div', { className: 'xtm-form-section' },
            h('h2', null, tr('ai.providerTitle')),
            h('div', { className: 'xtm-provider-grid', role: 'radiogroup', 'aria-label': tr('ai.providerTitle'), onKeyDown: handleRadioKeys },
              h('button', {
                type: 'button', role: 'radio', 'aria-checked': provider === 'openai',
                tabIndex: provider === 'openai' ? 0 : -1,
                className: `xtm-provider-card ${provider === 'openai' ? 'is-on' : ''}`,
                onClick: () => patch(null, 'provider', 'openai'),
              },
              h('span', { className: 'xtm-provider-copy' }, h('strong', null, tr('ai.providerOpenai')), h('small', null, tr('ai.providerOpenaiDesc'))),
              h('span', { className: 'xtm-radio-dot', 'aria-hidden': 'true' })),
              h('button', {
                type: 'button', role: 'radio', 'aria-checked': provider === 'local',
                tabIndex: provider === 'local' ? 0 : -1,
                className: `xtm-provider-card ${provider === 'local' ? 'is-on' : ''}`,
                onClick: () => patch(null, 'provider', 'local'),
              },
              h('span', { className: 'xtm-provider-copy' }, h('strong', null, tr('ai.providerLocal')), h('small', null, tr('ai.providerLocalDesc'))),
              h('span', { className: 'xtm-radio-dot', 'aria-hidden': 'true' })),
              h('button', {
                type: 'button', role: 'radio', 'aria-checked': provider === 'custom',
                tabIndex: provider === 'custom' ? 0 : -1,
                className: `xtm-provider-card ${provider === 'custom' ? 'is-on' : ''}`,
                onClick: () => patch(null, 'provider', 'custom'),
              },
              h('span', { className: 'xtm-provider-copy' }, h('strong', null, tr('ai.providerCustom')), h('small', null, tr('ai.providerCustomDesc'))),
              h('span', { className: 'xtm-radio-dot', 'aria-hidden': 'true' }))),
          provider !== settings?.provider ? h('p', { className: 'xtm-inline-status' }, tr('ai.providerUnsaved')) : null),
          provider === 'openai' ? h('div', { className: 'xtm-form-section' },
            h('h2', null, tr('ai.providerOpenai')),
            h('div', { className: 'xtm-field-grid' },
              h('label', { className: 'xtm-field xtm-field-wide' },
                h('span', { className: 'xtm-label' }, tr('ai.baseUrl')),
                h('input', {
                  className: 'xtm-input', type: 'url', value: form.openai.baseUrl, spellCheck: false,
                  placeholder: tr('ai.baseUrlPlaceholder'), onChange: event => patch('openai', 'baseUrl', event.target.value),
                }),
                h('small', null, tr('ai.baseUrlHint')),
                insecureOpenAI ? h('small', { className: 'xtm-warn-text' }, h(Icon, { name: 'alert', size: 13 }), tr('ai.insecureHttp')) : null),
              h('label', { className: 'xtm-field' },
                h('span', { className: 'xtm-label' }, tr('ai.model')),
                h('input', {
                  className: 'xtm-input', value: form.openai.model, spellCheck: false,
                  placeholder: tr('ai.modelPlaceholder'), onChange: event => patch('openai', 'model', event.target.value),
                })),
              h('div', { className: 'xtm-field' },
                h('label', { className: 'xtm-label', htmlFor: 'xtm-ai-openai-key' }, tr('ai.apiKey'), form.openai.hasKey ? h('em', null, `${tr('ai.apiKeyStored')} ${form.openai.keyHint}`) : null),
                h('input', {
                  className: 'xtm-input', id: 'xtm-ai-openai-key', type: 'password', autoComplete: 'off', value: form.openai.apiKey,
                  disabled: form.openai.clearKey, placeholder: form.openai.hasKey ? tr('ai.apiKeyKeep') : tr('ai.apiKeyPlaceholder'),
                  onChange: event => patch('openai', 'apiKey', event.target.value),
                }),
                form.openai.hasKey ? h('label', { className: 'xtm-check' },
                  h('input', { type: 'checkbox', checked: form.openai.clearKey, onChange: event => patch('openai', 'clearKey', event.target.checked) }),
                  tr('ai.clearKey')) : h('small', null, tr('ai.proxy'))),
              h('label', { className: 'xtm-field' },
                h('span', { className: 'xtm-label' }, tr('ai.path')),
                h('input', {
                  className: 'xtm-input', value: form.openai.path, spellCheck: false,
                  onChange: event => patch('openai', 'path', event.target.value),
                }))),
            h('details', { className: 'xtm-options' },
              h('summary', null, h(Icon, { name: 'sliders', size: 15 }), tr('ai.advanced')),
              h('div', { className: 'xtm-field-grid xtm-field-grid-tight' },
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.detail')),
                  h('select', { className: 'xtm-input', value: form.openai.detail, onChange: event => patch('openai', 'detail', event.target.value) },
                    h('option', { value: 'low' }, tr('ai.detailLow')), h('option', { value: 'high' }, tr('ai.detailHigh')), h('option', { value: 'auto' }, tr('ai.detailAuto'))),
                  h('small', null, tr('ai.detailHint'))),
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.outputLanguage')),
                  h('select', { className: 'xtm-input', value: form.openai.outputLanguage, onChange: event => patch('openai', 'outputLanguage', event.target.value) },
                    h('option', { value: 'zh' }, tr('ai.outputLanguageZh')), h('option', { value: 'en' }, tr('ai.outputLanguageEn'))),
                  h('small', null, tr('ai.outputLanguageHint'))),
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.batchSize')),
                  h('input', { className: 'xtm-input', type: 'number', min: 1, max: 4, step: 1, value: form.openai.batchSize, onChange: event => patch('openai', 'batchSize', event.target.value) }),
                  h('small', null, tr('ai.batchSizeHint'))),
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.maxTokens')),
                  h('input', { className: 'xtm-input', type: 'number', min: 256, max: 8192, step: 64, value: form.openai.maxTokens, onChange: event => patch('openai', 'maxTokens', event.target.value) })),
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.timeout')),
                  h('input', { className: 'xtm-input', type: 'number', min: 10, max: 600, step: 5, value: form.openai.timeoutSec, onChange: event => patch('openai', 'timeoutSec', event.target.value) }))))) : provider === 'local' ? localForm : h('div', { className: 'xtm-form-section' },
            h('h2', null, tr('ai.customTitle')),
            h('div', { className: 'xtm-field-grid' },
              h('label', { className: 'xtm-field xtm-field-wide' },
                h('span', { className: 'xtm-label' }, tr('ai.endpoint')),
                h('input', {
                  className: 'xtm-input', type: 'url', value: form.custom.endpoint, spellCheck: false,
                  placeholder: tr('ai.endpointPlaceholder'), onChange: event => patch('custom', 'endpoint', event.target.value),
                }),
                insecureCustom ? h('small', { className: 'xtm-warn-text' }, h(Icon, { name: 'alert', size: 13 }), tr('ai.insecureHttp')) : null),
              h('div', { className: 'xtm-field' },
                h('label', { className: 'xtm-label', htmlFor: 'xtm-ai-custom-token' }, tr('ai.token'), form.custom.hasToken ? h('em', null, `${tr('ai.tokenStored')} ${form.custom.tokenHint}`) : null),
                h('input', {
                  className: 'xtm-input', id: 'xtm-ai-custom-token', type: 'password', autoComplete: 'off', value: form.custom.token,
                  disabled: form.custom.clearToken, placeholder: form.custom.hasToken ? tr('ai.tokenKeep') : '—',
                  onChange: event => patch('custom', 'token', event.target.value),
                }),
                form.custom.hasToken ? h('label', { className: 'xtm-check' },
                  h('input', { type: 'checkbox', checked: form.custom.clearToken, onChange: event => patch('custom', 'clearToken', event.target.checked) }),
                  tr('ai.clearToken')) : null),
              h('label', { className: 'xtm-field' },
                h('span', { className: 'xtm-label' }, tr('ai.authHeader')),
                h('input', { className: 'xtm-input', value: form.custom.authHeader, spellCheck: false, onChange: event => patch('custom', 'authHeader', event.target.value) })),
              h('label', { className: 'xtm-field' },
                h('span', { className: 'xtm-label' }, tr('ai.authScheme')),
                h('input', { className: 'xtm-input', value: form.custom.authScheme, spellCheck: false, onChange: event => patch('custom', 'authScheme', event.target.value) }))),
            h('details', { className: 'xtm-options' },
              h('summary', null, h(Icon, { name: 'sliders', size: 15 }), tr('ai.advanced')),
              h('div', { className: 'xtm-field-grid xtm-field-grid-tight' },
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.customBatchSize')),
                  h('input', { className: 'xtm-input', type: 'number', min: 1, max: 8, step: 1, value: form.custom.batchSize, onChange: event => patch('custom', 'batchSize', event.target.value) }),
                  h('small', null, tr('ai.customBatchHint'))),
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.outputLanguage')),
                  h('select', { className: 'xtm-input', value: form.custom.outputLanguage, onChange: event => patch('custom', 'outputLanguage', event.target.value) },
                    h('option', { value: 'zh' }, tr('ai.outputLanguageZh')), h('option', { value: 'en' }, tr('ai.outputLanguageEn')))),
                h('label', { className: 'xtm-field' },
                  h('span', { className: 'xtm-label' }, tr('ai.timeout')),
                  h('input', { className: 'xtm-input', type: 'number', min: 10, max: 600, step: 5, value: form.custom.timeoutSec, onChange: event => patch('custom', 'timeoutSec', event.target.value) })))),
            h('details', { className: 'xtm-options xtm-code-details' },
              h('summary', null, h(Icon, { name: 'info', size: 15 }), tr('ai.protocolShow')),
              h('p', { className: 'xtm-code-desc' }, tr('ai.protocolDesc')),
              h('pre', { className: 'xtm-code' }, h('code', null, ANALYZER_REQUEST_EXAMPLE)),
              h('pre', { className: 'xtm-code' }, h('code', null, ANALYZER_RESPONSE_EXAMPLE)),
              h('p', { className: 'xtm-code-desc' }, tr('ai.protocolNote')))),
          h('div', { className: 'xtm-form-section xtm-form-section-last' },
            h('div', { className: 'xtm-field-grid' },
              h('label', { className: 'xtm-field' },
                h('span', { className: 'xtm-label' }, tr('ai.defaultProfile')),
                h('select', { className: 'xtm-input', value: form.defaultProfile, onChange: event => patch(null, 'defaultProfile', event.target.value) },
                  rubric.profiles.map(item => h('option', { key: item.key, value: item.key }, L(item.label)))),
                h('small', null, tr('ai.defaultProfileHint'))))),
          h('div', { className: 'xtm-ai-form-foot' },
            h('div', { className: 'xtm-ai-form-status', role: 'status', 'aria-live': 'polite' },
              status ? h('span', { className: `xtm-inline-status ${status.type === 'error' ? 'is-error' : 'is-success'}` },
                h(Icon, { name: status.type === 'error' ? 'alert' : 'check', size: 14 }), status.text) : (dirty ? h('span', { className: 'xtm-inline-status' }, tr('ai.formHint')) : null)),
            h('span', { className: 'xtm-grow' }),
            h('button', { type: 'button', className: 'xtm-btn', disabled: Boolean(busy), onClick: saveAndTest },
              busy === 'test' ? h(Spinner, { size: 13 }) : h(Icon, { name: 'refresh', size: 14 }),
              busy === 'test' ? tr('action.testing') : tr('action.saveTest')),
            h('button', { type: 'submit', className: 'xtm-btn xtm-btn-primary', disabled: Boolean(busy) },
              busy === 'save' ? h(Spinner, { size: 13 }) : h(Icon, { name: 'check', size: 14 }),
              busy === 'save' ? tr('ai.saving') : tr('ai.save')))),
        h('details', { className: 'xtm-options xtm-privacy-notes' },
          h('summary', null, h(Icon, { name: 'shield', size: 14 }), tr('ai.privacyTitle')),
          h('p', null, tr('ai.privacyBody')),
          h('p', null, tr('ai.privacyNote'))))
    }

    function baseNameOf(path) {
      const parts = String(path || '').split(/[\\/]/).filter(Boolean)
      return parts[parts.length - 1] || ''
    }

    function IngestModal({ job, onClose, onStart, onClearJob, onCancelJob, onEnter, pickDirectory }) {
      const [form, setForm] = useState({ source: '', working: '', title: '' })
      const [error, setError] = useState(null)
      const [starting, setStarting] = useState(false)
      const ingestJob = job && job.type === 'ingest' ? job : null
      const running = ingestJob?.status === 'running'
      const finished = ingestJob?.status === 'done'
      const stopped = ingestJob && ['failed', 'canceled'].includes(ingestJob.status)
      const patch = (field, value) => { setError(null); setForm(previous => ({ ...previous, [field]: value })) }
      const choose = async (field) => {
        setError(null)
        if (!pickDirectory) {
          setError(tr('ingest.pickerUnavailable'))
          return
        }
        const picked = await pickDirectory()
        if (!picked) return
        setForm(previous => ({
          ...previous,
          [field]: picked,
          title: field === 'source' && !previous.title ? baseNameOf(picked) : previous.title,
        }))
      }
      const start = async (event) => {
        event.preventDefault()
        if (starting || running) return
        if (!form.source.trim()) {
          setError(tr('ingest.needSource'))
          return
        }
        setStarting(true)
        setError(null)
        try {
          await onStart({ source: form.source, workingDir: form.working, title: form.title, copy: true })
        } catch (failure) {
          setError(failure.message || String(failure))
        } finally {
          setStarting(false)
        }
      }
      const footer = finished
        ? h('div', { className: 'xtm-modal-actions' },
          h('button', { type: 'button', className: 'xtm-btn xtm-btn-primary', onClick: () => onEnter?.(ingestJob.result?.sessionId) },
            tr('ingest.enter'), h(Icon, { name: 'right', size: 15 })))
        : stopped
          ? h('div', { className: 'xtm-modal-actions' },
            h('button', { type: 'button', className: 'xtm-btn xtm-btn-primary', onClick: onClearJob }, tr('ingest.back')))
          : running
            ? null
            : h('div', { className: 'xtm-modal-actions' },
              h('button', { type: 'button', className: 'xtm-btn', onClick: onClose, disabled: starting }, tr('action.cancel')),
              h('button', { type: 'submit', form: 'xtm-ingest-form', className: 'xtm-btn xtm-btn-primary', disabled: starting },
                starting ? h(Spinner, { size: 13 }) : h(Icon, { name: 'folder', size: 15 }),
                starting ? tr('ingest.starting') : tr('ingest.start')))

      let content
      if (running) {
        content = h('div', { className: 'xtm-job-panel' },
          h('div', { className: 'xtm-job-illustration' }, h(Spinner, { size: 24 })),
          h('p', null, tr('ingest.copyingNote')),
          h(JobProgress, { job: ingestJob, onCancel: onCancelJob, cancelLabel: tr('ingest.cancelTask') }))
      } else if (finished) {
        const result = ingestJob.result || {}
        const stats = [
          [tr('ingest.resultPhotos'), result.photos ?? 0],
          [tr('ingest.resultVideos'), result.videos ?? 0],
          [tr('ingest.resultCopied'), result.copied ?? 0],
          [tr('ingest.resultSkipped'), result.skipped ?? 0],
        ]
        if (result.failed) stats.push([tr('ingest.resultFailed'), result.failed])
        content = h('div', { className: 'xtm-result' },
          h('div', { className: 'xtm-result-icon is-success' }, h(Icon, { name: 'check', size: 26 })),
          h('h3', null, tr('ingest.resultTitle')),
          h('p', null, tr('ingest.resultLine')),
          h('dl', { className: 'xtm-result-stats' }, stats.map(([label, value]) => h('div', { key: label },
            h('dt', null, label), h('dd', null, String(value))))),
          result.session?.libraryRoot ? h('div', { className: 'xtm-result-path' },
            h('span', null, tr('ingest.where')), h('code', null, result.session.libraryRoot)) : null,
          !result.copied && result.session?.ingest?.mode === 'in-place' ? h('p', { className: 'xtm-result-note' }, tr('ingest.inPlace')) : null,
          result.errors?.length ? h('details', { className: 'xtm-result-errors' },
            h('summary', null, `${tr('ingest.resultFailed')} ${result.errors.length}`),
            h('ul', null, result.errors.map((item, index) => h('li', { key: index }, `${item.file}：${item.message}`)))) : null)
      } else if (stopped) {
        content = h('div', { className: 'xtm-result' },
          h('div', { className: 'xtm-result-icon is-error' }, h(Icon, { name: 'alert', size: 24 })),
          h('h3', null, tr('ingest.errorTitle')),
          h('p', { className: 'xtm-result-error' }, ingestJob.status === 'canceled' ? tr('job.canceled') : (ingestJob.error || tr('toast.jobFailed'))),
          h('p', { className: 'xtm-result-note' }, tr('ingest.note')))
      } else {
        content = h('form', { id: 'xtm-ingest-form', className: 'xtm-form', onSubmit: start },
          h('p', { className: 'xtm-form-lead' }, tr('ingest.lead')),
          error ? h('div', { className: 'xtm-inline-alert', role: 'alert' }, h(Icon, { name: 'alert', size: 15 }), h('span', null, error)) : null,
          h('div', { className: 'xtm-field' },
            h('label', { className: 'xtm-label', htmlFor: 'xtm-ingest-source' }, tr('ingest.source')),
            h('div', { className: 'xtm-path-field' },
              h('input', {
                className: 'xtm-input', id: 'xtm-ingest-source', value: form.source, autoFocus: true, spellCheck: false,
                'data-autofocus': true,
                placeholder: tr('ingest.sourcePlaceholder'), onChange: event => patch('source', event.target.value),
              }),
              h('button', { type: 'button', className: 'xtm-btn xtm-btn-small', onClick: () => choose('source') },
                h(Icon, { name: 'folder', size: 14 }), tr('action.chooseFolder'))),
            h('small', null, tr('ingest.sourceHint'))),
          h('div', { className: 'xtm-field' },
            h('label', { className: 'xtm-label', htmlFor: 'xtm-ingest-working' }, tr('ingest.working'), h('em', null, tr('ingest.libraryLabel'))),
            h('div', { className: 'xtm-path-field' },
              h('input', {
                className: 'xtm-input', id: 'xtm-ingest-working', value: form.working, spellCheck: false,
                placeholder: tr('ingest.workingPlaceholder'), onChange: event => patch('working', event.target.value),
              }),
              h('button', { type: 'button', className: 'xtm-btn xtm-btn-small', onClick: () => choose('working') },
                h(Icon, { name: 'folder', size: 14 }), tr('action.chooseFolder'))),
            h('small', null, tr('ingest.workingHint'))),
          !form.working.trim() ? h('div', { className: 'xtm-soft-warning' },
            h(Icon, { name: 'info', size: 15 }),
            h('div', null, h('strong', null, tr('ingest.noWorkingTitle')), h('p', null, tr('ingest.noWorkingBody')))) : null,
          h('label', { className: 'xtm-field' },
            h('span', { className: 'xtm-label' }, tr('ingest.titleLabel')),
            h('input', {
              className: 'xtm-input', value: form.title, maxLength: 80,
              placeholder: tr('ingest.titlePlaceholder'), onChange: event => patch('title', event.target.value),
            }),
            h('small', null, tr('ingest.titleHint'))),
          h('p', { className: 'xtm-form-note' }, h(Icon, { name: 'shield', size: 14 }), tr('ingest.note')))
      }

      return h(Modal, {
        title: tr('ingest.title'), subtitle: running ? tr('ingest.busyTitle') : undefined,
        onClose, busy: running, size: 'md', footer, closeAutofocus: !ingestJob,
      }, content)
    }

    function exportCounts(session, visiblePhotos) {
      const counts = { pick: 0, maybe: 0, reject: 0, unrated: 0 }
      for (const photo of session.photos ?? []) {
        const verdict = photo.effectiveVerdict ?? photo.manualVerdict ?? photo.analysis?.verdict ?? 'unrated'
        counts[verdict] += 1
      }
      return { pick: counts.pick, maybe: counts.maybe, all: session.photos?.length ?? 0, visible: visiblePhotos.length }
    }

    function ExportModal({ session, initialGroupBy = 'none', visiblePhotos, job, onClose, onStart, onClearJob, onCancelJob, pickDirectory, onDone }) {
      const counts = exportCounts(session, visiblePhotos)
      const defaultRange = counts.pick > 0 ? 'pick' : counts.maybe > 0 ? 'maybe' : counts.visible > 0 ? 'visible' : 'all'
      const [range, setRange] = useState(defaultRange)
      const initialGroup = initialGroupBy && (initialGroupBy === 'none'
        || (RUBRIC_CACHE?.groupDimensions ?? []).some(item => item.key === initialGroupBy)) ? initialGroupBy : 'none'
      const [groupBy, setGroupBy] = useState(initialGroup)
      const [destination, setDestination] = useState(() => autoExportDir(session))
      const [error, setError] = useState(null)
      const [starting, setStarting] = useState(false)
      const exportJob = job && job.type === 'export' ? job : null
      const running = exportJob?.status === 'running'
      const finished = exportJob?.status === 'done'
      const stopped = exportJob && ['failed', 'canceled'].includes(exportJob.status)
      const count = counts[range] ?? 0
      const rangeOptions = [
        ['pick', counts.pick, 'export.rangeHintPick'],
        ['maybe', counts.maybe, 'export.rangeHintMaybe'],
        ['visible', counts.visible, 'export.rangeHintVisible'],
        ['all', counts.all, 'export.rangeHintAll'],
      ]
      const rangeCards = rangeOptions.map(([value, n, hint]) => h('button', {
        key: value, type: 'button', role: 'radio', 'aria-checked': range === value,
        tabIndex: range === value ? 0 : -1,
        className: `xtm-range-card ${range === value ? 'is-on' : ''}`,
        'data-autofocus': value === defaultRange ? true : undefined,
        onClick: () => { setRange(value); setError(null) },
      },
      h('span', { className: 'xtm-range-top' },
        h('span', { className: 'xtm-radio-dot', 'aria-hidden': 'true' }),
        h('strong', null, tr(`export.range.${value}`)),
        h('b', null, String(n))),
      h('small', null, tr(hint))))
      const choose = async () => {
        setError(null)
        if (!pickDirectory) {
          setError(tr('export.pickerUnavailable'))
          return
        }
        const picked = await pickDirectory()
        if (picked) setDestination(picked)
      }
      const submit = async (event) => {
        event.preventDefault()
        if (starting || running) return
        if (!destination.trim()) {
          setError(tr('export.needDest'))
          return
        }
        if (!count) {
          setError(tr('export.none'))
          return
        }
        setStarting(true)
        setError(null)
        const payload = {
          sessionId: session.id, destination: destination.trim(), groupBy, locale: langNow(),
        }
        if (range === 'visible') payload.photoIds = visiblePhotos.map(photo => photo.id)
        else payload.range = range
        try {
          await onStart(payload)
        } catch (failure) {
          setError(failure.message || String(failure))
        } finally {
          setStarting(false)
        }
      }
      const footer = finished
        ? h('div', { className: 'xtm-modal-actions' },
          h('button', { type: 'button', className: 'xtm-btn xtm-btn-primary', onClick: () => onDone?.() || onClose?.() }, tr('action.done')))
        : stopped
          ? h('div', { className: 'xtm-modal-actions' },
            h('button', { type: 'button', className: 'xtm-btn xtm-btn-primary', onClick: onClearJob }, tr('action.back')))
          : running
            ? null
            : h('div', { className: 'xtm-modal-actions' },
              h('button', { type: 'button', className: 'xtm-btn', onClick: onClose, disabled: starting }, tr('action.cancel')),
              h('button', { type: 'submit', form: 'xtm-export-form', className: 'xtm-btn xtm-btn-primary', disabled: starting },
                starting ? h(Spinner, { size: 13 }) : h(Icon, { name: 'export', size: 15 }),
                starting ? tr('export.starting') : tr('export.submit')))

      let content
      if (running) {
        content = h('div', { className: 'xtm-job-panel' },
          h('div', { className: 'xtm-job-illustration' }, h(Icon, { name: 'export', size: 24 })),
          h(JobProgress, { job: exportJob, onCancel: onCancelJob, cancelLabel: tr('action.cancelTask') }))
      } else if (finished) {
        const result = exportJob.result || {}
        const groups = result.groups ?? []
        content = h('div', { className: 'xtm-result' },
          h('div', { className: 'xtm-result-icon is-success' }, h(Icon, { name: 'check', size: 26 })),
          h('h3', null, tr('export.resultTitle')),
          h('dl', { className: 'xtm-result-stats' },
            [[tr('export.copied'), result.copied ?? 0], [tr('export.skipped'), result.skipped ?? 0], [tr('export.failed'), result.failed ?? 0]].map(([label, value]) => h('div', { key: label },
              h('dt', null, label), h('dd', null, String(value))))),
          h('div', { className: 'xtm-result-path' }, h('span', null, tr('export.destination')), h('code', null, result.destination ?? destination)),
          groups.length ? h('div', { className: 'xtm-export-groups' },
            h('strong', null, tr('export.groupsTitle')),
            h('div', { className: 'xtm-chip-wrap' }, groups.map(group => h('span', { key: group.name || 'root', className: 'xtm-chip' },
              `${group.name || tr('export.folderRoot')} · ${group.count}`)))) : null,
          h('p', { className: 'xtm-result-note' }, tr('export.manifest')),
          result.errors?.length ? h('details', { className: 'xtm-result-errors' },
            h('summary', null, `${tr('export.failed')} ${result.errors.length}`),
            h('ul', null, result.errors.map((item, index) => h('li', { key: index }, `${item.file}：${item.message}`)))) : null)
      } else if (stopped) {
        content = h('div', { className: 'xtm-result' },
          h('div', { className: 'xtm-result-icon is-error' }, h(Icon, { name: 'alert', size: 24 })),
          h('h3', null, tr('toast.jobFailed')),
          h('p', { className: 'xtm-result-error' }, exportJob.status === 'canceled' ? tr('job.canceled') : (exportJob.error || tr('toast.jobFailed'))))
      } else {
        content = h('form', { id: 'xtm-export-form', className: 'xtm-form', onSubmit: submit },
          h('p', { className: 'xtm-form-lead' }, tr('export.lead')),
          error ? h('div', { className: 'xtm-inline-alert', role: 'alert' }, h(Icon, { name: 'alert', size: 15 }), h('span', null, error)) : null,
          h('div', { className: 'xtm-field' },
            h('span', { className: 'xtm-label' }, tr('export.range')),
            h('div', { className: 'xtm-range-grid', role: 'radiogroup', 'aria-label': tr('export.range'), onKeyDown: handleRadioKeys }, rangeCards)),
          h('div', { className: 'xtm-field-grid' },
            h('label', { className: 'xtm-field' },
              h('span', { className: 'xtm-label' }, tr('export.groupBy')),
              h('select', { className: 'xtm-input', value: groupBy, onChange: event => setGroupBy(event.target.value) },
                h('option', { value: 'none' }, tr('export.groupNone')),
                (RUBRIC_CACHE?.groupDimensions ?? []).map(item => h('option', { key: item.key, value: item.key }, groupLabel(item.key))))),
            h('div', { className: 'xtm-field' },
              h('label', { className: 'xtm-label', htmlFor: 'xtm-export-destination' }, tr('export.destination')),
              h('div', { className: 'xtm-path-field' },
                h('input', {
                  className: 'xtm-input', id: 'xtm-export-destination', value: destination, spellCheck: false,
                  onChange: event => { setError(null); setDestination(event.target.value) },
                }),
                h('button', { type: 'button', className: 'xtm-btn xtm-btn-small', onClick: choose },
                  h(Icon, { name: 'folder', size: 14 }), tr('action.chooseFolder'))),
              h('small', null, tr('export.destinationHint')))),
          h('p', { className: 'xtm-form-note' }, h(Icon, { name: 'shield', size: 14 }), tr('export.note')))
      }

      return h(Modal, {
        title: tr('export.title'), subtitle: running ? tr('export.busyTitle') : undefined,
        onClose, busy: running, size: 'md', footer, closeAutofocus: !exportJob,
      }, content)
    }

    function effectiveVerdictOf(photo) {
      return photo?.effectiveVerdict || photo?.manualVerdict || photo?.analysis?.verdict || 'unrated'
    }

    function PhotoDetail({ sessionId, photo, photos, onClose, onNavigate, onDecide }) {
      const index = photos.findIndex(item => item.id === photo.id)
      const previous = index > 0 ? photos[index - 1] : null
      const next = index >= 0 && index < photos.length - 1 ? photos[index + 1] : null
      const analysis = photo.analysis
      const rubric = RUBRIC_CACHE
      const profile = rubric?.profiles?.find(item => item.key === analysis?.profile) || rubric?.profiles?.find(item => item.key === 'general')
      const weights = profile?.weights ?? {}
      const effective = effectiveVerdictOf(photo)
      const handleKey = (event) => {
        if (event.key === 'ArrowLeft' && previous) {
          event.preventDefault()
          onNavigate?.(previous.id)
        } else if (event.key === 'ArrowRight' && next) {
          event.preventDefault()
          onNavigate?.(next.id)
        }
      }
      const trueFlags = analysis ? Object.entries(analysis.flags ?? {}).filter(([, value]) => value).map(([key]) => key) : []
      const gateFailures = analysis?.gateFailures ?? []
      const renderCategories = () => {
        const cats = analysis?.categories ?? {}
        const rows = []
        for (const dim of ['composition', 'tone', 'color', 'light', 'genre']) {
          const entry = cats[dim]
          if (!entry) continue
          const chips = [entry.primary, ...(entry.secondary ?? [])]
          rows.push(h('div', { key: dim, className: 'xtm-detail-cat-row' },
            h('span', { className: 'xtm-detail-cat-label' }, L(rubric?.categories?.[dim]?.label ?? dim)),
            h('div', { className: 'xtm-chip-wrap' },
              chips.map((value, chipIndex) => h('span', { key: `${value}-${chipIndex}`, className: `xtm-chip ${chipIndex ? 'is-soft' : ''}` }, categoryText(dim, value))))))
        }
        if (cats.subject?.primary || cats.subject?.tags?.length) {
          rows.push(h('div', { key: 'subject', className: 'xtm-detail-cat-row' },
            h('span', { className: 'xtm-detail-cat-label' }, tr('detail.tags')),
            h('div', { className: 'xtm-chip-wrap' },
              cats.subject.primary ? h('span', { className: 'xtm-chip' }, cats.subject.primary) : null,
              (cats.subject.tags ?? []).map((tag, tagIndex) => h('span', { key: `${tag}-${tagIndex}`, className: 'xtm-chip is-soft' }, tag)))))
        }
        return rows.length ? rows : h('p', { className: 'xtm-detail-empty' }, tr('detail.noCategories'))
      }
      let analysisBody = null
      if (analysis) {
        const sections = []
        if (analysis.summary) {
          sections.push(h('section', { key: 'summary', className: 'xtm-detail-section' },
            h('h3', null, tr('detail.aiSummary')),
            h('p', { className: 'xtm-detail-summary' }, analysis.summary)))
        }
        if (gateFailures.length) {
          sections.push(h('section', { key: 'gates', className: 'xtm-detail-section' },
            h('h3', null, tr('detail.gates')),
            h('div', { className: 'xtm-chip-wrap' },
              gateFailures.map(key => h('span', { key, className: 'xtm-chip is-danger' }, L(rubric?.gateLabels?.[key] ?? key))))))
        }
        if (trueFlags.length) {
          sections.push(h('section', { key: 'flags', className: 'xtm-detail-section' },
            h('h3', null, tr('detail.flags')),
            h('div', { className: 'xtm-chip-wrap' },
              trueFlags.map(key => h('span', { key, className: 'xtm-chip is-warn' }, flagLabel(key))))))
        }
        sections.push(h('section', { key: 'scores', className: 'xtm-detail-section' },
          h('h3', null, tr('detail.scores')),
          (rubric?.layers ?? []).map(layer => h('div', { key: layer.key, className: 'xtm-score-layer' },
            h('span', { className: 'xtm-score-layer-label' }, L(layer.label)),
            (rubric?.dimensions ?? []).filter(dim => dim.layer === layer.key).map(dim => {
              const value = analysis.scores?.[dim.key]
              const gate = gateFailures.some(item => item === dim.key)
              return h('div', { key: dim.key, className: `xtm-score-row ${gate ? 'is-gate' : ''}` },
                h('div', { className: 'xtm-score-row-head' },
                  h('span', null, L(dim.label)),
                  h('em', null, `${tr('detail.weight')} ${weights[dim.key] ?? 0}%`),
                  h('b', null, fmtScore(value))),
                h('span', { className: 'xtm-score-bar', 'aria-hidden': 'true' },
                  h('i', { style: { width: `${Math.max(0, Math.min(100, (Number(value) || 0) * 10))}%` } })))
            })))))
        sections.push(h('section', { key: 'categories', className: 'xtm-detail-section' },
          h('h3', null, tr('detail.categories')),
          h('div', { className: 'xtm-detail-cats' }, renderCategories())))
        if (analysis.strengths?.length || analysis.improvements?.length) {
          sections.push(h('section', { key: 'lists', className: 'xtm-detail-section xtm-detail-lists' },
            analysis.strengths?.length ? h('div', null,
              h('h3', null, tr('detail.strengths')),
              h('ul', { className: 'xtm-detail-list is-plus' }, analysis.strengths.map((item, itemIndex) => h('li', { key: itemIndex }, item)))) : null,
            analysis.improvements?.length ? h('div', null,
              h('h3', null, tr('detail.improvements')),
              h('ul', { className: 'xtm-detail-list is-minus' }, analysis.improvements.map((item, itemIndex) => h('li', { key: itemIndex }, item)))) : null))
        }
        analysisBody = h(React.Fragment, null, sections)
      }
      const content = h('div', { className: 'xtm-detail' },
        h('div', { className: 'xtm-detail-stage' },
          h(Thumb, { sessionId, photo, alt: photo.name, contain: true, loading: 'eager', allowRetry: true, controls: photo.kind === 'video' }),
          h('div', { className: 'xtm-detail-nav' },
            h('button', {
              type: 'button', className: 'xtm-stage-btn', disabled: !previous, onClick: () => previous && onNavigate?.(previous.id),
              'aria-label': tr('detail.prev'),
            }, h(Icon, { name: 'left', size: 20 })),
            h('span', { className: 'xtm-detail-counter' }, `${index + 1} / ${photos.length}`),
            h('button', {
              type: 'button', className: 'xtm-stage-btn', disabled: !next, onClick: () => next && onNavigate?.(next.id),
              'aria-label': tr('detail.next'),
            }, h(Icon, { name: 'right', size: 20 }))),
          photo.kind === 'video' ? h('span', { className: 'xtm-detail-kind' }, h(Icon, { name: 'video', size: 14 }), tr('preview.video')) : null),
        h('div', { className: 'xtm-detail-side' },
          h('div', { className: 'xtm-detail-status' },
            h('div', { className: 'xtm-detail-verdict' },
              h(VerdictBadge, { verdict: effective, manual: Boolean(photo.manualVerdict) }),
              photo.manualVerdict && analysis ? h('span', { className: 'xtm-detail-ai-verdict' },
                tr('detail.aiVerdict'), ' · ', verdictLabel(analysis.verdict)) : null),
            h('div', { className: 'xtm-detail-overall' },
              h('span', null, tr('detail.overall')),
              h('b', null, analysis ? fmtScore(analysis.overall) : '—'))),
          h('div', { className: 'xtm-detail-meta' },
            h('span', null, photo.kind === 'video' ? tr('preview.video') : tr('preview.photo')),
            analysis?.profile ? h('span', null, `${tr('detail.profile')} · ${profileLabelOf(analysis.profile)}`) : null,
            h('span', { title: photo.path }, photo.relPath || photo.name)),
          !analysis && photo.kind === 'video' ? h('div', { className: 'xtm-detail-inline-note' }, h(Icon, { name: 'info', size: 15 }), tr('detail.videoNote')) : null,
          !analysis && photo.kind !== 'video' && photo.aiError ? h('div', { className: 'xtm-inline-alert', role: 'alert' },
            h(Icon, { name: 'alert', size: 15 }), h('span', null, `${tr('detail.failed')}：${photo.aiError}`)) : null,
          !analysis && photo.kind !== 'video' && !photo.aiError ? h('div', { className: 'xtm-detail-inline-note' }, h(Icon, { name: 'info', size: 15 }), tr('detail.unrated')) : null,
          h('div', { className: 'xtm-detail-manual' },
            h('span', { className: 'xtm-detail-section-label' }, tr('detail.manualVerdict')),
            h('div', { className: 'xtm-manual-buttons' },
              [['pick', 'check', 'detail.markPick'], ['maybe', 'eye', 'detail.markMaybe'], ['reject', 'x', 'detail.markReject']].map(([value, icon, label]) => h('button', {
                key: value, type: 'button',
                className: `xtm-manual-btn is-${value} ${photo.manualVerdict === value ? 'is-on' : ''}`,
                'aria-pressed': photo.manualVerdict === value,
                onClick: () => onDecide?.(photo.id, photo.manualVerdict === value ? null : value),
              }, h(Icon, { name: icon, size: 14 }), tr(label))),
              photo.manualVerdict ? h('button', {
                type: 'button', className: 'xtm-manual-clear', onClick: () => onDecide?.(photo.id, null),
              }, h(Icon, { name: 'refresh', size: 13 }), tr('detail.clearManual')) : null)),
          analysisBody))
      return h(Modal, {
        title: photo.name, subtitle: analysis ? tr('detail.tagline') : photo.kind === 'video' ? tr('preview.video') : tr('detail.tagline'),
        onClose, size: 'xl', onKeyDown: handleKey,
      }, content)
    }

    function ConfirmDialog({ title, body, confirmLabel, onCancel, onConfirm }) {
      return h(Modal, {
        title, onClose: onCancel, size: 'sm', closeAutofocus: false,
        footer: h('div', { className: 'xtm-modal-actions' },
          h('button', { type: 'button', className: 'xtm-btn', onClick: onCancel, 'data-autofocus': true }, tr('confirm.cancel')),
          h('button', { type: 'button', className: 'xtm-btn xtm-btn-danger', onClick: onConfirm }, confirmLabel)),
      },
      h('p', { className: 'xtm-confirm-text' }, body))
    }

    function PhotoCard({ sessionId, photo, onOpen, showBest = false }) {
      const analysis = photo.analysis
      const effective = effectiveVerdictOf(photo)
      const recommended = Boolean(showBest && photo.similarRecommended)
      const metrics = ['focus', 'composition', 'exposure', 'color']
      const metricText = analysis ? ` · ${metrics.map(key => `${tr(`dim.${key}`)} ${fmtScore(analysis.scores?.[key])}`).join(' · ')}` : ''
      const label = `${tr('cull.openDetail')} ${photo.name} · ${verdictLabel(effective)}${analysis ? ` · ${tr('detail.overall')} ${fmtScore(analysis.overall)}` : ''}${metricText}${recommended ? ` · ${tr('cull.groupBest')}` : ''}`
      return h('button', {
        type: 'button', className: 'xtm-card', onClick: () => onOpen?.(photo.id), 'aria-label': label,
      },
      h('span', { className: 'xtm-card-frame' },
        h(Thumb, { sessionId, photo, alt: photo.name, loading: 'lazy' }),
        h('span', { className: 'xtm-card-top' },
          h(VerdictBadge, { verdict: effective, manual: Boolean(photo.manualVerdict), compact: true }),
          analysis ? h('span', { className: 'xtm-card-score', title: tr('detail.overall') }, h('b', null, fmtScore(analysis.overall))) : h('span', { className: 'xtm-card-kind' }, h(Icon, { name: photo.kind === 'video' ? 'video' : 'image', size: 13 }))),
        photo.kind === 'video' ? h('span', { className: 'xtm-card-video' }, h(Icon, { name: 'video', size: 12 }), tr('preview.video')) : null),
      h('span', { className: 'xtm-card-body' },
        h('strong', { className: 'xtm-card-name', title: photo.path || photo.name }, photo.name),
        recommended ? h('span', { className: 'xtm-card-best' },
          h(Icon, { name: 'star', size: 11 }), tr('cull.groupBest')) : null,
        analysis ? h('span', { className: 'xtm-card-metrics' },
          metrics.map(key => h('span', { key, className: 'xtm-card-metric', title: L(RUBRIC_CACHE?.dimensions?.find(dim => dim.key === key)?.label) },
            h('em', null, tr(`dim.${key}`)),
            h('b', null, fmtScore(analysis.scores?.[key]))))) : h('span', { className: 'xtm-card-pending' },
          photo.kind === 'video' ? h('span', null, h(Icon, { name: 'video', size: 12 }), tr('cull.videosNote')) : photo.aiError ? h('span', { className: 'is-error' }, h(Icon, { name: 'alert', size: 12 }), tr('cull.cardFailed')) : h('span', null, h(Icon, { name: 'eye', size: 12 }), tr('cull.cardUnrated')))))
    }

    function groupPhotos(visible, groupBy) {
      const groups = new Map()
      const values = RUBRIC_CACHE?.categories?.[groupBy]?.values ?? []
      const valueIndex = new Map(values.map((item, index) => [item.key, index]))
      for (const photo of visible) {
        let key
        let label
        let order
        if (groupBy === 'verdict') {
          key = effectiveVerdictOf(photo)
          label = verdictLabel(key)
          order = VERDICT_ORDER.indexOf(key)
        } else if (groupBy === 'similar') {
          const number = Number(photo.similarGroup)
          const grouped = Number.isInteger(number) && number > 0
          key = grouped ? `similar:${number}` : '_ungrouped'
          label = grouped ? `${tr('cull.groupSimilar')} ${number}` : tr('cull.groupOthers')
          order = grouped ? number : 999999
        } else {
          key = photo.analysis?.categories?.[groupBy]?.primary ?? '_ungrouped'
          label = key === '_ungrouped' ? tr('cull.groupUngrouped') : categoryText(groupBy, key)
          order = key === '_ungrouped' ? 999 : (valueIndex.get(key) ?? 500)
        }
        if (!groups.has(key)) groups.set(key, { key, label, order, photos: [] })
        groups.get(key).photos.push(photo)
      }
      if (groupBy === 'similar') {
        for (const group of groups.values()) {
          group.best = group.photos.find(photo => photo.similarRecommended) ?? null
        }
      }
      return [...groups.values()].sort((a, b) => a.order - b.order || a.label.localeCompare(b.label))
    }

    function CullView({
      session, settings, rubric, profile, onProfileChange, filter, onFilter, sort, onSort, groupBy, onGroupBy,
      visiblePhotos, job, onAnalyze, onGroup, onGroupAndAnalyze, onExport, onOpenAi, onOpenPhoto, onCancelJob, onDismissJob, onSwitchProvider,
    }) {
      const [starting, setStarting] = useState(null)
      const [error, setError] = useState(null)
      const [confirmReanalyze, setConfirmReanalyze] = useState(false)
      const [limit, setLimit] = useState(120)
      const [evalMenuOpen, setEvalMenuOpen] = useState(false)
      const evalSplitRef = useRef(null)
      const evalToggleRef = useRef(null)
      const evalMenuItemRef = useRef(null)
      useEffect(() => { setLimit(120) }, [session.id, filter, sort, groupBy])
      useEffect(() => {
        if (!evalMenuOpen) return undefined
        const closeOnPointer = (event) => {
          if (!evalSplitRef.current?.contains(event.target)) setEvalMenuOpen(false)
        }
        const closeOnKey = (event) => {
          if (event.key !== 'Escape') return
          setEvalMenuOpen(false)
          evalToggleRef.current?.focus?.()
        }
        const closeOnFocus = (event) => {
          if (!evalSplitRef.current?.contains(event.target)) setEvalMenuOpen(false)
        }
        document.addEventListener('mousedown', closeOnPointer)
        document.addEventListener('keydown', closeOnKey)
        document.addEventListener('focusin', closeOnFocus)
        return () => {
          document.removeEventListener('mousedown', closeOnPointer)
          document.removeEventListener('keydown', closeOnKey)
          document.removeEventListener('focusin', closeOnFocus)
        }
      }, [evalMenuOpen])
      useEffect(() => {
        if (evalMenuOpen) evalMenuItemRef.current?.focus?.()
      }, [evalMenuOpen])
      const images = session.photos.filter(photo => photo.kind === 'image')
      const pending = images.filter(photo => !photo.analysis).length
      const stats = session.stats
      const similarGroups = Number(stats.similarGroups ?? 0)
      const aiReady = Boolean(settings?.aiReady)
      const jobRunning = job?.status === 'running'
      const jobHere = job && ['analyze', 'group'].includes(job.type) && job.sessionId === session.id ? job : null
      const grouping = starting === 'group' || (jobHere?.type === 'group' && jobRunning)
      const filterOptions = [
        ['all', tr('cull.filterAll'), stats.total],
        ['pick', verdictLabel('pick'), stats.counts.pick],
        ['maybe', verdictLabel('maybe'), stats.counts.maybe],
        ['reject', verdictLabel('reject'), stats.counts.reject],
        ['unrated', verdictLabel('unrated'), stats.counts.unrated],
      ]
      const analyze = async (scope) => {
        setError(null)
        setEvalMenuOpen(false)
        setStarting(scope)
        try {
          await onAnalyze({ scope, profile })
        } catch (failure) {
          setError(failure.message || String(failure))
        } finally {
          setStarting(null)
        }
      }
      const groupSimilar = async () => {
        setError(null)
        setStarting('group')
        onGroupBy?.('similar')
        try {
          await onGroup()
        } catch (failure) {
          setError(failure.message || String(failure))
        } finally {
          setStarting(null)
        }
      }
      const groupAndEvaluate = async () => {
        setError(null)
        setEvalMenuOpen(false)
        setStarting('group-analyze')
        onGroupBy?.('similar')
        try {
          await onGroupAndAnalyze?.()
        } catch (failure) {
          setError(failure.message || String(failure))
        } finally {
          setStarting(null)
        }
      }
      const sortOptions = [
        ['overall', 'cull.sort.overall'], ['focus', 'cull.sort.focus'], ['composition', 'cull.sort.composition'],
        ['light', 'cull.sort.light'], ['exposure', 'cull.sort.exposure'], ['color', 'cull.sort.color'], ['name', 'cull.sort.name'],
      ]
      const allGroups = groupBy === 'none' ? null : groupPhotos(visiblePhotos, groupBy)
      let groups = allGroups
      if (allGroups) {
        let remainingSlots = limit
        groups = []
        for (const group of allGroups) {
          if (remainingSlots <= 0) break
          const take = Math.min(group.photos.length, remainingSlots)
          groups.push({ ...group, photos: group.photos.slice(0, take), total: group.photos.length })
          remainingSlots -= take
        }
      }
      const renderedPhotos = visiblePhotos.slice(0, limit)
      const remainingPhotos = Math.max(0, visiblePhotos.length - renderedPhotos.length)
      const showEmpty = visiblePhotos.length === 0
      const analyzePendingReason = !aiReady ? tr('cull.aiNotReadyTitle')
        : pending === 0 ? tr('cull.noPendingTitle')
          : (jobRunning || starting) ? tr('topbar.newBlocked') : undefined
      const analyzeAllReason = !aiReady ? tr('cull.aiNotReadyTitle')
        : !images.length ? tr('cull.noImages')
          : (jobRunning || starting) ? tr('topbar.newBlocked') : undefined

      const canEvaluate = aiReady && pending > 0 && !jobRunning && !starting
      useEffect(() => {
        if (evalMenuOpen && !canEvaluate) setEvalMenuOpen(false)
      }, [evalMenuOpen, canEvaluate])

      const modelPicker = h('label', { className: 'xtm-inline-field' },
        h('span', null, tr('cull.aiSource')),
        h('select', {
          className: 'xtm-input xtm-select-mini', value: settings.provider, 'aria-label': tr('cull.aiSource'),
          disabled: jobRunning || Boolean(starting),
          title: (jobRunning || starting) ? tr('topbar.newBlocked') : undefined,
          onChange: event => onSwitchProvider?.(event.target.value),
        }, ['local', 'openai', 'custom'].map(key => {
          const ready = providerEndpointReady(settings, key)
          const endpoint = providerEndpointLabel(settings, key)
          return h('option', { key, value: key, disabled: !ready && key !== settings.provider },
            `${providerShortLabel(key)}${endpoint ? ` · ${endpoint}` : ''}${ready ? '' : tr('ai.notConfiguredSuffix')}`)
        })))

      return h('div', { className: 'xtm-page xtm-cull' },
        jobHere ? h('div', { className: 'xtm-job-wrap' },
          h(JobProgress, { job: jobHere, onCancel: jobRunning ? onCancelJob : null }),
          jobHere.type === 'analyze' && jobHere.status === 'done' && jobHere.result?.failed > 0 ? h('button', {
            type: 'button', className: 'xtm-btn xtm-btn-small', onClick: () => onFilter('unrated'),
          }, tr('cull.viewUnrated')) : null,
          !jobRunning ? h('button', { type: 'button', className: 'xtm-iconbtn xtm-job-dismiss', onClick: onDismissJob, 'aria-label': tr('action.close') },
            h(Icon, { name: 'x', size: 16 })) : null) : null,
        aiReady ? null : h('div', { className: 'xtm-callout is-warn' },
          h('span', { className: 'xtm-callout-icon' }, h(Icon, { name: 'info', size: 18 })),
          h('div', { className: 'xtm-callout-copy' }, h('strong', null, tr('cull.aiNotReadyTitle')), h('p', null, tr('cull.aiNotReadyBody'))),
          h('button', { type: 'button', className: 'xtm-btn xtm-btn-small', onClick: onOpenAi }, h(Icon, { name: 'sliders', size: 14 }), tr('cull.aiNotReadyCta'))),
        error ? h('div', { className: 'xtm-inline-alert', role: 'alert' }, h(Icon, { name: 'alert', size: 15 }), h('span', null, error)):
          null,
        h('section', { className: `xtm-toolbar ${evalMenuOpen ? 'is-menu-open' : ''}`, 'aria-label': tr('panel.title') },
          h('div', { className: 'xtm-toolbar-row xtm-toolbar-row-main' },
            h('div', { className: 'xtm-filter-chips', role: 'group', 'aria-label': tr('cull.filterLabel') },
              filterOptions.map(([value, label, count]) => h('button', {
                key: value, type: 'button', className: `xtm-filter-chip ${filter === value ? 'is-on' : ''}`,
                'aria-pressed': filter === value, onClick: () => onFilter(value),
              }, h('span', null, label), h('b', null, String(count))))),
            h('span', { className: 'xtm-grow' }),
            h('label', { className: 'xtm-inline-field' },
              h('span', null, tr('cull.sortLabel')),
              h('select', { className: 'xtm-input xtm-select-mini', value: sort, onChange: event => onSort(event.target.value), 'aria-label': tr('cull.sortLabel') },
                sortOptions.map(([value, key]) => h('option', { key: value, value }, tr(key)))))),
          h('div', { className: 'xtm-toolbar-row xtm-toolbar-row-actions' },
            modelPicker,
            h('label', { className: 'xtm-inline-field' },
              h('span', null, tr('cull.profileLabel')),
              h('select', {
                className: 'xtm-input xtm-select-mini', value: profile, disabled: Boolean(starting) || jobRunning,
                title: (jobRunning || starting) ? tr('topbar.newBlocked') : undefined,
                onChange: event => onProfileChange(event.target.value), 'aria-label': tr('cull.profileLabel'),
              }, PROFILE_KEYS.map(key => h('option', { key, value: key }, profileLabelOf(key))))),
            h('button', {
              type: 'button', className: 'xtm-btn xtm-btn-light xtm-btn-small',
              disabled: !images.length || jobRunning || Boolean(starting),
              title: !images.length ? tr('cull.noImages')
                : (jobRunning || starting) ? tr('topbar.newBlocked') : tr('cull.startGroupHint'),
              onClick: groupSimilar,
            }, grouping ? h(Spinner, { size: 13 }) : h(Icon, { name: 'layers', size: 14 }),
            grouping ? tr('cull.startingGroup') : tr('cull.startGroup')),
            h('div', { className: 'xtm-split', ref: evalSplitRef },
              h('button', {
                type: 'button', className: 'xtm-btn xtm-btn-orange xtm-btn-small xtm-split-main',
                disabled: !canEvaluate,
                title: analyzePendingReason,
                onClick: () => analyze('pending'),
              }, starting === 'pending' || starting === 'group-analyze' ? h(Spinner, { size: 13 }) : h(Icon, { name: 'play', size: 14 }),
              starting === 'pending' || starting === 'group-analyze' ? tr('cull.starting') : tr('cull.analyzePending')),
              h('button', {
                type: 'button', className: 'xtm-btn xtm-btn-orange xtm-btn-small xtm-split-toggle',
                ref: evalToggleRef,
                disabled: !canEvaluate,
                title: !canEvaluate ? analyzePendingReason : tr('cull.evaluateMenu'),
                'aria-label': tr('cull.evaluateMenu'),
                'aria-haspopup': 'menu',
                'aria-expanded': evalMenuOpen,
                'aria-controls': evalMenuOpen ? 'xtm-eval-menu' : undefined,
                onClick: () => setEvalMenuOpen(open => !open),
                onKeyDown: event => {
                  if (event.key !== 'ArrowDown') return
                  event.preventDefault()
                  setEvalMenuOpen(true)
                },
              }, h(Icon, { name: 'down', size: 12 })),
              evalMenuOpen && canEvaluate ? h('div', {
                id: 'xtm-eval-menu', className: 'xtm-eval-menu', role: 'menu', 'aria-label': tr('cull.evaluateMenu'),
              }, h('button', {
                type: 'button', role: 'menuitem', ref: evalMenuItemRef, onClick: groupAndEvaluate,
              }, tr('cull.groupAndEvaluate'))) : null),
            h('button', {
              type: 'button', className: 'xtm-btn xtm-btn-ghost xtm-btn-small',
              disabled: !aiReady || !images.length || jobRunning || Boolean(starting),
              title: analyzeAllReason,
              onClick: () => setConfirmReanalyze(true),
            }, h(Icon, { name: 'refresh', size: 14 }), tr('cull.analyzeAll')),
            h('span', { className: 'xtm-toolbar-sep', 'aria-hidden': 'true' }),
            h('label', { className: 'xtm-inline-field' },
              h('span', null, tr('cull.groupLabel')),
              h('select', { className: 'xtm-input xtm-select-mini', value: groupBy, onChange: event => onGroupBy(event.target.value), 'aria-label': tr('cull.groupLabel') },
                h('option', { value: 'none' }, tr('cull.groupNone')),
                h('option', { value: 'similar' }, tr('cull.groupSimilar')),
                (rubric?.groupDimensions ?? []).map(item => h('option', { key: item.key, value: item.key }, groupLabel(item.key))))),
            h('span', { className: 'xtm-grow' }),
            h('button', {
              type: 'button', className: 'xtm-btn xtm-btn-small', disabled: jobRunning,
              title: jobRunning ? tr('topbar.newBlocked') : undefined,
              onClick: onExport,
            }, h(Icon, { name: 'export', size: 15 }), tr('cull.export')))),
        h('div', { className: 'xtm-cull-meta' },
          h('span', null, h('b', null, String(stats.analyzed)), ' / ', String(images.length), ' ', tr('cull.analyzedLabel')),
          pending > 0 ? h('span', null, h('b', null, String(pending)), ' ', tr('cull.pendingLabel')) : null,
          similarGroups > 0 ? h('span', null, tr('cull.groupSimilar'), ' ', h('b', null, String(similarGroups))) : null,
          stats.videos > 0 ? h('span', null, h(Icon, { name: 'video', size: 12 }), String(stats.videos), ' ', tr('cull.videoCount'), ' · ', tr('cull.videosNote')) : null,
          images.length ? h('span', { className: 'xtm-cull-hint' }, h(Icon, { name: 'eye', size: 12 }), tr('cull.reviewHint')) : null,
          h('span', { className: 'xtm-grow' }),
          h('span', { className: 'xtm-showing' }, tr('cull.filtered'), ' ', h('b', null, String(visiblePhotos.length)), ' ', tr('cull.of'), ' ', String(stats.total))),
        aiReady && stats.analyzed === 0 && images.length > 0 ? h('div', { className: 'xtm-callout is-info' },
          h('span', { className: 'xtm-callout-icon' }, h(Icon, { name: 'info', size: 18 })),
          h('p', null, tr('cull.noAnalysisHint'))) : null,
        groupBy === 'similar' && similarGroups === 0 && images.length > 0 && !grouping ? h('div', { className: 'xtm-callout is-info' },
          h('span', { className: 'xtm-callout-icon' }, h(Icon, { name: 'layers', size: 18 })),
          h('p', null, tr(session.similarGroupedAt ? 'cull.similarNone' : 'cull.similarEmpty'))) : null,
        groupBy === 'similar' && similarGroups > 0 && stats.analyzed === 0 && images.length > 0
          && !(jobHere?.type === 'analyze' && jobRunning) ? h('div', { className: 'xtm-callout is-info' },
          h('span', { className: 'xtm-callout-icon' }, h(Icon, { name: 'info', size: 18 })),
          h('p', null, tr('cull.similarAwaitingEvaluation'))) : null,
        images.length === 0 && stats.videos > 0 ? h('div', { className: 'xtm-callout is-info' },
          h('span', { className: 'xtm-callout-icon' }, h(Icon, { name: 'video', size: 18 })),
          h('p', null, tr('cull.noImages'))) : null,
        showEmpty ? h('div', { className: 'xtm-empty' },
          h('span', { className: 'xtm-empty-icon' }, h(Icon, { name: 'filter', size: 24 })),
          h('p', null, tr('cull.noFiltered')),
          filter !== 'all' ? h('button', { type: 'button', className: 'xtm-btn xtm-btn-small', onClick: () => onFilter('all') }, tr('cull.clearFilter')) : null)
          : h(React.Fragment, null,
            groups ? h('div', { className: 'xtm-groups' },
              groups.map(group => h('section', { key: group.key, className: 'xtm-group' },
                h('header', { className: 'xtm-group-head' },
                  h('h2', null, group.label),
                  h('span', { className: 'xtm-count-badge' }, group.total > group.photos.length ? `${group.photos.length} / ${group.total}` : String(group.photos.length)),
                  h('span', { className: 'xtm-group-line', 'aria-hidden': 'true' }),
                  group.best ? h('span', { className: 'xtm-group-best', title: group.best.name },
                    h(Icon, { name: 'star', size: 12 }),
                    h('span', null, `${tr('cull.groupBest')} ${group.best.name}`)) : null),
                h('div', { className: 'xtm-grid' }, group.photos.map(photo => h(PhotoCard, {
                  key: photo.id, sessionId: session.id, photo, onOpen: onOpenPhoto, showBest: groupBy === 'similar',
                })))))) : h('div', { className: 'xtm-grid' }, renderedPhotos.map(photo => h(PhotoCard, {
              key: photo.id, sessionId: session.id, photo, onOpen: onOpenPhoto, showBest: groupBy === 'similar',
            }))),
            remainingPhotos > 0 ? h('div', { className: 'xtm-loadmore' },
              h('button', { type: 'button', className: 'xtm-btn xtm-btn-small', onClick: () => setLimit(value => value + 120) },
                tr('cull.loadMore'), ` (${remainingPhotos})`)) : null),
        confirmReanalyze ? h(ConfirmDialog, {
          title: tr('cull.confirmReanalyzeTitle'), body: tr('cull.confirmReanalyzeBody'), confirmLabel: tr('cull.confirmReanalyzeAction'),
          onCancel: () => setConfirmReanalyze(false),
          onConfirm: () => { setConfirmReanalyze(false); analyze('all') },
        }) : null)
    }

    function XuantumiaoPanel() {
      const [, forceLocale] = useState(0)
      const [booted, setBooted] = useState(false)
      const [bootError, setBootError] = useState('')
      const [appState, setAppState] = useState(null)
      const [activeId, setActiveId] = useState(null)
      const [session, setSession] = useState(null)
      const [view, setView] = useState('cull')
      const [profile, setProfile] = useState('general')
      const [filter, setFilter] = useState('all')
      const [sort, setSort] = useState('overall')
      const [groupBy, setGroupBy] = useState('none')
      const [detailId, setDetailId] = useState(null)
      const [detailNavIds, setDetailNavIds] = useState(null)
      const [ingestOpen, setIngestOpen] = useState(false)
      const [exportOpen, setExportOpen] = useState(false)
      const [deleteOpen, setDeleteOpen] = useState(false)
      const [job, setJob] = useState(null)
      const [notice, setNotice] = useState(null)
      const [compact, setCompact] = useState(false)
      const [narrow, setNarrow] = useState(false)
      const rootRef = useRef(null)
      const activeIdRef = useRef(null)
      const handledJobRef = useRef(null)
      const queuedAnalyzeRef = useRef(null)
      activeIdRef.current = activeId

      useEffect(() => {
        if (!ctxRef?.locale?.subscribe) return undefined
        return ctxRef.locale.subscribe(() => forceLocale(value => value + 1))
      }, [])

      const rememberSession = useCallback((id) => {
        try {
          if (id) localStorage.setItem('xuantumiao.activeSession', id)
          else localStorage.removeItem('xuantumiao.activeSession')
        } catch {
          // localStorage can be unavailable in hardened browser contexts.
        }
      }, [])

      const refreshState = useCallback(async () => {
        const next = await api('/state')
        RUBRIC_CACHE = next.rubric
        setAppState(next)
        return next
      }, [])

      const loadSession = useCallback(async (id, nextState = null) => {
        const data = await api(`/sessions/${encodeURIComponent(id)}`)
        RUBRIC_CACHE = nextState?.rubric ?? RUBRIC_CACHE
        setSession(data)
        setActiveId(id)
        rememberSession(id)
        const settings = nextState?.settings ?? appState?.settings
        setProfile(normalizeProfile(data.lastProfile || settings?.defaultProfile))
        return data
      }, [appState?.settings, rememberSession])

      useEffect(() => {
        let alive = true
        ;(async () => {
          try {
            const state = await api('/state')
            if (!alive) return
            RUBRIC_CACHE = state.rubric
            setAppState(state)
            let stored = null
            try { stored = localStorage.getItem('xuantumiao.activeSession') } catch { stored = null }
            const running = (state.activeJobs ?? []).find(item => item.status === 'running')
            let pick = state.sessions.find(item => item.id === stored)?.id ?? state.sessions[0]?.id ?? null
            // Recover the task's own shoot first, so its progress and cancel entry
            // are visible immediately after a reload.
            if (running?.sessionId && state.sessions.some(item => item.id === running.sessionId)) pick = running.sessionId
            if (pick) {
              setActiveId(pick)
              const data = await api(`/sessions/${encodeURIComponent(pick)}`)
              if (!alive) return
              setSession(data)
              setProfile(normalizeProfile(data.lastProfile || state.settings.defaultProfile))
              rememberSession(pick)
            }
            if (running) {
              setJob(running)
              if (running.type === 'ingest') setIngestOpen(true)
              else if (running.type === 'export' && running.sessionId && pick === running.sessionId) setExportOpen(true)
            }
            setBooted(true)
          } catch (error) {
            if (alive) setBootError(error.message || String(error))
          }
        })()
        return () => { alive = false }
      }, [])

      useEffect(() => {
        const element = rootRef.current
        if (!element) return undefined
        const update = () => {
          const width = element.getBoundingClientRect().width
          setCompact(width < 880)
          setNarrow(width < 620)
        }
        update()
        if (typeof ResizeObserver === 'undefined') return undefined
        const observer = new ResizeObserver(update)
        observer.observe(element)
        return () => observer.disconnect()
      }, [booted])

      useEffect(() => {
        if (!notice) return undefined
        const timer = setTimeout(() => setNotice(null), notice.type === 'error' ? 9000 : 5000)
        return () => clearTimeout(timer)
      }, [notice])

      useEffect(() => {
        if (!job || job.status !== 'running') return undefined
        let stopped = false
        let timer = null
        const tick = async () => {
          try {
            const updated = await api(`/jobs/${encodeURIComponent(job.id)}`)
            if (stopped) return
            setJob(updated)
            if (updated.status === 'running') timer = setTimeout(tick, 650)
          } catch (error) {
            if (stopped) return
            if (error.status === 404) {
              setJob(current => current ? { ...current, status: 'failed', error: error.message } : current)
              return
            }
            timer = setTimeout(tick, 1800)
          }
        }
        timer = setTimeout(tick, 300)
        return () => { stopped = true; if (timer) clearTimeout(timer) }
      }, [job?.id, job?.status])

      useEffect(() => {
        if (!job || job.status === 'running') return
        if (handledJobRef.current === job.id) return
        handledJobRef.current = job.id
        let alive = true
        ;(async () => {
          try {
            const state = await api('/state')
            if (!alive) return
            RUBRIC_CACHE = state.rubric
            setAppState(state)
            if (job.type === 'ingest' && job.status === 'done' && job.result?.sessionId) {
              const id = job.result.sessionId
              const data = await api(`/sessions/${encodeURIComponent(id)}`)
              if (!alive) return
              setSession(data)
              setActiveId(id)
              rememberSession(id)
              setProfile(normalizeProfile(data.lastProfile || state.settings.defaultProfile))
              setFilter('all')
              setSort('overall')
              setGroupBy('none')
              setDetailId(null)
              setDetailNavIds(null)
              setView('cull')
              setNotice({ type: 'success', text: tr('toast.ingestDone') })
              return
            }
            if (job.sessionId && activeIdRef.current === job.sessionId) {
              const data = await api(`/sessions/${encodeURIComponent(job.sessionId)}`)
              if (!alive) return
              setSession(data)
              if (job.type === 'analyze') {
                setProfile(normalizeProfile(data.lastProfile || state.settings.defaultProfile))
                // A finished analysis empties the "unrated" filter; returning to
                // the whole shoot avoids a confusing blank grid.
                if (job.status === 'done') setFilter(current => current === 'unrated' ? 'all' : current)
              }
            }
            if (job.type === 'group') {
              if (!alive) return
              const queued = queuedAnalyzeRef.current
              queuedAnalyzeRef.current = null
              if (job.status === 'done' && queued) {
                try {
                  await begin(`/sessions/${encodeURIComponent(job.sessionId)}/analyze`, queued)
                } catch (error) {
                  if (alive) setNotice({ type: 'error', text: error.message || String(error) })
                }
                return
              }
            }
            if (job.status === 'done') {
              const base = tr(job.type === 'analyze' ? 'toast.analyzeDone' : job.type === 'group' ? 'toast.groupDone' : job.type === 'export' ? 'toast.exportDone' : 'toast.ingestDone')
              const text = job.type === 'analyze' && job.failed > 0
                ? `${base} ${job.failed} ${tr('cull.aiFailedCount')}`
                : base
              setNotice({ type: 'success', text })
            } else if (job.status === 'failed') {
              setNotice({ type: 'error', text: job.error || tr('toast.jobFailed') })
            }
          } catch (error) {
            if (alive) setNotice({ type: 'error', text: error.message || String(error) })
          }
        })()
        return () => { alive = false }
      }, [job?.id, job?.status, rememberSession])

      const selectSession = async (id) => {
        if (!id || id === activeIdRef.current) return
        if (job?.status === 'running') {
          setNotice({ type: 'info', text: tr('topbar.newBlocked') })
          return
        }
        if (job && job.status !== 'running') setJob(null)
        try {
          const data = await api(`/sessions/${encodeURIComponent(id)}`)
          setSession(data)
          setActiveId(id)
          rememberSession(id)
          setProfile(normalizeProfile(data.lastProfile || appState?.settings?.defaultProfile))
          setFilter('all')
          setSort('overall')
          setGroupBy('none')
          setDetailId(null)
          setDetailNavIds(null)
        } catch (error) {
          setNotice({ type: 'error', text: error.message || String(error) })
        }
      }

      const jobsBusy = job?.status === 'running'

      const openIngest = () => {
        if (jobsBusy) {
          setNotice({ type: 'info', text: tr('topbar.newBlocked') })
          return
        }
        if (job) setJob(null)
        setIngestOpen(true)
      }

      const openExport = () => {
        if (!session) return
        if (jobsBusy) {
          setNotice({ type: 'info', text: tr('topbar.newBlocked') })
          return
        }
        if (job) setJob(null)
        setExportOpen(true)
      }

      const begin = async (path, body) => {
        const next = await api(path, { method: 'POST', body })
        handledJobRef.current = null
        setJob(next)
        return next
      }
      const beginGroupJob = () => begin(`/sessions/${encodeURIComponent(session.id)}/group`, {})
      const startIngest = (payload) => {
        queuedAnalyzeRef.current = null
        return begin('/sessions/import', payload)
      }
      const startAnalyze = (payload) => {
        queuedAnalyzeRef.current = null
        return begin(`/sessions/${encodeURIComponent(session.id)}/analyze`, payload)
      }
      const startGroup = () => {
        queuedAnalyzeRef.current = null
        return beginGroupJob()
      }
      const startGroupAndAnalyze = async () => {
        queuedAnalyzeRef.current = { scope: 'pending', profile }
        try {
          return await beginGroupJob()
        } catch (error) {
          queuedAnalyzeRef.current = null
          throw error
        }
      }
      const startExport = (payload) => {
        queuedAnalyzeRef.current = null
        return begin(`/sessions/${encodeURIComponent(session.id)}/export`, payload)
      }

      const cancelJob = async () => {
        if (!job) return
        try {
          const next = await api(`/jobs/${encodeURIComponent(job.id)}/cancel`, { method: 'POST' })
          setJob(next)
        } catch (error) {
          setNotice({ type: 'error', text: error.message || String(error) })
        }
      }

      const pickDirectory = async () => {
        const service = ctxRef?.get?.('uiWorkspace')
        if (!service || typeof service.pickDirectory !== 'function') {
          setNotice({ type: 'error', text: tr('ingest.pickerUnavailable') })
          return null
        }
        try {
          return await service.pickDirectory()
        } catch (error) {
          setNotice({ type: 'error', text: error.message || String(error) })
          return null
        }
      }

      const visiblePhotos = useMemo(() => {
        if (!session) return []
        const list = session.photos.filter(photo => filter === 'all' || effectiveVerdictOf(photo) === filter)
        return sortPhotos(list, sort)
      }, [session, filter, sort])

      const detailPhoto = detailId && session ? session.photos.find(photo => photo.id === detailId) : null
      const detailPhotos = useMemo(() => {
        if (!session || !detailNavIds) return []
        return detailNavIds.map(id => session.photos.find(photo => photo.id === id)).filter(Boolean)
      }, [session, detailNavIds])

      const openPhoto = (id) => {
        setDetailId(id)
        const ids = visiblePhotos.map(photo => photo.id)
        if (!ids.includes(id)) ids.unshift(id)
        setDetailNavIds(ids)
      }

      const decide = async (photoId, verdict) => {
        if (!session) return
        try {
          const result = await api(`/sessions/${encodeURIComponent(session.id)}/decision`, {
            method: 'POST', body: { photoId, decision: verdict },
          })
          setSession(previous => previous ? {
            ...previous,
            photos: previous.photos.map(photo => photo.id === result.photo.id ? { ...photo, ...result.photo } : photo),
            stats: result.stats,
            updatedAt: new Date().toISOString(),
          } : previous)
        } catch (error) {
          setNotice({ type: 'error', text: error.message || String(error) })
        }
      }

      const saveSettings = async (payload) => {
        const result = await api('/settings', { method: 'POST', body: payload })
        setAppState(previous => previous ? { ...previous, settings: result.settings } : previous)
        return result.settings
      }
      const testSettings = () => api('/settings/test', { method: 'POST' })

      const switchProvider = async (provider) => {
        if (!provider || provider === appState?.settings?.provider) return
        if (job?.status === 'running') {
          setNotice({ type: 'info', text: tr('topbar.newBlocked') })
          return
        }
        try {
          const result = await api('/settings', { method: 'POST', body: { provider } })
          setAppState(previous => previous ? { ...previous, settings: result.settings } : previous)
          setNotice({ type: 'success', text: `${tr('toast.providerSwitched')}${providerLabel(provider)}` })
        } catch (error) {
          setNotice({ type: 'error', text: error.message || String(error) })
        }
      }

      const confirmDelete = async () => {
        if (!activeIdRef.current) return
        try {
          await api(`/sessions/${encodeURIComponent(activeIdRef.current)}`, { method: 'DELETE' })
          const state = await api('/state')
          RUBRIC_CACHE = state.rubric
          setAppState(state)
          setDeleteOpen(false)
          setDetailId(null)
          setDetailNavIds(null)
          if (job && job.sessionId === activeIdRef.current) setJob(null)
          const next = state.sessions[0]
          if (next) {
            const data = await api(`/sessions/${encodeURIComponent(next.id)}`)
            setSession(data)
            setActiveId(next.id)
            rememberSession(next.id)
            setProfile(normalizeProfile(data.lastProfile || state.settings.defaultProfile))
          } else {
            setSession(null)
            setActiveId(null)
            rememberSession(null)
          }
          setFilter('all')
          setSort('overall')
          setGroupBy('none')
          setView('cull')
          setNotice({ type: 'success', text: tr('toast.sessionDeleted') })
        } catch (error) {
          setDeleteOpen(false)
          setNotice({ type: 'error', text: error.message || String(error) })
        }
      }

      const finishIngest = (id) => {
        const current = job
        setIngestOpen(false)
        if (current?.type === 'ingest') setJob(null)
        if (id && activeIdRef.current !== id) {
          selectSession(id)
        } else {
          setView('cull')
        }
      }

      if (bootError) {
        return h('div', { className: 'xtm-root xtm-boot' },
          h('div', { className: 'xtm-boot-card' },
            h('span', { className: 'xtm-boot-mark' }, h(ApertureGlyph, { size: 38 })),
            h('h1', null, tr('bootError.title')),
            h('p', null, bootError),
            h('button', { type: 'button', className: 'xtm-btn xtm-btn-primary', onClick: () => window.location.reload() },
              h(Icon, { name: 'refresh', size: 15 }), tr('bootError.retry'))))
      }
      if (!booted) {
        return h('div', { className: 'xtm-root xtm-boot' },
          h('div', { className: 'xtm-boot-card' },
            h('span', { className: 'xtm-boot-mark' }, h(ApertureGlyph, { size: 38 })),
            h(Spinner, { size: 20 }),
            h('p', null, tr('loading.text'))))
      }

      const settings = appState.settings
      const rubric = appState.rubric
      const sessions = appState.sessions
      const navItems = [
        ['cull', 'nav.cull'],
        ['rubric', 'nav.rubric'],
        ['ai', 'nav.ai'],
      ]
      const activeSessionSummary = sessions.find(item => item.id === activeId)
      const currentId = activeId || null
      const detailForNav = detailPhoto

      return h('div', {
        ref: rootRef, className: `xtm-root ${compact ? 'is-compact' : ''} ${narrow ? 'is-narrow' : ''}`,
      },
      h('style', null, CLIENT_CSS),
      h('header', { className: 'xtm-header' },
        h('div', { className: 'xtm-topbar' },
          h('div', { className: 'xtm-brand' },
            h('span', { className: 'xtm-brand-mark' }, h(ApertureGlyph, { size: 28 })),
            h('span', { className: 'xtm-brand-copy' }, h('strong', null, tr('brand.name')), h('small', null, tr('brand.tagline')))),
          sessions.length ? h('div', { className: 'xtm-session-switch' },
            h('label', { className: 'xtm-session-select-wrap' },
              h('span', { className: 'xtm-visually-hidden' }, tr('topbar.sessionLabel')),
              h('select', {
                className: 'xtm-session-select', value: currentId ?? '', disabled: jobsBusy,
                'aria-label': tr('topbar.sessionLabel'), onChange: event => selectSession(event.target.value),
              }, sessions.map(item => h('option', { key: item.id, value: item.id }, item.title))),
              h(Icon, { name: 'down', size: 14 })),
            h('button', {
              type: 'button', className: 'xtm-iconbtn xtm-session-delete', disabled: jobsBusy || !activeSessionSummary,
              onClick: () => setDeleteOpen(true), 'aria-label': tr('topbar.deleteSession'), title: tr('topbar.deleteSession'),
            }, h(Icon, { name: 'trash', size: 16 }))) : h('span', { className: 'xtm-no-session' }, tr('topbar.noSession')),
          h('span', { className: 'xtm-grow' }),
          jobsBusy ? h('button', {
            type: 'button', className: 'xtm-topbar-job', onClick: () => setView('cull'),
            title: tr('topbar.showJob'), 'aria-label': tr('topbar.showJob'),
          }, h(Spinner, { size: 13 }), tr('topbar.jobRunning')) : null,
          h('button', {
            type: 'button', className: `xtm-ai-pill ${settings.aiReady ? 'is-ready' : 'is-waiting'}`,
            onClick: () => setView('ai'), 'aria-label': `${settings.aiReady ? tr('topbar.aiReady') : tr('topbar.aiNotReady')}`,
            title: settings.aiReady ? tr('topbar.aiReady') : tr('topbar.aiNotReady'),
          }, h('i', { 'aria-hidden': 'true' }), h('span', null, settings.aiReady ? tr('topbar.aiReady') : tr('topbar.aiNotReady'))),
          h('button', {
            type: 'button', className: 'xtm-btn xtm-btn-small xtm-new-session', onClick: openIngest,
            disabled: jobsBusy, title: jobsBusy ? tr('topbar.newBlocked') : undefined,
          }, h(Icon, { name: 'plus', size: 16 }), tr('topbar.newSession'))),
        h('div', { className: 'xtm-navbar' },
          h('nav', { className: 'xtm-nav', 'aria-label': tr('panel.title') },
            navItems.map(([key, label]) => h('button', {
              key, type: 'button', className: `xtm-tab ${view === key ? 'is-on' : ''}`,
              'aria-current': view === key ? 'page' : undefined, onClick: () => setView(key),
            }, tr(label)))),
          h('span', { className: 'xtm-grow' }),
          session ? h('span', { className: 'xtm-nav-meta' },
            h(Icon, { name: 'folder', size: 13 }), h('span', { className: 'xtm-nav-path', title: session.libraryRoot }, session.libraryRoot)) : null)),
      h('main', { className: 'xtm-content' },
        view === 'cull'
          ? session
            ? h(CullView, {
              session, settings, rubric, profile, onProfileChange: setProfile,
              filter, onFilter: setFilter, sort, onSort: setSort, groupBy, onGroupBy: setGroupBy,
              visiblePhotos, job, onAnalyze: startAnalyze, onGroup: startGroup, onGroupAndAnalyze: startGroupAndAnalyze, onExport: openExport, onOpenAi: () => setView('ai'),
              onOpenPhoto: openPhoto, onCancelJob: cancelJob, onDismissJob: () => setJob(null),
              onSwitchProvider: switchProvider,
            })
            : h(Welcome, {
              busy: jobsBusy, onImport: openIngest, onOpenAi: () => setView('ai'),
            })
          : view === 'rubric'
            ? h(RubricView, { rubric, profile, onProfileChange: setProfile, disabled: jobsBusy })
            : null,
        h('div', { className: 'xtm-ai-host', hidden: view !== 'ai' },
          h(AiView, { settings, rubric, onSave: saveSettings, onTest: testSettings, currentProvider: settings.provider }))),
      ingestOpen ? h(IngestModal, {
        job, onClose: () => { setIngestOpen(false); if (job?.type === 'ingest' && job.status !== 'running') setJob(null) },
        onStart: startIngest, onClearJob: () => setJob(null), onCancelJob: cancelJob,
        onEnter: finishIngest, pickDirectory,
      }) : null,
      exportOpen && session ? h(ExportModal, {
        session, initialGroupBy: groupBy, visiblePhotos, job,
        onClose: () => { setExportOpen(false); if (job && job.status !== 'running') setJob(null) },
        onStart: startExport, onClearJob: () => setJob(null), onCancelJob: cancelJob,
        pickDirectory, onDone: () => { setExportOpen(false); if (job && job.status !== 'running') setJob(null) },
      }) : null,
      deleteOpen && session ? h(ConfirmDialog, {
        title: tr('confirm.deleteTitle'), body: tr('confirm.deleteBody'), confirmLabel: tr('confirm.deleteAction'),
        onCancel: () => setDeleteOpen(false), onConfirm: confirmDelete,
      }) : null,
      detailForNav ? h(PhotoDetail, {
        sessionId: session.id, photo: detailForNav, photos: detailPhotos.length ? detailPhotos : [detailForNav],
        onClose: () => { setDetailId(null); setDetailNavIds(null) }, onNavigate: setDetailId, onDecide: decide,
      }) : null,
      h(Toast, { notice, onClose: () => setNotice(null) }))
    }

    const CLIENT_CSS = `
.xtm-root {
  --xtm-ink: var(--dsw-alias-label-primary);
  --xtm-ink-2: var(--dsw-alias-label-secondary);
  --xtm-ink-3: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary));
  --xtm-bg: var(--dsw-alias-bg-base);
  --xtm-bg-1: var(--dsw-alias-bg-layer-1);
  --xtm-bg-2: var(--dsw-alias-bg-layer-2);
  --xtm-bg-overlay: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1));
  --xtm-line: var(--dsw-alias-border-l2);
  --xtm-line-soft: var(--dsw-alias-border-l1);
  --xtm-brand: var(--dsw-alias-brand-primary);
  --xtm-brand-btn: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
  --xtm-brand-hover: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
  --xtm-on-brand: var(--dsw-alias-label-primary-inverted, var(--dsw-alias-bg-base));
  --xtm-hover: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--xtm-ink) 6%, transparent));
  --xtm-active: var(--dsw-alias-interactive-bg-active, color-mix(in srgb, var(--xtm-ink) 10%, transparent));
  --xtm-success: var(--dsw-alias-state-success-primary);
  --xtm-warn: var(--dsw-alias-state-warn-primary);
  --xtm-error: var(--dsw-alias-state-error-primary);
  --xtm-idle: var(--dsw-alias-state-idle-primary);
  --xtm-link: var(--dsw-alias-link, var(--dsw-alias-brand-primary));
  --xtm-soft-brand: color-mix(in srgb, var(--xtm-brand) 10%, transparent);
  --xtm-soft-warn: color-mix(in srgb, var(--xtm-warn) 10%, transparent);
  --xtm-soft-error: color-mix(in srgb, var(--xtm-error) 10%, transparent);
  --xtm-soft-success: color-mix(in srgb, var(--xtm-success) 10%, transparent);
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: var(--xtm-bg);
  color: var(--xtm-ink);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.xtm-root *, .xtm-root *::before, .xtm-root *::after { box-sizing: border-box; }
.xtm-root button, .xtm-root input, .xtm-root select, .xtm-root textarea { font: inherit; color: inherit; }
.xtm-root button { -webkit-tap-highlight-color: transparent; }
.xtm-root h1, .xtm-root h2, .xtm-root h3, .xtm-root p { margin: 0; }
.xtm-root a { color: var(--xtm-link); }
.xtm-root :focus-visible { outline: 2px solid var(--xtm-brand); outline-offset: 2px; }
.xtm-root ::selection { background: color-mix(in srgb, var(--xtm-brand) 24%, transparent); }

.xtm-grow { flex: 1; min-width: 0; }
.xtm-ai-host { min-width: 0; }
.xtm-visually-hidden { position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.xtm-aperture { display: block; }
.xtm-panel-icon { color: inherit; }

/* Header and navigation */
.xtm-header { flex: none; position: relative; z-index: 20; border-bottom: 1px solid var(--xtm-line-soft); background: var(--xtm-bg); }
.xtm-topbar { display: flex; align-items: center; gap: 8px; min-height: 50px; padding: 9px 20px 6px; }
.xtm-brand { display: flex; align-items: center; gap: 9px; min-width: 0; margin-right: 6px; }
.xtm-brand-mark { flex: none; display: grid; place-items: center; width: 30px; height: 30px; border: 1px solid var(--xtm-line-soft); border-radius: 6px; background: var(--xtm-bg-1); color: var(--xtm-ink); }
.xtm-brand-copy { display: flex; flex-direction: column; gap: 0; min-width: 0; line-height: 1.15; }
.xtm-brand-copy strong { font-size: 14px; font-weight: 620; letter-spacing: .01em; white-space: nowrap; }
.xtm-brand-copy small { font-size: 11px; color: var(--xtm-ink-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.xtm-no-session { font-size: 12px; color: var(--xtm-ink-3); white-space: nowrap; }
.xtm-session-switch { display: flex; align-items: center; min-width: 0; border: 1px solid var(--xtm-line-soft); border-radius: 5px; background: var(--xtm-bg-1); }
.xtm-session-select-wrap { position: relative; display: flex; align-items: center; min-width: 0; }
.xtm-session-select { appearance: none; -webkit-appearance: none; height: 28px; max-width: min(30vw, 280px); padding: 0 24px 0 9px; border: 0; border-radius: 4px; background: transparent; color: var(--xtm-ink); font-size: 12px; font-weight: 550; text-overflow: ellipsis; cursor: pointer; outline: none; }
.xtm-session-select:focus-visible { outline: 2px solid var(--xtm-brand); outline-offset: -2px; }
.xtm-session-select-wrap > svg { position: absolute; right: 7px; color: var(--xtm-ink-3); pointer-events: none; }
.xtm-session-delete { width: 28px; height: 28px; border-left: 1px solid var(--xtm-line-soft); border-radius: 0 4px 4px 0; }
.xtm-topbar-job { display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 7px; border: 0; border-radius: 4px; background: transparent; color: var(--xtm-ink-2); font-size: 11.5px; white-space: nowrap; cursor: pointer; }
.xtm-topbar-job:hover { background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-ai-pill { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 7px; border: 0; border-radius: 4px; background: transparent; color: var(--xtm-ink-3); font-size: 11.5px; cursor: pointer; white-space: nowrap; }
.xtm-ai-pill:hover { background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-ai-pill i { width: 6px; height: 6px; border-radius: 50%; background: var(--xtm-idle); flex: none; }
.xtm-ai-pill.is-ready i { background: var(--xtm-success); }
.xtm-navbar { display: flex; align-items: stretch; gap: 8px; min-height: 35px; padding: 0 20px; }
.xtm-nav { display: flex; align-items: stretch; gap: 2px; min-width: 0; }
.xtm-tab { position: relative; display: inline-flex; align-items: center; height: 35px; padding: 0 10px; border: 0; border-radius: 0; background: transparent; color: var(--xtm-ink-3); font-size: 12.5px; font-weight: 550; cursor: pointer; white-space: nowrap; }
.xtm-tab:hover { color: var(--xtm-ink); }
.xtm-tab.is-on { color: var(--xtm-ink); }
.xtm-tab.is-on::after { content: ''; position: absolute; left: 8px; right: 8px; bottom: -1px; height: 2px; background: var(--xtm-brand); }
.xtm-nav-meta { display: flex; align-items: center; gap: 5px; min-width: 0; max-width: 46%; color: var(--xtm-ink-3); font-size: 11.5px; }
.xtm-nav-meta svg { flex: none; }
.xtm-nav-path { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: rtl; text-align: left; }

/* Page shell */
.xtm-content { flex: 1; min-height: 0; overflow: auto; position: relative; }
.xtm-page { width: 100%; max-width: 1360px; margin: 0 auto; padding: 22px 24px 44px; display: flex; flex-direction: column; gap: 14px; }
.xtm-cull { max-width: 1480px; }
.xtm-rubric { max-width: 1240px; }
.xtm-ai { max-width: 1040px; }
.xtm-home { max-width: 1120px; padding-top: 26px; padding-bottom: 48px; gap: 20px; }
.xtm-view-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; }
.xtm-view-head h1, .xtm-home-copy h1 { font-size: 24px; font-weight: 620; line-height: 1.25; letter-spacing: -.01em; }
.xtm-lead { max-width: 78ch; margin-top: 6px; color: var(--xtm-ink-2); font-size: 13px; line-height: 1.65; }
.xtm-source-link { flex: none; margin-top: 2px; }

/* Buttons and small controls */
.xtm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 32px; padding: 0 12px; border: 1px solid var(--xtm-line); border-radius: 5px; background: var(--xtm-bg-1); color: var(--xtm-ink); font-size: 12.5px; font-weight: 550; line-height: 1; text-decoration: none; white-space: nowrap; cursor: pointer; transition: background .12s, border-color .12s, color .12s; }
.xtm-btn:hover:not(:disabled) { background: var(--xtm-hover); border-color: color-mix(in srgb, var(--xtm-line) 65%, var(--xtm-ink-3)); }
.xtm-btn:disabled { opacity: .45; cursor: not-allowed; }
.xtm-btn-primary { border-color: transparent; background: var(--xtm-brand-btn); color: var(--xtm-on-brand); }
.xtm-btn-primary:hover:not(:disabled) { border-color: transparent; background: var(--xtm-brand-hover); color: var(--xtm-on-brand); }
.xtm-btn-light { border-color: #aac8e8; background: #e7f1ff; color: #000; }
.xtm-btn-light:hover:not(:disabled) { border-color: #8fb4dd; background: #d8e8ff; color: #000; }
.xtm-btn-light:active:not(:disabled) { border-color: #7da6d4; background: #c5daf6; color: #000; }
.xtm-btn-orange { border-color: #d3953e; background: #f2b65f; color: #000; }
.xtm-btn-orange:hover:not(:disabled) { border-color: #c4872f; background: #eaa84a; color: #000; }
.xtm-btn-orange:active:not(:disabled) { border-color: #b57a25; background: #dd9938; color: #000; }
.xtm-btn-danger { border-color: transparent; background: var(--xtm-error); color: var(--xtm-on-brand); }
.xtm-btn-danger:hover:not(:disabled) { border-color: transparent; background: color-mix(in srgb, var(--xtm-error) 85%, var(--xtm-ink)); color: var(--xtm-on-brand); }
.xtm-btn-ghost { border-color: transparent; background: transparent; color: var(--xtm-ink-2); }
.xtm-btn-ghost:hover:not(:disabled) { border-color: transparent; background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-btn-small { height: 30px; padding: 0 10px; font-size: 12px; gap: 5px; }
.xtm-split { position: relative; display: inline-flex; align-items: stretch; }
.xtm-split-main { border-top-right-radius: 0; border-bottom-right-radius: 0; }
.xtm-split-toggle { width: 26px; padding: 0; border-top-left-radius: 0; border-bottom-left-radius: 0; border-left-color: color-mix(in srgb, #000 18%, #d3953e); }
.xtm-split-toggle[aria-expanded="true"] { border-color: #b57a25; background: #dd9938; color: #000; }
.xtm-eval-menu { position: absolute; top: calc(100% + 4px); right: 0; z-index: 60; display: flex; flex-direction: column; min-width: 200px; max-width: calc(100vw - 24px); padding: 4px; border: 1px solid var(--xtm-line); border-radius: 5px; background: var(--xtm-bg-1); box-shadow: 0 12px 30px -20px color-mix(in srgb, var(--xtm-ink) 55%, transparent); }
.xtm-eval-menu button { display: flex; align-items: center; width: 100%; padding: 8px 9px; border: 0; border-radius: 3px; background: transparent; color: var(--xtm-ink); font: inherit; font-size: 12px; line-height: 1.4; text-align: left; white-space: nowrap; cursor: pointer; }
.xtm-eval-menu button:hover:not(:disabled) { background: var(--xtm-hover); }
.xtm-eval-menu button:disabled { opacity: .45; cursor: not-allowed; }
.xtm-btn-large { height: 36px; padding: 0 14px; font-size: 13px; }
.xtm-iconbtn { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 30px; height: 30px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--xtm-ink-2); cursor: pointer; transition: background .12s, color .12s; }
.xtm-iconbtn:hover:not(:disabled) { background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-iconbtn:disabled { opacity: .4; cursor: not-allowed; }
.xtm-spinner { display: inline-block; flex: none; border: 1.8px solid currentColor; border-right-color: transparent; border-radius: 50%; opacity: .8; animation: xtm-spin .72s linear infinite; }

/* Panels, labels, chips */
.xtm-panel { display: flex; flex-direction: column; gap: 10px; padding: 16px; border: 1px solid var(--xtm-line-soft); border-radius: 6px; background: var(--xtm-bg-1); }
.xtm-panel h2 { display: flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 620; line-height: 1.4; }
.xtm-panel p { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.65; }
.xtm-panel-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.xtm-panel-head > div { display: flex; flex-direction: column; gap: 3px; }
.xtm-panel-head p { color: var(--xtm-ink-3); font-size: 12px; }
.xtm-count-badge { display: inline-flex; align-items: center; justify-content: center; flex: none; min-width: 22px; height: 20px; padding: 0 6px; border-radius: 4px; background: var(--xtm-bg-2); color: var(--xtm-ink-2); font-size: 11.5px; font-weight: 550; font-variant-numeric: tabular-nums; white-space: nowrap; }
.xtm-chip-wrap { display: flex; flex-wrap: wrap; gap: 4px; }
.xtm-chip { display: inline-flex; align-items: center; gap: 4px; min-height: 20px; padding: 1px 7px; border: 1px solid transparent; border-radius: 3px; background: var(--xtm-bg-2); color: var(--xtm-ink-2); font-size: 11.5px; line-height: 1.45; white-space: nowrap; }
.xtm-chip.is-soft { background: var(--xtm-soft-brand); color: var(--xtm-ink-2); }
.xtm-chip.is-danger { background: var(--xtm-soft-error); color: var(--xtm-error); }
.xtm-chip.is-warn { background: var(--xtm-soft-warn); color: color-mix(in srgb, var(--xtm-warn) 82%, var(--xtm-ink)); }
.xtm-chip.is-muted { opacity: .68; }
.xtm-chip.is-danger, .xtm-chip.is-warn { border-radius: 3px; white-space: normal; }
.xtm-source-note, .xtm-rubric-note { display: flex; align-items: flex-start; gap: 6px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.6; }
.xtm-source-note svg, .xtm-rubric-note svg { flex: none; margin-top: 2px; }
.xtm-notes { display: flex; flex-direction: column; gap: 5px; padding-top: 10px; border-top: 1px solid var(--xtm-line-soft); }

/* Home / shoot list */
.xtm-home-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; }
.xtm-home-copy { min-width: 0; }
.xtm-home-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.xtm-onboarding { display: flex; flex-direction: column; gap: 6px; }
.xtm-onboarding h2 { font-size: 14px; font-weight: 620; }
.xtm-onboarding > p { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.65; }
.xtm-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 12px 0 0; padding: 0; list-style: none; border-top: 1px solid var(--xtm-line-soft); border-bottom: 1px solid var(--xtm-line-soft); }
.xtm-flow-step { display: flex; align-items: flex-start; gap: 10px; padding: 14px 16px; border-left: 1px solid var(--xtm-line-soft); }
.xtm-flow-step:first-child { border-left: 0; padding-left: 0; }
.xtm-flow-number { flex: none; color: var(--xtm-ink-3); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; line-height: 20px; }
.xtm-flow-step h3 { font-size: 13px; font-weight: 600; line-height: 1.45; }
.xtm-flow-step p { margin-top: 2px; color: var(--xtm-ink-2); font-size: 12px; line-height: 1.65; }

/* Rubric */
.xtm-profile-panel { gap: 8px; }
.xtm-verdict-panel, .xtm-category-panel { gap: 8px; }
.xtm-profile-tabs { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
.xtm-profile-tab { display: inline-flex; align-items: center; height: 30px; padding: 0 9px; border: 1px solid transparent; border-radius: 4px; background: transparent; color: var(--xtm-ink-2); font-size: 12px; font-weight: 550; cursor: pointer; transition: background .12s, color .12s, border-color .12s; }
.xtm-profile-tab:hover { background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-profile-tab.is-on { border-color: var(--xtm-line-soft); background: var(--xtm-bg-2); color: var(--xtm-ink); }
.xtm-profile-tab:disabled { opacity: .5; cursor: not-allowed; }
.xtm-profile-desc { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.65; }
.xtm-rubric-grid { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr); gap: 12px; }
.xtm-rules-panel { gap: 8px; }
.xtm-rule-list { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.xtm-rule-list li { display: flex; align-items: baseline; gap: 10px; padding: 9px 0; border-top: 1px solid var(--xtm-line-soft); color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.6; }
.xtm-rule-list li b { flex: none; min-width: 74px; font-size: 15px; font-weight: 550; font-variant-numeric: tabular-nums; }
.xtm-rule-list li.is-pick b { color: var(--xtm-success); }
.xtm-rule-list li.is-maybe b { color: color-mix(in srgb, var(--xtm-warn) 80%, var(--xtm-ink)); }
.xtm-rule-list li.is-reject b { color: var(--xtm-error); }
.xtm-gate-box { display: flex; flex-direction: column; gap: 6px; margin-top: 2px; padding: 11px 12px; border: 1px solid var(--xtm-line-soft); border-left: 3px solid var(--xtm-error); border-radius: 4px; background: var(--xtm-bg-1); }
.xtm-gate-box strong { display: flex; align-items: center; gap: 6px; color: var(--xtm-error); font-size: 12.5px; font-weight: 600; }
.xtm-gate-box p { color: var(--xtm-ink-2); font-size: 12px; line-height: 1.6; }
.xtm-gate-chips { display: flex; flex-wrap: wrap; gap: 4px; }
.xtm-gate-intent { color: var(--xtm-ink-3) !important; font-size: 11.5px !important; }
.xtm-verdict-legend { display: flex; flex-direction: column; }
.xtm-verdict-row { display: flex; align-items: center; gap: 8px; padding: 9px 0; border-top: 1px solid var(--xtm-line-soft); font-size: 12.5px; }
.xtm-verdict-row:first-child { border-top: 0; }
.xtm-verdict-row strong { min-width: 62px; font-weight: 600; }
.xtm-verdict-row > span:last-child { color: var(--xtm-ink-3); font-variant-numeric: tabular-nums; }
.xtm-verdict-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--xtm-idle); flex: none; }
.xtm-verdict-row.is-pick .xtm-verdict-dot { background: var(--xtm-success); }
.xtm-verdict-row.is-maybe .xtm-verdict-dot { background: var(--xtm-warn); }
.xtm-verdict-row.is-reject .xtm-verdict-dot { background: var(--xtm-error); }
.xtm-layers { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px; align-items: stretch; }
.xtm-layer-card { display: flex; flex-direction: column; gap: 12px; min-width: 0; padding: 16px; border: 1px solid var(--xtm-line-soft); border-radius: 6px; background: var(--xtm-bg-1); }
.xtm-layer-head { display: flex; align-items: flex-start; gap: 8px; }
.xtm-layer-head > div { flex: 1; min-width: 0; }
.xtm-layer-head h2 { font-size: 14px; font-weight: 620; }
.xtm-layer-head p { margin-top: 3px; color: var(--xtm-ink-3); font-size: 12px; line-height: 1.6; }
.xtm-dim-list { display: flex; flex-direction: column; }
.xtm-dim { padding: 10px 0; border-top: 1px solid var(--xtm-line-soft); }
.xtm-dim-head { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 8px; }
.xtm-dim-head strong { font-size: 12.5px; font-weight: 600; }
.xtm-dim-weight { color: var(--xtm-ink-2); font-size: 11.5px; font-weight: 550; font-variant-numeric: tabular-nums; }
.xtm-dim-gate { margin-left: auto; padding: 1px 5px; border-radius: 3px; background: var(--xtm-soft-error); color: var(--xtm-error); font-size: 10.5px; line-height: 1.5; white-space: nowrap; }
.xtm-dim p { margin-top: 3px; color: var(--xtm-ink-3); font-size: 12px; line-height: 1.65; }
.xtm-category-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; }
.xtm-category-group { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding-top: 10px; border-top: 1px solid var(--xtm-line-soft); }
.xtm-category-group strong { font-size: 12px; font-weight: 600; }

/* Model settings */
.xtm-model-summary { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; padding: 9px 0; border-top: 1px solid var(--xtm-line-soft); border-bottom: 1px solid var(--xtm-line-soft); color: var(--xtm-ink-3); font-size: 12px; }
.xtm-status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--xtm-idle); flex: none; }
.xtm-status-dot.is-ready { background: var(--xtm-success); }
.xtm-model-summary-label { font-size: 11.5px; color: var(--xtm-ink-3); }
.xtm-model-summary strong { color: var(--xtm-ink); font-size: 12px; font-weight: 600; }
.xtm-model-summary-model { max-width: 42ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--xtm-ink-3); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; }
.xtm-model-summary-state { margin-left: auto; color: var(--xtm-ink-3); font-size: 11.5px; white-space: nowrap; }
.xtm-ai-form { gap: 0; padding: 0; overflow: clip; }
.xtm-form-section { display: flex; flex-direction: column; gap: 12px; padding: 18px; border-bottom: 1px solid var(--xtm-line-soft); }
.xtm-form-section-last { border-bottom: 0; }
.xtm-provider-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 8px; }
.xtm-provider-card { position: relative; display: flex; align-items: flex-start; gap: 9px; min-width: 0; padding: 11px; border: 1px solid var(--xtm-line-soft); border-radius: 5px; background: var(--xtm-bg); color: var(--xtm-ink); text-align: left; cursor: pointer; transition: border-color .12s, background .12s; }
.xtm-provider-card:hover { border-color: var(--xtm-line); background: var(--xtm-bg-1); }
.xtm-provider-card.is-on { border-color: color-mix(in srgb, var(--xtm-brand) 58%, var(--xtm-line)); background: var(--xtm-bg-1); }
.xtm-provider-copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-right: 18px; }
.xtm-provider-copy strong { font-size: 12.5px; font-weight: 600; line-height: 1.4; }
.xtm-provider-copy small { color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.55; }
.xtm-radio-dot { position: relative; flex: none; display: inline-block; width: 14px; height: 14px; border: 1.5px solid var(--xtm-line); border-radius: 50%; background: transparent; }
.xtm-provider-card > .xtm-radio-dot { position: absolute; right: 10px; top: 10px; }
.xtm-provider-card.is-on .xtm-radio-dot, .xtm-range-card.is-on .xtm-radio-dot { border-color: var(--xtm-brand); }
.xtm-provider-card.is-on .xtm-radio-dot::after, .xtm-range-card.is-on .xtm-radio-dot::after { content: ''; position: absolute; inset: 3px; border-radius: 50%; background: var(--xtm-brand); }
.xtm-field-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 14px; }
.xtm-field-grid-tight { margin-top: 12px; }
.xtm-field-wide { grid-column: 1 / -1; }
.xtm-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.xtm-label { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 7px; color: var(--xtm-ink-2); font-size: 12px; font-weight: 600; line-height: 1.4; }
.xtm-label em { color: var(--xtm-ink-3); font-size: 11px; font-style: normal; font-weight: 400; }
.xtm-field small { color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.5; }
.xtm-warn-text { display: flex; align-items: flex-start; gap: 5px; color: color-mix(in srgb, var(--xtm-warn) 78%, var(--xtm-ink)) !important; font-size: 11px; line-height: 1.55; }
.xtm-warn-text svg { flex: none; margin-top: 2px; }
.xtm-input { width: 100%; height: 32px; min-width: 0; padding: 0 9px; border: 1px solid var(--xtm-line); border-radius: 5px; background: var(--xtm-bg); color: var(--xtm-ink); font-size: 12.5px; line-height: 1.4; outline: none; transition: border-color .12s; }
.xtm-input:hover:not(:disabled) { border-color: color-mix(in srgb, var(--xtm-line) 55%, var(--xtm-ink-3)); }
.xtm-input:focus { border-color: var(--xtm-brand); }
.xtm-input::placeholder { color: var(--xtm-ink-3); opacity: .72; }
.xtm-input:disabled { opacity: .5; cursor: not-allowed; }
select.xtm-input { padding-right: 6px; cursor: pointer; }
input[type="number"].xtm-input { font-variant-numeric: tabular-nums; }
.xtm-select-mini { width: auto; max-width: 200px; height: 30px; padding: 0 6px; border-radius: 4px; font-size: 12px; }
.xtm-check { display: inline-flex; align-items: center; gap: 6px; color: var(--xtm-ink-2); font-size: 11.5px; line-height: 1.5; cursor: pointer; }
.xtm-check input { width: 14px; height: 14px; margin: 0; accent-color: var(--xtm-brand); flex: none; }
.xtm-options { padding-top: 10px; border-top: 1px solid var(--xtm-line-soft); }
.xtm-options summary { display: flex; align-items: center; gap: 6px; color: var(--xtm-ink-2); font-size: 12px; font-weight: 550; cursor: pointer; list-style: none; }
.xtm-options summary::-webkit-details-marker { display: none; }
.xtm-options summary::after { content: '+'; margin-left: auto; color: var(--xtm-ink-3); font-weight: 400; font-size: 14px; line-height: 1; }
.xtm-options[open] summary::after { content: '–'; }
.xtm-code-details { display: flex; flex-direction: column; gap: 8px; }
.xtm-code-desc { color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.6; }
.xtm-code { margin: 0; padding: 12px; overflow: auto; border: 1px solid var(--xtm-line-soft); border-radius: 4px; background: var(--xtm-bg-2); color: var(--xtm-ink-2); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; line-height: 1.6; white-space: pre; tab-size: 2; }
.xtm-ai-form-foot { position: sticky; bottom: 0; z-index: 2; display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 12px 18px; border-top: 1px solid var(--xtm-line-soft); background: var(--xtm-bg-1); }
.xtm-ai-form-status { min-width: 0; flex: 1 1 200px; }
.xtm-inline-status { display: inline-flex; align-items: flex-start; gap: 5px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.5; }
.xtm-inline-status svg { flex: none; margin-top: 2px; }
.xtm-inline-status.is-success { color: color-mix(in srgb, var(--xtm-success) 82%, var(--xtm-ink)); }
.xtm-inline-status.is-error { color: var(--xtm-error); }
.xtm-inline-alert { display: flex; align-items: flex-start; gap: 7px; padding: 9px 11px; border: 1px solid var(--xtm-line-soft); border-left: 3px solid var(--xtm-error); border-radius: 4px; background: var(--xtm-bg-1); color: var(--xtm-ink); font-size: 12px; line-height: 1.55; }
.xtm-inline-alert svg { flex: none; margin-top: 2px; color: var(--xtm-error); }
.xtm-privacy-notes p { margin-top: 8px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.65; }
.xtm-soft-warning { display: flex; align-items: flex-start; gap: 8px; padding: 10px 12px; border: 1px solid var(--xtm-line-soft); border-left: 3px solid var(--xtm-warn); border-radius: 4px; background: var(--xtm-bg-1); color: var(--xtm-ink-2); font-size: 12px; line-height: 1.6; }
.xtm-soft-warning svg { flex: none; margin-top: 2px; color: color-mix(in srgb, var(--xtm-warn) 82%, var(--xtm-ink)); }
.xtm-soft-warning strong { display: block; color: var(--xtm-ink); font-size: 12px; font-weight: 600; }
.xtm-soft-warning p { margin-top: 2px; }

/* Callouts */
.xtm-callout { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; padding: 10px 12px; border: 1px solid var(--xtm-line-soft); border-left: 3px solid var(--xtm-line); border-radius: 4px; background: var(--xtm-bg-1); color: var(--xtm-ink-2); font-size: 12px; line-height: 1.55; }
.xtm-callout.is-warn { border-left-color: var(--xtm-warn); }
.xtm-callout.is-info { border-left-color: var(--xtm-brand); }
.xtm-callout-icon { flex: none; display: grid; place-items: center; width: 20px; height: 20px; background: transparent; color: var(--xtm-ink-3); }
.xtm-callout.is-warn .xtm-callout-icon { color: color-mix(in srgb, var(--xtm-warn) 82%, var(--xtm-ink)); }
.xtm-callout.is-info .xtm-callout-icon { color: var(--xtm-brand); }
.xtm-callout-copy { flex: 1 1 260px; min-width: 0; }
.xtm-callout-copy strong { display: block; color: var(--xtm-ink); font-size: 12px; font-weight: 600; }
.xtm-callout-copy p { margin-top: 2px; }
.xtm-callout > p { flex: 1 1 240px; }
.xtm-callout > .xtm-btn { flex: none; margin-left: auto; }

/* Cull toolbar and grid */
.xtm-toolbar { display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--xtm-line-soft); border-radius: 6px; background: var(--xtm-bg-1); }
.xtm-toolbar.is-menu-open { overflow: visible; }
.xtm-toolbar-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 9px 11px; }
.xtm-toolbar-row + .xtm-toolbar-row { border-top: 1px solid var(--xtm-line-soft); }
.xtm-toolbar-row-main, .xtm-toolbar-row-actions { row-gap: 6px; }
.xtm-filter-chips { display: flex; flex-wrap: wrap; gap: 3px; }
.xtm-filter-chip { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 9px; border: 1px solid transparent; border-radius: 4px; background: transparent; color: var(--xtm-ink-2); font-size: 12px; font-weight: 550; cursor: pointer; transition: background .12s, color .12s, border-color .12s; }
.xtm-filter-chip b { color: var(--xtm-ink-3); font-size: 11px; font-weight: 500; font-variant-numeric: tabular-nums; }
.xtm-filter-chip:hover { background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-filter-chip.is-on { border-color: var(--xtm-line-soft); background: var(--xtm-bg-2); color: var(--xtm-ink); }
.xtm-filter-chip.is-on b { color: var(--xtm-ink-2); }
.xtm-inline-field { display: inline-flex; align-items: center; gap: 5px; color: var(--xtm-ink-3); font-size: 12px; white-space: nowrap; }
.xtm-toolbar-sep { width: 1px; height: 16px; margin: 0 1px; background: var(--xtm-line-soft); }
.xtm-cull-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 3px 14px; padding: 0 2px; color: var(--xtm-ink-3); font-size: 12px; line-height: 1.5; }
.xtm-cull-meta > span { display: inline-flex; align-items: center; gap: 5px; }
.xtm-cull-meta b { color: var(--xtm-ink-2); font-weight: 600; font-variant-numeric: tabular-nums; }
.xtm-showing { margin-left: auto; }
.xtm-cull-hint { color: var(--xtm-ink-3); }
.xtm-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(196px, 1fr)); gap: 10px; }
.xtm-groups { display: flex; flex-direction: column; gap: 18px; }
.xtm-group { display: flex; flex-direction: column; gap: 8px; }
.xtm-group-head { display: flex; align-items: center; gap: 8px; }
.xtm-group-head h2 { font-size: 13px; font-weight: 620; }
.xtm-group-line { flex: 1; height: 1px; background: var(--xtm-line-soft); }
.xtm-group-best { display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 46%; overflow: hidden; color: var(--xtm-ink-3); font-size: 11px; line-height: 1.4; white-space: nowrap; }
.xtm-group-best svg { flex: none; }
.xtm-group-best span { overflow: hidden; text-overflow: ellipsis; }
.xtm-loadmore { display: flex; align-items: center; justify-content: center; padding: 2px 0 4px; }

/* Thumbnails and photo cards */
.xtm-card { display: flex; flex-direction: column; min-width: 0; padding: 0; overflow: hidden; border: 1px solid var(--xtm-line-soft); border-radius: 4px; background: var(--xtm-bg-1); color: var(--xtm-ink); text-align: left; cursor: pointer; appearance: none; -webkit-appearance: none; transition: border-color .12s; }
.xtm-card:hover { border-color: color-mix(in srgb, var(--xtm-line) 72%, var(--xtm-ink-3)); }
.xtm-card-frame { position: relative; display: block; width: 100%; aspect-ratio: 3 / 2; overflow: hidden; background: var(--xtm-bg-2); }
.xtm-card-frame .xtm-thumb { height: 100%; }
.xtm-thumb { position: relative; display: block; width: 100%; height: 100%; overflow: hidden; background: var(--xtm-bg-2); color: var(--xtm-ink-3); }
.xtm-thumb img, .xtm-thumb video { display: block; width: 100%; height: 100%; object-fit: cover; background: var(--xtm-bg-2); }
.xtm-thumb.is-video:not(.is-controls) video { pointer-events: none; }
.xtm-thumb.is-contain img { object-fit: contain; padding: 16px; }
.xtm-thumb.is-contain video { object-fit: contain; }
.xtm-thumb.is-failed { background: var(--xtm-bg-2); }
.xtm-thumb-loading { position: absolute; inset: 0; display: grid; place-items: center; background: var(--xtm-bg-2); }
.xtm-thumb-fallback { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 12px; background: var(--xtm-bg-2); color: var(--xtm-ink-3); font-size: 11px; line-height: 1.45; text-align: center; }
.xtm-thumb-fallback svg { opacity: .65; }
.xtm-thumb-retry { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border: 1px solid var(--xtm-line); border-radius: 3px; background: var(--xtm-bg-1); color: var(--xtm-ink-2); font-size: 10.5px; cursor: pointer; }
.xtm-thumb-retry:hover { background: var(--xtm-hover); }
.xtm-card-top { position: absolute; top: 6px; left: 6px; right: 6px; z-index: 2; display: flex; align-items: flex-start; justify-content: space-between; gap: 6px; pointer-events: none; }
.xtm-verdict { display: inline-flex; align-items: center; gap: 4px; min-height: 22px; padding: 2px 6px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-overlay); color: var(--xtm-ink-2); font-size: 11px; font-weight: 600; line-height: 1.2; white-space: nowrap; }
.xtm-verdict i { flex: none; width: 5px; height: 5px; border-radius: 50%; background: var(--xtm-idle); }
.xtm-verdict em { color: var(--xtm-ink-3); font-size: 10.5px; font-style: normal; font-weight: 500; }
.xtm-verdict em::before { content: '· '; }
.xtm-verdict.is-pick { color: var(--xtm-success); }
.xtm-verdict.is-pick i { background: var(--xtm-success); }
.xtm-verdict.is-maybe { color: color-mix(in srgb, var(--xtm-warn) 82%, var(--xtm-ink)); }
.xtm-verdict.is-maybe i { background: var(--xtm-warn); }
.xtm-verdict.is-reject { color: var(--xtm-error); }
.xtm-verdict.is-reject i { background: var(--xtm-error); }
.xtm-verdict.is-compact { min-height: 20px; padding: 1px 5px; font-size: 10.5px; }
.xtm-card-score { display: inline-flex; align-items: center; justify-content: center; min-width: 36px; height: 26px; padding: 0 6px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-overlay); }
.xtm-card-score b { color: var(--xtm-ink); font-size: 15px; font-weight: 620; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.xtm-card-kind { display: grid; place-items: center; width: 24px; height: 24px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-overlay); color: var(--xtm-ink-2); }
.xtm-card-video { position: absolute; left: 6px; bottom: 6px; z-index: 2; display: inline-flex; align-items: center; gap: 4px; padding: 1px 5px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-overlay); color: var(--xtm-ink-2); font-size: 10.5px; line-height: 1.5; pointer-events: none; }
.xtm-card-body { display: flex; flex-direction: column; gap: 5px; min-width: 0; padding: 8px 9px 9px; }
.xtm-card-name { display: block; overflow: hidden; color: var(--xtm-ink); font-size: 12.5px; font-weight: 600; line-height: 1.35; text-overflow: ellipsis; white-space: nowrap; }
.xtm-card-best { display: inline-flex; align-items: center; align-self: flex-start; gap: 3px; padding: 1px 5px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-2); color: var(--xtm-ink-2); font-size: 10.5px; line-height: 1.4; white-space: nowrap; }
.xtm-card-best svg { flex: none; color: var(--xtm-ink-3); }
.xtm-card-metrics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 3px; }
.xtm-card-metric { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.xtm-card-metric em { overflow: hidden; color: var(--xtm-ink-3); font-size: 10.5px; font-style: normal; line-height: 1.35; text-overflow: ellipsis; white-space: nowrap; }
.xtm-card-metric b { color: var(--xtm-ink-2); font-size: 12px; font-weight: 600; line-height: 1.3; font-variant-numeric: tabular-nums; }
.xtm-card-pending { display: flex; align-items: center; min-height: 17px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.4; }
.xtm-card-pending > span { display: inline-flex; align-items: center; gap: 5px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.xtm-card-pending > span.is-error { color: var(--xtm-error); }
.xtm-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 44px 20px; border: 1px dashed var(--xtm-line); border-radius: 6px; background: transparent; color: var(--xtm-ink-2); font-size: 12.5px; text-align: center; }
.xtm-empty-icon { display: grid; place-items: center; width: 30px; height: 30px; background: transparent; color: var(--xtm-ink-3); }

/* Jobs, progress, results */
.xtm-job-wrap { display: flex; align-items: center; gap: 9px; padding: 10px 12px; border: 1px solid var(--xtm-line-soft); border-radius: 6px; background: var(--xtm-bg-1); }
.xtm-job-wrap .xtm-job { flex: 1; padding: 0; border: 0; background: transparent; }
.xtm-job { display: flex; flex-direction: column; gap: 6px; padding: 11px 12px; border: 1px solid var(--xtm-line-soft); border-radius: 5px; background: var(--xtm-bg-1); }
.xtm-job-panel .xtm-job { padding: 0; border: 0; background: transparent; }
.xtm-job-head { display: flex; align-items: center; gap: 8px; }
.xtm-job-icon { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 0; background: transparent; color: var(--xtm-ink-2); }
.xtm-job.is-error .xtm-job-icon { color: var(--xtm-error); }
.xtm-job.is-done .xtm-job-icon { color: var(--xtm-success); }
.xtm-job.is-canceled .xtm-job-icon { color: var(--xtm-ink-3); }
.xtm-job-copy { display: flex; flex-direction: column; min-width: 0; flex: 1; }
.xtm-job-copy strong { color: var(--xtm-ink); font-size: 12px; font-weight: 600; line-height: 1.4; }
.xtm-job-copy span { color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.5; }
.xtm-job-error { color: var(--xtm-error); font-size: 11.5px; line-height: 1.55; overflow-wrap: anywhere; }
.xtm-job-dismiss { align-self: flex-start; margin-top: -2px; }
.xtm-progress { position: relative; height: 4px; overflow: hidden; border-radius: 2px; background: var(--xtm-bg-2); }
.xtm-progress i { display: block; height: 100%; border-radius: 2px; background: var(--xtm-brand); transition: width .3s ease; }
.xtm-progress.is-indeterminate i { position: absolute; left: 0; width: 34%; animation: xtm-indeterminate 1.35s ease-in-out infinite; }
.xtm-job-illustration { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 0; background: transparent; color: var(--xtm-ink-2); }
.xtm-job-panel { display: flex; flex-direction: column; gap: 9px; padding-top: 2px; }
.xtm-job-panel h3 { font-size: 15px; font-weight: 620; line-height: 1.35; }
.xtm-job-panel > p { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.65; }
.xtm-result { display: flex; flex-direction: column; gap: 10px; padding-top: 2px; }
.xtm-result-icon { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 0; background: transparent; }
.xtm-result-icon.is-success { color: var(--xtm-success); }
.xtm-result-icon.is-error { color: var(--xtm-error); }
.xtm-result h3 { font-size: 15px; font-weight: 620; line-height: 1.35; }
.xtm-result > p { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.65; }
.xtm-result-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 6px; margin: 2px 0; }
.xtm-result-stats > div { padding: 8px 10px; border: 1px solid var(--xtm-line-soft); border-radius: 4px; background: var(--xtm-bg-2); }
.xtm-result-stats dt { color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.4; }
.xtm-result-stats dd { margin: 2px 0 0; font-size: 18px; font-weight: 550; line-height: 1.2; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.xtm-result-path { display: flex; flex-direction: column; gap: 4px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.5; }
.xtm-result-path code { display: block; padding: 8px 10px; border: 1px solid var(--xtm-line-soft); border-radius: 4px; background: var(--xtm-bg-2); color: var(--xtm-ink-2); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 11px; line-height: 1.55; overflow-wrap: anywhere; }
.xtm-result-note { color: var(--xtm-ink-3) !important; font-size: 11.5px !important; line-height: 1.6 !important; }
.xtm-result-error { color: var(--xtm-error) !important; overflow-wrap: anywhere; }
.xtm-result-errors summary { color: var(--xtm-ink-2); font-size: 11.5px; cursor: pointer; }
.xtm-result-errors ul { margin: 6px 0 0; padding-left: 18px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.65; }
.xtm-export-groups { display: flex; flex-direction: column; gap: 5px; }
.xtm-export-groups strong { color: var(--xtm-ink-2); font-size: 11.5px; font-weight: 600; }
.xtm-confirm-text { padding: 2px 0; color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.75; }

/* Generic form fields in modals */
.xtm-form { display: flex; flex-direction: column; gap: 14px; }
.xtm-form-lead { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.65; }
.xtm-form-note { display: flex; align-items: flex-start; gap: 6px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.6; }
.xtm-form-note svg { flex: none; margin-top: 2px; }
.xtm-path-field { display: flex; align-items: center; gap: 6px; }
.xtm-path-field .xtm-input { flex: 1; min-width: 0; }
.xtm-path-field .xtm-btn { flex: none; height: 32px; padding: 0 9px; border-radius: 4px; }
.xtm-range-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.xtm-range-card { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 10px; border: 1px solid var(--xtm-line-soft); border-radius: 5px; background: var(--xtm-bg); color: var(--xtm-ink); text-align: left; cursor: pointer; transition: border-color .12s, background .12s; }
.xtm-range-card:hover { border-color: var(--xtm-line); }
.xtm-range-card.is-on { border-color: color-mix(in srgb, var(--xtm-brand) 58%, var(--xtm-line)); background: var(--xtm-bg-1); }
.xtm-range-top { display: flex; align-items: center; gap: 6px; font-size: 12px; }
.xtm-range-top strong { font-weight: 600; }
.xtm-range-top b { margin-left: auto; color: var(--xtm-ink-3); font-size: 11.5px; font-weight: 550; font-variant-numeric: tabular-nums; }
.xtm-range-card small { color: var(--xtm-ink-3); font-size: 11px; line-height: 1.55; }


/* Modals and detail */
.xtm-modal-layer { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; padding: 24px; background: color-mix(in srgb, var(--xtm-bg) 62%, transparent); }
.xtm-modal { display: flex; flex-direction: column; width: 100%; max-width: 560px; max-height: min(88vh, 900px); overflow: hidden; border: 1px solid var(--xtm-line-soft); border-radius: 8px; background: var(--xtm-bg-1); color: var(--xtm-ink); box-shadow: 0 18px 48px -28px color-mix(in srgb, var(--xtm-ink) 55%, transparent); outline: none; }
.xtm-modal-sm { max-width: 420px; }
.xtm-modal-md { max-width: 560px; }
.xtm-modal-xl { width: 100%; max-width: 1160px; height: min(88vh, 900px); }
.xtm-modal-head { flex: none; display: flex; align-items: flex-start; gap: 12px; padding: 16px 18px 8px; }
.xtm-modal-title { flex: 1; min-width: 0; }
.xtm-modal-title h2 { overflow-wrap: anywhere; font-size: 15px; font-weight: 620; line-height: 1.35; }
.xtm-modal-title p { margin-top: 2px; color: var(--xtm-ink-3); font-size: 11.5px; line-height: 1.5; }
.xtm-modal-close { margin-top: -4px; margin-right: -6px; }
.xtm-modal-body { flex: 1; min-height: 0; overflow: auto; padding: 4px 18px 18px; }
.xtm-modal-foot { flex: none; padding: 12px 18px 16px; border-top: 1px solid var(--xtm-line-soft); background: var(--xtm-bg-1); }
.xtm-modal-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }
.xtm-modal-xl .xtm-modal-body { display: flex; padding: 0; overflow: hidden; }
.xtm-detail { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(300px, .82fr); flex: 1; width: 100%; height: 100%; min-height: 0; }
.xtm-detail-stage { position: relative; display: flex; align-items: center; justify-content: center; min-width: 0; min-height: 0; overflow: hidden; background: var(--xtm-bg-2); }
.xtm-detail-stage .xtm-thumb { position: absolute; inset: 0; width: 100%; height: 100%; background: var(--xtm-bg-2); }
.xtm-detail-stage .xtm-thumb.is-contain img { padding: 18px; }
.xtm-detail-stage .xtm-thumb-loading { background: var(--xtm-bg-2); }
.xtm-detail-kind { position: absolute; left: 10px; top: 10px; z-index: 3; display: inline-flex; align-items: center; gap: 5px; padding: 3px 7px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-overlay); color: var(--xtm-ink-2); font-size: 11px; line-height: 1.5; }
.xtm-detail-nav { position: absolute; left: 10px; right: 10px; bottom: 10px; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 8px; pointer-events: none; }
.xtm-stage-btn { pointer-events: auto; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 1px solid var(--xtm-line-soft); border-radius: 4px; background: var(--xtm-bg-overlay); color: var(--xtm-ink); cursor: pointer; transition: background .12s, border-color .12s, opacity .12s; }
.xtm-stage-btn:hover:not(:disabled) { border-color: var(--xtm-line); background: var(--xtm-bg-1); }
.xtm-stage-btn:disabled { opacity: .35; cursor: not-allowed; }
.xtm-detail-counter { pointer-events: none; padding: 3px 8px; border: 1px solid var(--xtm-line-soft); border-radius: 3px; background: var(--xtm-bg-overlay); color: var(--xtm-ink-2); font-size: 11px; line-height: 1.5; font-variant-numeric: tabular-nums; }
.xtm-detail-side { display: flex; flex-direction: column; gap: 12px; min-height: 0; padding: 16px 18px 22px; overflow: auto; border-left: 1px solid var(--xtm-line-soft); background: var(--xtm-bg-1); }
.xtm-detail-status { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 9px; }
.xtm-detail-verdict { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
.xtm-detail-ai-verdict { color: var(--xtm-ink-3); font-size: 11px; }
.xtm-detail-overall { display: flex; flex-direction: column; align-items: flex-end; line-height: 1.05; }
.xtm-detail-overall span { color: var(--xtm-ink-3); font-size: 10.5px; }
.xtm-detail-overall b { font-size: 26px; font-weight: 550; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.xtm-detail-meta { display: flex; flex-wrap: wrap; gap: 3px 9px; color: var(--xtm-ink-3); font-size: 11px; line-height: 1.5; overflow-wrap: anywhere; }
.xtm-detail-meta span + span::before { content: '·'; margin-right: 9px; opacity: .55; }
.xtm-detail-inline-note { display: flex; align-items: flex-start; gap: 6px; padding: 9px 10px; border: 1px solid var(--xtm-line-soft); border-radius: 4px; background: var(--xtm-bg-2); color: var(--xtm-ink-2); font-size: 12px; line-height: 1.6; }
.xtm-detail-inline-note svg { flex: none; margin-top: 2px; color: var(--xtm-ink-3); }
.xtm-detail-manual { display: flex; flex-direction: column; gap: 6px; }
.xtm-detail-section-label { color: var(--xtm-ink-3); font-size: 11px; font-weight: 600; }
.xtm-manual-buttons { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }
.xtm-manual-btn { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 10px; border: 1px solid var(--xtm-line); border-radius: 4px; background: var(--xtm-bg); color: var(--xtm-ink-2); font-size: 11.5px; font-weight: 550; cursor: pointer; transition: background .12s, border-color .12s, color .12s; }
.xtm-manual-btn:hover { background: var(--xtm-hover); }
.xtm-manual-btn.is-pick.is-on { border-color: color-mix(in srgb, var(--xtm-success) 48%, transparent); background: var(--xtm-soft-success); color: var(--xtm-success); }
.xtm-manual-btn.is-maybe.is-on { border-color: color-mix(in srgb, var(--xtm-warn) 48%, transparent); background: var(--xtm-soft-warn); color: color-mix(in srgb, var(--xtm-warn) 82%, var(--xtm-ink)); }
.xtm-manual-btn.is-reject.is-on { border-color: color-mix(in srgb, var(--xtm-error) 48%, transparent); background: var(--xtm-soft-error); color: var(--xtm-error); }
.xtm-manual-clear { display: inline-flex; align-items: center; gap: 4px; padding: 5px 6px; border: 0; border-radius: 4px; background: transparent; color: var(--xtm-ink-3); font-size: 11px; cursor: pointer; }
.xtm-manual-clear:hover { background: var(--xtm-hover); color: var(--xtm-ink-2); }
.xtm-detail-section { display: flex; flex-direction: column; gap: 8px; padding-top: 12px; border-top: 1px solid var(--xtm-line-soft); }
.xtm-detail-section h3 { color: var(--xtm-ink-3); font-size: 11px; font-weight: 600; }
.xtm-detail-summary { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.7; }
.xtm-score-layer { display: flex; flex-direction: column; gap: 6px; }
.xtm-score-layer + .xtm-score-layer { margin-top: 6px; }
.xtm-score-layer-label { color: var(--xtm-ink-3); font-size: 10.5px; }
.xtm-score-row { display: flex; flex-direction: column; gap: 3px; }
.xtm-score-row-head { display: flex; align-items: baseline; gap: 7px; font-size: 11.5px; }
.xtm-score-row-head span { color: var(--xtm-ink-2); }
.xtm-score-row-head em { color: var(--xtm-ink-3); font-size: 10.5px; font-style: normal; }
.xtm-score-row-head b { margin-left: auto; font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.xtm-score-bar { display: block; height: 4px; overflow: hidden; border-radius: 2px; background: var(--xtm-bg-2); }
.xtm-score-bar i { display: block; height: 100%; border-radius: 2px; background: var(--xtm-brand); }
.xtm-score-row.is-gate .xtm-score-row-head b { color: var(--xtm-error); }
.xtm-score-row.is-gate .xtm-score-bar i { background: var(--xtm-error); }
.xtm-detail-cats { display: flex; flex-direction: column; gap: 6px; }
.xtm-detail-cat-row { display: flex; align-items: flex-start; gap: 8px; }
.xtm-detail-cat-label { flex: none; width: 42px; padding-top: 2px; color: var(--xtm-ink-3); font-size: 11px; }
.xtm-detail-empty { color: var(--xtm-ink-3); font-size: 11.5px; }
.xtm-detail-lists { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
.xtm-detail-lists h3 { margin-bottom: 6px; }
.xtm-detail-list { display: flex; flex-direction: column; gap: 5px; margin: 0; padding: 0; list-style: none; }
.xtm-detail-list li { position: relative; padding-left: 14px; color: var(--xtm-ink-2); font-size: 12px; line-height: 1.6; }
.xtm-detail-list.is-plus li::before { content: '+'; position: absolute; left: 0; top: 0; color: var(--xtm-success); font-weight: 650; }
.xtm-detail-list.is-minus li::before { content: '→'; position: absolute; left: 0; top: 0; color: var(--xtm-warn); font-size: 10.5px; line-height: 1.9; }

/* Toast and boot */
.xtm-toast { position: fixed; left: 50%; bottom: 22px; z-index: 140; display: flex; align-items: center; gap: 7px; max-width: min(560px, calc(100% - 32px)); padding: 9px 12px; border: 1px solid var(--xtm-line-soft); border-radius: 5px; background: var(--xtm-bg-overlay); color: var(--xtm-ink); font-size: 12px; line-height: 1.5; box-shadow: 0 12px 30px -20px color-mix(in srgb, var(--xtm-ink) 55%, transparent); transform: translateX(-50%); }
.xtm-toast > svg { flex: none; }
.xtm-toast.is-success > svg:first-child { color: var(--xtm-success); }
.xtm-toast.is-error { border-color: color-mix(in srgb, var(--xtm-error) 35%, transparent); }
.xtm-toast.is-error > svg:first-child { color: var(--xtm-error); }
.xtm-toast > span { min-width: 0; overflow-wrap: anywhere; }
.xtm-toast button { flex: none; display: grid; place-items: center; width: 22px; height: 22px; padding: 0; border: 0; border-radius: 4px; background: transparent; color: var(--xtm-ink-3); cursor: pointer; }
.xtm-toast button:hover { background: var(--xtm-hover); color: var(--xtm-ink); }
.xtm-boot { align-items: center; justify-content: center; padding: 40px 20px; }
.xtm-boot-card { display: flex; flex-direction: column; align-items: center; gap: 12px; max-width: 420px; text-align: center; }
.xtm-boot-mark { display: grid; place-items: center; width: 48px; height: 48px; border: 1px solid var(--xtm-line-soft); border-radius: 8px; background: var(--xtm-bg-1); color: var(--xtm-ink); }
.xtm-boot-card p { color: var(--xtm-ink-2); font-size: 12.5px; line-height: 1.6; overflow-wrap: anywhere; }
.xtm-boot-card h1 { font-size: 17px; font-weight: 620; }

/* Dense and narrow layouts */
.xtm-root.is-compact .xtm-topbar { padding: 8px 16px 5px; }
.xtm-root.is-compact .xtm-navbar { padding: 0 16px; }
.xtm-root.is-compact .xtm-page { padding: 18px 16px 38px; }
.xtm-root.is-compact .xtm-home { padding-top: 20px; }
.xtm-root.is-compact .xtm-brand-copy small { display: none; }
.xtm-root.is-compact .xtm-rubric-grid { grid-template-columns: 1fr; }
.xtm-root.is-compact .xtm-layers { grid-template-columns: 1fr; }
.xtm-root.is-compact .xtm-modal-xl .xtm-modal-body { display: block; overflow: auto; }
.xtm-root.is-compact .xtm-detail { display: flex; flex-direction: column; height: auto; min-height: 0; }
.xtm-root.is-compact .xtm-detail-stage { flex: none; height: 38vh; min-height: 220px; }
.xtm-root.is-compact .xtm-detail-side { overflow: visible; border-top: 1px solid var(--xtm-line-soft); border-left: 0; }
.xtm-root.is-compact .xtm-view-head { flex-direction: column; gap: 8px; }
.xtm-root.is-compact .xtm-source-link { margin-top: 0; }
.xtm-root.is-compact .xtm-callout > .xtm-btn { margin-left: 30px; }

.xtm-root.is-narrow .xtm-topbar { flex-wrap: wrap; gap: 6px; padding: 9px 12px 5px; }
.xtm-root.is-narrow .xtm-brand-mark { width: 28px; height: 28px; border-radius: 5px; }
.xtm-root.is-narrow .xtm-brand-copy strong { font-size: 13px; }
.xtm-root.is-narrow .xtm-session-switch { order: 3; max-width: 100%; width: 100%; margin-top: 2px; }
.xtm-root.is-narrow .xtm-session-select { max-width: none; flex: 1; width: 100%; }
.xtm-root.is-narrow .xtm-session-select-wrap { flex: 1; }
.xtm-root.is-narrow .xtm-no-session { display: none; }
.xtm-root.is-narrow .xtm-navbar { padding: 0 12px; min-height: 34px; }
.xtm-root.is-narrow .xtm-nav { overflow-x: auto; scrollbar-width: none; }
.xtm-root.is-narrow .xtm-nav::-webkit-scrollbar { display: none; }
.xtm-root.is-narrow .xtm-tab { height: 34px; padding: 0 9px; font-size: 12px; }
.xtm-root.is-narrow .xtm-tab.is-on::after { left: 7px; right: 7px; }
.xtm-root.is-narrow .xtm-nav-meta { display: none; }
.xtm-root.is-narrow .xtm-page { padding: 14px 12px 32px; gap: 12px; }
.xtm-root.is-narrow .xtm-home { padding-top: 18px; gap: 18px; }
.xtm-root.is-narrow .xtm-home-head { flex-direction: column; gap: 12px; }
.xtm-root.is-narrow .xtm-home-actions { width: 100%; }
.xtm-root.is-narrow .xtm-home-actions .xtm-btn { flex: 1; }
.xtm-root.is-narrow .xtm-home-copy h1, .xtm-root.is-narrow .xtm-view-head h1 { font-size: 21px; }
.xtm-root.is-narrow .xtm-lead { font-size: 12.5px; line-height: 1.65; }
.xtm-root.is-narrow .xtm-flow { grid-template-columns: 1fr; }
.xtm-root.is-narrow .xtm-flow-step { border-left: 0; border-top: 1px solid var(--xtm-line-soft); padding: 12px 0; }
.xtm-root.is-narrow .xtm-flow-step:first-child { border-top: 0; }
.xtm-root.is-narrow .xtm-panel { padding: 13px; border-radius: 5px; }
.xtm-root.is-narrow .xtm-panel-head { flex-direction: column; align-items: flex-start; gap: 6px; }
.xtm-root.is-narrow .xtm-profile-tabs { gap: 3px; }
.xtm-root.is-narrow .xtm-profile-tab { height: 29px; padding: 0 8px; font-size: 12px; }
.xtm-root.is-narrow .xtm-rule-list li { flex-direction: column; gap: 2px; padding: 8px 0; }
.xtm-root.is-narrow .xtm-rule-list li b { min-width: 0; }
.xtm-root.is-narrow .xtm-layer-card { padding: 13px; }
.xtm-root.is-narrow .xtm-layers { gap: 9px; }
.xtm-root.is-narrow .xtm-form-section { padding: 13px; gap: 11px; }
.xtm-root.is-narrow .xtm-ai-form-foot { padding: 11px 13px; }
.xtm-root.is-narrow .xtm-field-grid, .xtm-root.is-narrow .xtm-provider-grid, .xtm-root.is-narrow .xtm-range-grid { grid-template-columns: 1fr; }
.xtm-root.is-narrow .xtm-model-summary { gap: 5px; }
.xtm-root.is-narrow .xtm-model-summary-model { max-width: 100%; flex-basis: 100%; }
.xtm-root.is-narrow .xtm-model-summary-state { margin-left: 0; }
.xtm-root.is-narrow .xtm-callout { padding: 9px 10px; }
.xtm-root.is-narrow .xtm-callout > .xtm-btn { margin-left: 0; }
.xtm-root.is-narrow .xtm-toolbar { border-radius: 5px; }
.xtm-root.is-narrow .xtm-toolbar-row { padding: 8px; gap: 6px; }
.xtm-root.is-narrow .xtm-toolbar-sep { display: none; }
.xtm-root.is-narrow .xtm-filter-chips { gap: 2px; }
.xtm-root.is-narrow .xtm-filter-chip { height: 29px; padding: 0 8px; font-size: 12px; gap: 4px; }
.xtm-root.is-narrow .xtm-select-mini { max-width: 150px; }
.xtm-root.is-narrow .xtm-cull-meta { padding: 0; gap: 3px 9px; font-size: 11.5px; }
.xtm-root.is-narrow .xtm-grid { grid-template-columns: repeat(auto-fill, minmax(142px, 1fr)); gap: 8px; }
.xtm-root.is-narrow .xtm-card-body { gap: 4px; padding: 7px 8px 8px; }
.xtm-root.is-narrow .xtm-card-name { font-size: 11.5px; }
.xtm-root.is-narrow .xtm-card-metrics { gap: 2px; }
.xtm-root.is-narrow .xtm-card-metric em { font-size: 10.5px; }
.xtm-root.is-narrow .xtm-card-metric b { font-size: 11px; }
.xtm-root.is-narrow .xtm-card-score { min-width: 34px; height: 24px; padding: 0 5px; }
.xtm-root.is-narrow .xtm-card-score b { font-size: 13.5px; }
.xtm-root.is-narrow .xtm-card-kind { width: 22px; height: 22px; }
.xtm-root.is-narrow .xtm-verdict.is-compact { min-height: 20px; padding: 1px 5px; font-size: 10.5px; }
.xtm-root.is-narrow .xtm-card-video { display: none; }
.xtm-root.is-narrow .xtm-group-best { display: none; }
.xtm-root.is-narrow .xtm-card-top { top: 5px; left: 5px; right: 5px; }
.xtm-root.is-narrow .xtm-modal-layer { padding: 10px; }
.xtm-root.is-narrow .xtm-modal { max-height: 92vh; border-radius: 6px; }
.xtm-root.is-narrow .xtm-modal-xl { height: 94vh; }
.xtm-root.is-narrow .xtm-modal-head { padding: 14px 14px 8px; }
.xtm-root.is-narrow .xtm-modal-body { padding: 2px 14px 14px; }
.xtm-root.is-narrow .xtm-modal-foot { padding: 11px 14px 13px; }
.xtm-root.is-narrow .xtm-detail-stage { height: 36vh; min-height: 200px; }
.xtm-root.is-narrow .xtm-detail-side { padding: 14px 14px 20px; }
.xtm-root.is-narrow .xtm-detail-lists { grid-template-columns: 1fr; gap: 12px; }
.xtm-root.is-narrow .xtm-result-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.xtm-root.is-narrow .xtm-toast { bottom: 14px; }

@keyframes xtm-spin { to { transform: rotate(360deg); } }
@keyframes xtm-indeterminate { 0% { transform: translateX(-110%); } 100% { transform: translateX(360%); } }
@media (prefers-reduced-motion: reduce) {
  .xtm-root *, .xtm-root *::before, .xtm-root *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; }
}
`

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctxRef = ctx
        tr = ctx.locale.bind('xuantumiao')
        ctx.effect(() => ctx.locale.register('xuantumiao', 'zh', DICT.zh), 'dsh-xuantumiao: zh locale')
        ctx.effect(() => ctx.locale.register('xuantumiao', 'en', DICT.en), 'dsh-xuantumiao: en locale')
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'xuantumiao' }, XuantumiaoPanel))
        ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: 'xuantumiao', order: 6, label: () => tr('panel.title'),
        }, XuantumiaoIcon))
      },
    }
  },
})
