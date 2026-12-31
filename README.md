# 选图喵

> 拍完一整天，剩下的先交给选图喵。

一个跑在 DeepSeek Harness（DSH）里的摄影后期第一站：**导出原片 → 自动初选 → 人工复核 → 按维度分类导出**。

- 面向“拍完回家累到瘫软”的场景：不用先打开 Lightroom，也不用逐张翻完整个存储卡。
- 原片只读：**只扫描、只复制，绝不移动、重命名或删除**。
- 模型接口可替换、可切换：本地 Ollama 模型、云端 OpenAI 兼容 API 与自建 HTTP 分析器都支持；本地和云端配置同时保存，可按需要切换。
- 评价体系透明：三阶九维、五个权重方案、加权分与一票否决门槛都由插件计算。

![选图喵筛选台：测试4 的 129 张 ARW 筛选结果](docs/screenshot.webp)

更多文档：[评价体系](docs/EVALUATION.md) · [模型接口与协议](docs/AI-INTERFACE.md)

---

## 它解决什么问题

一次拍摄往往有几百上千张照片和视频。真正费时间的不是修图，而是：

1. 把存储卡里的原片安全地导出到电脑；
2. 从大量连拍和废片里挑出值得进后期的少量候选；
3. 把挑出来的照片按用途或风格分好，交给 Lightroom / Capture One 等软件；
4. 保留自己的判断权，不被“黑盒 AI”替自己做最终选择。

选图喵把这四件事放进 DSH 的侧栏面板「选图喵」，也同时把操作暴露给对话里的 Agent 工具。

## 功能

| 阶段 | 能力 |
| --- | --- |
| 导入 | 递归扫描 JPEG、PNG、WebP、HEIC/HEIF、TIFF、主流 RAW（ARW、CR2/CR3、NEF、RAF、ORF、RW2、DNG 等）与视频（MP4、MOV、M4V、WebM 等）；可选把原片复制到工作文件夹，保留相对目录结构 |
| 原片导出 | 从相机卡 / 素材文件夹复制到工作文件夹；不移动、不删除；遇到同名但内容不同不会覆盖，而是报错保留原状 |
| 自动初筛 | 九个维度各 1–10 分，五个权重方案（通用、人像、风光、活动/婚礼、街拍/纪实）；支持本地 Ollama 与云端 API 一键切换；插件负责校验分数、加权、门槛与最终结论 |
| 评价体系 | 三层九维（技术底线 / 视觉表达 / 作品价值），四道一票否决门槛，清晰的精选 / 待定 / 淘汰阈值；在“评价体系”页可查看完整规则 |
| 人工复核 | 细节面板里逐张查看大图、九维分数、评语、分类与优点/可改进处；“留 / 待定 / 弃”覆盖模型结论，导出以人工判断为准 |
| 自动分类 | 模型为每张照片给出构图、影调、色彩、光线、题材五个固定枚举分类（另加自由文本主体标签）；可按任一维度分组导出到子文件夹 |
| 相似分组 | 独立的「相似分组」步骤：计算 64 位感知哈希（dHash），结合同帧 RAW/JPEG、拍摄时间与相邻编号归组；不调用模型。评价完成后标出「组内推荐」（跳过模型淘汰，按综合分、对焦/曝光/技术分，同分优先 RAW）；「筛选评价」旁还可选择先分组再评价 |
| 导出 | 按精选 / 待定 / 当前筛选 / 全部复制原片；可按构图、影调、色彩、光线、题材或结论分组；生成 `xuantumiao-export.json` 记录评分与分组 |
| Agent 工具 | `xuantumiao_scan`、`xuantumiao_analyze`、`xuantumiao_sessions`、`xuantumiao_list`、`xuantumiao_decide`、`xuantumiao_export` |
| 隐私 | API 密钥只存在本机；自动筛选只发校验后的 1280px JPEG 预览，原片不上传；删除场次只删记录与预览缓存 |
| 界面 | 中性摄影工作台风格：无渐变/毛玻璃/胶囊按钮；首页、模型设置与筛选台均以清晰的分区和细边框组织 |

## 本次实测

2026-12-31，用本机 Ollama 的 `qwen3-vl:8b-instruct-q4_K_M` 对场次「测试4 最后提交」的 129 张 ARW 原片完成完整流程。实际采用「人像」评价方案，先做相似分组，再进行九维评价：

- **129 / 129** 张完成九维评价，0 张未评；
- **56 张精选候选、71 张待定、2 张淘汰**；
- **30 个相似组、29 条组内推荐**；
- **0 次人工改判**；本次结论由模型评分与插件规则直接得出。

## 界面

模型设置页：

![选图喵模型设置页：本地 Ollama、qwen3-vl 与默认评价方案](docs/model-settings.webp)

评价体系页：

![选图喵评价体系页：九维、五套权重与四项一票否决门槛](docs/rubric.webp)

以上截图右上角的本地路径已打码。

## 使用

### 在 DSH 里打开

安装后在左侧栏的全局面板入口点击 **选图喵**。客户端默认注册 `sidebar.panellist` 的 `xuantumiao` 入口和 `main` 面板。

### 第一次使用：三步

1. **导入一次拍摄**
   - 点右上角「导入」（首次使用可点「导入素材」）。
   - 选择「素材来源」（存储卡 / 相机目录 / 现有拍摄文件夹）；「选择文件夹…」会打开系统的文件夹选择器（macOS 上为原生面板），可以进入子文件夹。
   - 建议填写「工作文件夹」：原片会复制到这里，之后筛选与导出都在工作文件夹上进行。
   - 不填工作文件夹也可以：插件直接读取来源文件夹，不复制任何文件。
   - 扫描支持照片和视频，会跳过隐藏文件、macOS 元数据目录和符号链接。

2. **连接模型**
   - 打开「模型」页。
   - 方式 A：选择「本地模型」，填写本机地址（通常是 `http://127.0.0.1:11434/v1`）和模型名（例如 `qwen3-vl:8b-instruct-q4_K_M`）。
   - 方式 B：选择「云端 API」，填写接口地址（例如 `https://api.openai.com/v1`）、模型名和 API 密钥。
   - 方式 C：选择「自定义 HTTP 分析器」，填写实现了 [`xuantumiao-analyzer-v1`](docs/AI-INTERFACE.md) 的地址。
   - 点击「保存并测试」。测试会先保存当前设置，再向接口发送一个最小请求。本机模型和云端 API 会分别保存。
   - 在筛选台工具栏的「模型」下拉即可在本地与云端之间切换，下一次筛选生效。

3. **筛选与导出**
   - 回到「筛选台」，选好评价方案。
   - 先点「相似分组」：分组只生成预览哈希和相似组，不调用模型；完成后会自动切到「分组方式 → 相似组」。
   - 再点「筛选评价」进行评价；评价完成后，每组会自动标出「组内推荐」。已有评分时点击「重评全部」会先确认。
   - 也可以点橙色「筛选评价」右侧的小箭头，选择「相似分组并开始筛选评价」：插件会先完成分组，成功后再自动开始评价。
   - 用结论筛选 chips、排序和「分组方式」查看结果；点击任意照片查看细节并手动留弃。
   - 点击「导出」，选范围、分组方式和目标文件夹，开始复制。
   - 目标文件夹内的 `xuantumiao-export.json` 记录每张照片的综合分、结论、分组和原片位置。

### 示例：一次日常拍摄

```text
导入：素材 /Volumes/SD/DCIM  →  工作文件夹 ~/Pictures/2026-京都
筛选：筛选评价  →  方案「人像」  →  精选候选 18、待定 27、淘汰 126、未评 0
复核：把 p0042 从“淘汰”手动改为“留”
导出：范围“精选候选”，按“构图”分组  →  ~/Pictures/2026-京都/xuantumiao-export-20261231-213000
结果：三分法/ 12 张、引导线/ 4 张、留白/ 3 张，另有 xuantumiao-export.json
```

## 评价体系一览

三阶九维的完整定义、权重表、判断规则与模型提示词约定见 [docs/EVALUATION.md](docs/EVALUATION.md)。

| 阶 | 维度 | 一句话看什么 |
| --- | --- | --- |
| 技术底线 Skill | 对焦与清晰度 | 主体 / 眼睛是否合焦；区分有意虚化与脱焦 |
|  | 曝光与动态范围 | 高光溢出、阴影死黑、主体亮度；区分有意明暗风格 |
|  | 色彩与白平衡 | 肤色、白平衡、饱和度、色彩搭配与色偏 |
|  | 技术瑕疵 | 噪点、色散、污点、暗角、畸变、压缩与过度处理伪影 |
| 视觉表达 Craft | 构图与取景 | 视觉主次、取景裁切、边缘巡查、引导线与平衡 |
|  | 光线与影调 | 光的方向与质感、时机、阴影是否服务主体 |
|  | 主体与瞬间 | 眼神表情、姿态互动、决定性瞬间与表情状态 |
| 作品价值 Artistry | 叙事与情感 | 情绪氛围、故事、余味、地点与时代感 |
|  | 原创性与辨识度 | 视点、处理与个人风格是否服务于内容 |

结论不是模型自报的总分，而是插件用权重计算：

- **精选候选**：综合分 ≥ 7.5 且未触发任何门槛；
- **待定**：综合分在 5.5–7.4 之间且未触发门槛；
- **淘汰**：综合分 < 5.5，或触发门槛；
- **一票否决**：对焦分 < 4、曝光分 < 4、人物明确闭眼、主体明确脱焦。

五个方案（权重总和均为 100）：

| 维度 | 通用 | 人像 | 风光 | 活动 / 婚礼 | 街头 / 纪实 |
| --- | ---: | ---: | ---: | ---: | ---: |
| focus 对焦与清晰度 | 14 | 16 | 16 | 13 | 12 |
| exposure 曝光与动态范围 | 12 | 10 | 14 | 11 | 10 |
| color 色彩与白平衡 | 8 | 8 | 10 | 7 | 8 |
| technical 技术瑕疵 | 6 | 5 | 8 | 5 | 6 |
| composition 构图与取景 | 16 | 12 | 18 | 13 | 16 |
| light 光线与影调 | 12 | 12 | 14 | 10 | 12 |
| subject 主体与瞬间 | 14 | 16 | 6 | 18 | 14 |
| emotion 叙事与情感 | 10 | 12 | 7 | 14 | 12 |
| originality 原创性与辨识度 | 8 | 9 | 7 | 9 | 10 |

分类维度（模型只能从固定枚举中选键，避免分组时出现五花八门的自由文本）：

- 构图：三分法、中心构图、引导线、对称构图、框景、对角线、留白、重复与图案、充满画面、前后景层次、其他
- 影调：暗调、高调、中间调、高对比、低对比/柔和、剪影、其他
- 色彩：中性色、暖色、冷色、浓郁、低饱和、柔色/粉彩、黑白/单色、电影感、其他
- 光线：自然柔光、自然硬光、黄金时刻、蓝调时刻、逆光、侧光、顶光、阴天漫射光、弱光/夜景、人造光、棚拍布光、其他
- 题材：人像、风光、街头、建筑、静物、美食、生态/野生动物、旅行、活动/婚礼、纪实、体育、微距、时尚、家庭/儿童、夜景、抽象、其他
- 主体：自由文本主体 + 最多 6 个标签

## 模型接口：预留与替换

### 1. 云端 API（OpenAI 兼容）

插件调用 `POST {baseUrl}{path}`，默认 `path = /chat/completions`，采用标准 Chat Completions 视觉消息格式：

```json
{
  "model": "your-vision-model",
  "messages": [
    { "role": "system", "content": "…三阶九维评价体系与输出格式…" },
    { "role": "user", "content": [
      { "type": "text", "text": "请评价本组的 2 张照片…" },
      { "type": "text", "text": "PHOTO p0001：A_beach.jpg" },
      { "type": "image_url", "image_url": { "url": "data:image/jpeg;base64,…", "detail": "low" } }
    ] }
  ],
  "temperature": 0.2,
  "max_tokens": 1800,
  "stream": false
}
```

适用于 OpenAI、阿里云百炼兼容模式、硅基流动、OpenRouter 等远程 chat/completions 服务，也适用于任何兼容网关。不同厂商对 `max_tokens`、视觉消息格式、图片尺寸的支持可能不同，详见 [docs/AI-INTERFACE.md](docs/AI-INTERFACE.md)。

### 2. 本地模型（Ollama）

实现 `xuantumiao-analyzer-v1` 即可替换模型与推理管线：

```http
POST /your-analyzer
Content-Type: application/json

{
  "protocol": "xuantumiao-analyzer-v1",
  "request": "analyze",
  "profile": "general",
  "photos": [
    { "id": "p0001", "filename": "DSC01234.ARW", "preview": { "mimeType": "image/jpeg", "base64": "…" } }
  ]
}
```

返回相同的 `results` 结构（九维分数、flags、分类、评语）。`request: "ping"` 时返回 `{"ok": true}` 即可用于“保存并测试”。

完整字段、枚举、评分范围、错误处理和示例见 [docs/AI-INTERFACE.md](docs/AI-INTERFACE.md)。

### 本机部署（Ollama / LM Studio）

参考配置：在 macOS 上用 Ollama 运行 `qwen3-vl:8b-instruct-q4_K_M`（约 6.2 GB），服务监听 `127.0.0.1:11434`，上下文长度调到 16384。模型地址填 `http://127.0.0.1:11434/v1`，模型名按本机拉取的 tag 填写。这个配置不需要云端 API 密钥，照片预览不会离开本机。

「模型」页有独立的“本地模型”槽位，与云端 API 分开保存。可以在本机运行 Qwen3-VL 等开源视觉模型；照片预览不离开电脑，也没有按次调用费用。Apple Silicon 16 GB 内存建议 4B/8B 4-bit 版本、上下文至少 8192、每批 1 张；Ollama 的默认 4k 上下文需要调大，否则 1280px 预览加提示词可能被截断。

**自由切换**：本地模型和云端 API 的配置同时保存；在筛选台工具栏的「模型」下拉里可以一键切换，下次点击“筛选评价”就会使用新来源。模型页也可以切换并保存。完整步骤与参数见 [docs/AI-INTERFACE.md](docs/AI-INTERFACE.md)。

### 3. 自定义 HTTP 分析器（预留给任何模型）

实现 `xuantumiao-analyzer-v1` 即可替换模型与推理管线：

```http
POST /your-analyzer
Content-Type: application/json

{
  "protocol": "xuantumiao-analyzer-v1",
  "request": "analyze",
  "profile": "general",
  "photos": [
    { "id": "p0001", "filename": "DSC01234.ARW", "preview": { "mimeType": "image/jpeg", "base64": "…" } }
  ]
}
```

返回相同的 `results` 结构（九维分数、flags、分类、评语）。`request: "ping"` 时返回 `{"ok": true}` 即可用于“保存并测试”。

完整字段、枚举、评分范围、错误处理和示例见 [docs/AI-INTERFACE.md](docs/AI-INTERFACE.md)。

### 4. Agent 工具

插件把同一套服务方法暴露成工具，因此你可以直接对 DSH 里的 Agent 说：

- “从 `/Volumes/SD/DCIM` 导入今天的拍摄，原片复制到 `~/Pictures/2026-京都`。”
- “用风景方案筛选这个场次。”
- “把 p0012 留、p0013 弃。”
- “把精选候选按光线分组导出到 `~/Downloads/京都精选`。”

工具清单：

| 工具 | 用途 |
| --- | --- |
| `xuantumiao_scan` | 扫描 / 导入原片、创建场次 |
| `xuantumiao_analyze` | 用当前启用的模型按评价体系筛选 |
| `xuantumiao_sessions` | 列出场次与统计 |
| `xuantumiao_list` | 读取评分、结论、评语与分类，可过滤排序 |
| `xuantumiao_decide` | 人工留 / 待定 / 弃 / 清除人工判断 |
| `xuantumiao_export` | 按范围与维度分组复制原片 |

## 数据、隐私与安全

- **数据目录**：`~/.dsh/xuantumiao/`（遵循 `DSH_HOME`；可用环境变量 `XUANTUMIAO_HOME` 覆盖）。其中 `sessions/*.json` 保存场次与评分，`previews/` 是预览缓存，`settings.json` 保存设置与密钥。
- **密钥存储**：设置文件权限为 `600`，目录为 `700`。接口返回给浏览器的设置永远不含密钥原文，只返回“是否已保存”和末四位。
- **发出去的图片**：只有点击“筛选评价” / “重评全部”，或 Agent 调用 `xuantumiao_analyze` 时，才把最长边 1280px 的 JPEG 预览发送到你配置的接口。原片、原始目录结构与原始文件不上传。
- **视频**：不参与自动评分；视频海报在浏览器里由 `<video>` 直接读取原文件显示。
- **取消 / 失败**：取消导入会留下已经复制到工作文件夹的部分文件（源文件不受影响）；取消筛选时已完成的评分会保存，未完成的照片保持“未评”。
- **删除场次**：只删除 `~/.dsh/xuantumiao/sessions/<id>.json` 与预览缓存，不接触素材与工作文件夹中的原片。
- **停用插件**：面板、路由和工具会消失；原片、工作文件夹、导出结果与本机数据目录保留。

## 支持格式与已知限制

- **平台**：面向 macOS 上的 DSH（`package.json` 的 `os` 为 `darwin`）。RAW / HEIC 预览依赖 macOS 的 ImageIO（`sips`），视频播放依赖浏览器对系统编解码器的支持。
- **照片**：JPG/JPEG、PNG、WebP、TIFF、HEIC/HEIF、AVIF、BMP，以及常见 RAW（ARW、SRF、SR2、CR2、CR3、NEF、NRW、ORF、RW2、RAF、PEF、SRW、DNG、3FR、FFF、IIQ、X3F）。
- **视频**：MP4、MOV、M4V、AVI、MKV、WebM、MTS、M2TS、3GP。
- **RAW / HEIC 预览**：由 `sips`（ImageIO）生成；如果 ImageIO 不支持某个 RAW 格式，插件会提取文件中最大的内嵌 JPEG，再用 `sips` 压到最长边 1280px。极端罕见的 RAW 仍可能没有可用预览，但仍可正常复制和导出。
- **模型评分的局限**：它只能看 1280px 的 JPEG 预览，无法 100% 验证极限微距、深阴影细节或被缩略图抹掉的细微瑕疵；审美判断有主观性，**模型结论只是初选参考**。
- **相似分组**：视频不参与。分组与评价分开：先点「相似分组」计算 dHash 并归组，分组不调用模型；评价完成后才会刷新组内推荐，未评价时组内没有推荐。分组依据是 dHash、拍摄时间、文件名序列与同帧 RAW/JPEG；只有时间接近、编号相邻或同帧 RAW/JPEG 才会合并，不会仅凭画面相似跨日期归组；阈值偏保守，不做人脸/主体识别或语义级去重。组内推荐只参考 AI 结果，人工留弃不会改写推荐标记；导出暂不提供“只导组内推荐”的预设。
- **没有实现**：人脸识别与闭眼检测专用模型、XMP/IPTC 等附属文件复制、直接在插件里修图、上传/同步照片。网格一次渲染 120 张，更多内容通过“加载更多”显示；任务运行期间不能切换场次或修改评价方案。
- **界面语言**：面板与工具文案支持中英文；Host 端返回的部分校验/复制错误目前仍为中文。
- **目录选择器**：如果当前 DSH 环境没有提供目录选择器，可以直接手动输入文件夹路径。
- **视频 / 原始文件重命名**：插件不重命名、不写入原文件元数据。

## 安装

在 DSH 的 **Plugins → Add plugin** 里选择本仓库目录，或按 DSH 的本地 bundle 安装流程安装。安装后若面板未出现，刷新页面；更新已安装的 JavaScript 包后，按 DSH 提示重启。

> v0.5.0 将插件名称统一为「选图喵」；包名、工具前缀、数据目录、导出清单与协议名同步改为 `xuantumiao`。

## 目录结构

```text
index.js              Host 半片：挂载路由、注册工具
client.js             Web 客户端：选图喵、评价体系、模型设置
src/
  rubric.js           三阶九维、权重、门槛、分类枚举、提示词
  analyzer.js         OpenAI 兼容接口与自定义 HTTP 分析器
  scan.js             扫描、复制、路径与支持格式
  preview.js          sips / Quick Look 预览与格式回退
  similar.js          dHash、相似分组与组内推荐
  exporter.js         筛选结果复制、分组、manifest
  jobs.js             任务状态、取消与并发保护
  store.js            设置与会话的本地持久化
  service.js          核心业务服务
  http.js             受鉴权保护的 /xuantumiao 路由
  tools.js            Agent 工具
locale/               Plugin Manager 标题、描述与详情图
docs/                 评价体系、模型接口与展示图
```

## 参考与来源

评价体系不是凭空发明的，参考了：

- David Travis ARPS, **A series of checkpoints to appraise photographs**, Royal Photographic Society, 2024. [链接](https://rps.org/news/groups/landscape/news/newsletter-articles/2024-articles/july-2024/a-series-of-checkpoints-to-appraise-photographs/) — Skill / Craft / Artistry 三阶评估与“光、构图、情感、意图”等检查点。
- Adobe, **Select best images while importing with Assisted Culling** (Lightroom Classic). [链接](https://helpx.adobe.com/lightroom-classic/desktop/import-photos/assisted-culling-at-import.html) — 曝光问题、主体/眼部焦点、闭眼等筛选维度。
- Aftershoot, **How Does Aftershoot Decide Which Photos to Keep?** 与 **Technical Answers About Aftershoot**. [链接](https://aftershoot.com/blog/how-aftershoot-decides-which-photos-to-keep/) — 相似组、闭眼、模糊、高光与“Selected / Highlights / Maybe”等分组思路（我们借用了门槛与“保留而非删除”的原则，没有复制其产品实现）。
- 摄影 culling 实践与工程实现讨论（如 Lightroom Classic 辅助剔除、Face/eye 质量、曝光与连拍去重） — 用于确定“先筛技术废片，再谈审美”的工作流顺序。

详细的结构化总结见 [docs/EVALUATION.md](docs/EVALUATION.md)。

## License

[MIT](LICENSE)
