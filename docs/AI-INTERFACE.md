# AI 接口与预留协议

选图喵把“用什么模型看照片”做成可替换层。界面、评价体系、门槛与导出都只依赖统一的结果结构，不依赖某一家厂商的 SDK。

当前同时保存三套外部 AI 接入方式，外加 Agent 工具调用：

1. **本地模型（Ollama 兼容）**：在本机运行 Qwen3-VL 等视觉模型，预览不离开电脑。
2. **云端 API（OpenAI 兼容）**：填地址、模型与密钥即可，适合追求速度或使用云端旗舰模型。
3. **自定义 HTTP 分析器**：实现 `xuantumiao-analyzer-v1`，可接私有服务或批量推理服务。
4. **DSH Agent 工具**：对话里的模型通过 `xuantumiao_analyze` 等工具使用同一套服务。

本地模型和云端 API 的配置分别保存，互不覆盖。可以随时通过「模型」页切换，或在筛选台工具栏的「模型」下拉里一键切换；下一次点击“筛选评价”就使用当前启用的来源。

> 修改接口配置不需要重新装插件。保存后下一次筛选即生效。
> 接口凭据只保存在 Host 端的内存与 `~/.dsh/xuantumiao/settings.json`（权限 600），不会出现在浏览器设置响应、工具结果、日志或 AI 提示词里。

---

## 1. 云端 API（OpenAI 兼容）

### 1.1 配置

| 字段 | 说明 |
| --- | --- |
| `baseUrl` | 接口根地址，例如 `https://api.openai.com/v1`、`https://dashscope.aliyuncs.com/compatible-mode/v1`、`https://openrouter.ai/api/v1` |
| `path` | 请求路径，默认 `/chat/completions`；如果 `baseUrl` 已经包含该路径，不会重复拼接 |
| `model` | 模型名，原样传给服务端 |
| `apiKey` | 可选；填写后作为 `Authorization: Bearer <key>` 发送。本地免鉴权服务可留空 |
| `detail` | 图片细节档位：`low`（默认，省 token）、`high`（更利于表情/焦点判断）、`auto` |
| `batchSize` | 每次请求的图片数，1–4；云端默认 2，本地默认 1；每张图仍是独立的评价对象 |
| `maxTokens` | 单次请求的最大输出 token，256–8192，默认 1800 |
| `timeoutSec` | 单次请求超时，10–600 秒，云端默认 120，本地默认 300 |
| `outputLanguage` | 写评语的语言：`zh`（默认）或 `en`；不影响界面语言 |

### 1.2 请求

`POST {baseUrl}{path}`，`Content-Type: application/json`。消息结构：

```json
{
  "model": "vision-model",
  "messages": [
    {
      "role": "system",
      "content": "你是资深摄影编辑……三阶九维评价体系……只输出 JSON……"
    },
    {
      "role": "user",
      "content": [
        { "type": "text", "text": "请评价本组的 2 张照片：p0001（A.jpg）、p0002（B.jpg）。\n权重：……" },
        { "type": "text", "text": "PHOTO p0001：A.jpg" },
        { "type": "image_url", "image_url": { "url": "data:image/jpeg;base64,…", "detail": "low" } },
        { "type": "text", "text": "PHOTO p0002：B.jpg" },
        { "type": "image_url", "image_url": { "url": "data:image/jpeg;base64,…", "detail": "low" } }
      ]
    }
  ],
  "temperature": 0.2,
  "max_tokens": 1800,
  "stream": false
}
```

说明：

- 预览图由插件在本机生成（需要 macOS 的 ImageIO/sips），最长边 1280px、JPEG、质量 82；即使是 RAW 文件里的内嵌预览也会再压到 1280px。**不会发送原片**。
- 发送的只有预览图和文件名；不发送原始文件路径、拍摄地点、相机元数据。
- 系统提示词完整包含三层九维定义、评分锚点、意图判断规则、四道一票否决门槛、分类枚举与输出 JSON 结构。见 [EVALUATION.md](EVALUATION.md) 与实际代码 `src/rubric.js` 的 `buildSystemPrompt`。
- 如服务要求仅一个系统消息或要求把图片放在同一文本块内，可在自定义分析器里适配，或使用兼容层；插件不承诺兼容所有非标准网关。

### 1.3 响应

标准 Chat Completions 响应：

```json
{
  "id": "chatcmpl-…",
  "model": "vision-model-2026-01",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "{\"results\":[{\"id\":\"p0001\",\"scores\":{…},…}]}"
      }
    }
  ]
}
```

插件会：

- 同时接受字符串或内容分块数组形式的 `content`。
- 去除 Markdown 代码围栏；忽略 JSON 前后的解释性文字，取最外层 `{…}` 或 `[…]`。
- 接受 `{"results":[…]}`, `{"photos":[…]}`, `{"items":[…]}`, 裸数组，或预期的对象映射。
- 以 `results[].id` 对齐输入照片；缺失 id 时按返回顺序兜底，但仍会对缺失/格式错误的单张照片单独重试。
- 若首轮整批失败，任务失败；若之前已有成功结果，则批次失败时改为逐张重试，避免一张坏图拖垮整批。
- 可重试错误（408、409、425、429、5xx 和网络错误）最多重试 2 次；重试前等待约 0.6s、1.2s，并响应取消信号。
- 401/403/404 等客户端错误不重试，直接把服务端的简短错误信息显示给用户；**不包含密钥**。

### 1.4 常见服务注意点

- OpenAI、阿里云百炼、硅基流动、OpenRouter 等通常支持上述格式；模型必须支持图片输入。
- 本地 Ollama / LM Studio 也兼容这套消息结构，但请使用下一节的独立“本地模型”槽位；本地模型默认 `batchSize=1`、`timeoutSec=300`。
- 某些推理服务只接受 `max_completion_tokens` 而不是 `max_tokens`、或不允许带 `system` 消息；若是如此，请使用自定义分析器做薄适配。
- 部分服务会返回 JSON 被截断的结果。请把 `maxTokens` 调到足够容纳整批评分（单张通常需要数百 token）。输出不完整会按该批失败处理。

### 1.5 本机模型：Ollama / LM Studio

本地视觉模型使用独立的 **“本地模型（Ollama 兼容）”** 槽位，与云端 API 的地址、模型和密钥分开保存，不需要 API Key。以 Apple Silicon Mac 为例：

**Ollama**

1. 安装 Ollama（`qwen3-vl` 需要较新的 Ollama，按其模型页说明升级）。
2. 拉取一个视觉模型。16 GB 统一内存的 Mac 建议从 4B 或 8B 的 4-bit 量化版本开始：
   ```bash
   ollama pull qwen3-vl:8b-instruct-q4_K_M
   # 内存紧张或想更快：
   ollama pull qwen3-vl:4b
   ```
3. **把上下文长度调到至少 8192，推荐 16384。** Ollama 的默认上下文通常只有 4096；OpenAI 兼容端点不读取请求里的 `num_ctx`，而 1280px 预览 + 九维提示词很容易超过 4k 并导致截断。可通过启动环境变量 `OLLAMA_CONTEXT_LENGTH=16384`（Ollama App 可在设置里调整）重启 Ollama 生效。
4. 在选图喵的「模型」页选择“本地模型”：

   | 字段 | 值 |
   | --- | --- |
   | 接口地址 | `http://127.0.0.1:11434/v1` |
   | 请求路径 | `/chat/completions` |
   | 模型 | `qwen3-vl:8b-instruct-q4_K_M`（与 `ollama list` 中的名称一致） |
   | 图片细节档位 | `low`（本地服务可能忽略；预览本身已限制为 1280px） |
   | 每批图片数 | `1`（本地 16 GB 内存不建议并发多图） |
   | 最大输出 token | `1800` |
   | 超时（秒） | `300`（第一次调用含模型加载，可能较慢） |
   | 评语语言 | 简体中文 |

5. 点击“保存并测试”。之后先拿 10–20 张照片跑一轮，确认返回 JSON 稳定、内存够用，再跑整场。首次调用会加载模型，可能几十秒；保存并测试也遵循你设置的超时时间。

**同时保留云端 API**：再切到“云端 API（OpenAI 兼容）”卡片，填入 API 地址、模型和密钥并保存即可；两套配置不会互相覆盖。之后在筛选台工具栏把「模型」切到云端 API，点击“筛选评价”就会用云端；切回“本地模型”则使用 Ollama。切回云端前，建议先跑一次“保存并测试”。

**LM Studio**

在 LM Studio 里下载 Qwen3-VL 的 MLX/GGUF 4-bit 版本，加载时把上下文长度设为至少 8192（推荐 16384），启动 Local Server，然后在选图喵的“本地模型（Ollama 兼容）”槽位使用 `http://127.0.0.1:1234/v1` 作为接口地址即可（端口以 LM Studio 显示为准）。LM Studio 在 Apple Silicon 上可用 MLX 后端，速度通常更快；同样建议 `batchSize=1`。

**内存与质量边界**

- 8B 4-bit 模型文件约 6 GB；加上 16k 上下文，运行时可能占用约 10 GB 或更多统一内存。若同时打开 Lightroom、浏览器和 DSH，16 GB 机器可能吃紧；可改用 4B 或关闭其他应用。30B/32B 及更大的模型不适合 16 GB 机器。
- 本地 8B 模型在闭眼、眼神、极浅景深等细粒度判断上通常不如云端旗舰模型；它更适合作为“初选 + 分类”的本地低成本方案，精选候选仍应人工复核。选图喵仍会用相同的九维校验、门槛与人工覆盖逻辑处理它的输出。
- 模型输出若不符合 JSON 或缺少维度，插件会尝试单张重试并在照片上显示失败原因，不会伪造评分。

---

## 2. 自定义 HTTP 分析器：xuantumiao-analyzer-v1

### 2.1 调用约定

- 方法：`POST`，`Content-Type: application/json`。
- 认证：如果配置了 Token，按配置的 Header 名与前缀发送，默认 `Authorization: Bearer <token>`；可改为如 `X-API-Key`、空前缀。
- 地址、Token、Header、每批图片数（1–8）、超时（10–600 秒）与评语语言在「模型」页设置。
- 服务端必须同步返回 JSON；如果底层任务是异步的，请在你的服务里等待完成后再返回。
- 不要求 CORS（请求由 DSH Host 发出）。

### 2.2 探测请求

用于「保存并测试」：

```json
{ "protocol": "xuantumiao-analyzer-v1", "request": "ping" }
```

成功响应：

```json
{ "ok": true, "message": "optional status text" }
```

非 `ok: true` 或非 2xx 都会在界面中报告为连接测试失败。

### 2.3 分析请求

```json
{
  "protocol": "xuantumiao-analyzer-v1",
  "request": "analyze",
  "profile": "general",
  "rubric": {
    "version": "1.0",
    "thresholds": {
      "pick": 7.5,
      "maybe": 5.5,
      "gates": { "focus": 4, "exposure": 4 }
    },
    "gateLabels": { "focus": { "zh": "对焦分低于 4", "en": "Focus score below 4" } },
    "dimensions": ["focus", "exposure", "color", "technical", "composition", "light", "subject", "emotion", "originality"]
  },
  "outputLanguage": "zh",
  "photos": [
    {
      "id": "p0001",
      "filename": "DSC01234.ARW",
      "kind": "image",
      "width": null,
      "height": null,
      "preview": {
        "mimeType": "image/jpeg",
        "base64": "/9j/4AAQSkZJRgABAQAAAQABAAD…"
      }
    }
  ]
}
```

字段：

- `profile`：五个方案之一——`general`、`portrait`、`landscape`、`event`、`street`。请求里的 `rubric` 永远是最新权重、门槛与枚举的权威来源；如果只想支持基本协议，可按 `general` 权重实现，但建议把请求中的 `rubric` 传给模型。
- `photos[].preview` 永远是最长边 1280px 的 JPEG（`image/jpeg`）；`kind` 目前恒为 `image`（视频不会被发送）。
- `width` / `height` 可能为空，不要依赖。
- 每批最多 8 张（取决于设置），每张仍应独立评分；`id` 必须出现在返回结果中。
- 超时时间由插件控制；取消任务时连接会被中止。超时或中止不应被当作图片评分失败。

### 2.4 成功响应

```json
{
  "results": [
    {
      "id": "p0001",
      "scores": {
        "focus": 8,
        "exposure": 7.5,
        "color": 8,
        "technical": 8,
        "composition": 7,
        "light": 8,
        "subject": 7,
        "emotion": 7,
        "originality": 6
      },
      "flags": {
        "eyesClosed": false,
        "missedFocus": false,
        "motionBlur": false,
        "overexposed": false,
        "underexposed": false,
        "severeNoise": false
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
}
```

### 2.5 字段与校验规则

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 对应请求中的照片 id；缺失时插件按顺序兜底，但强烈建议始终返回 |
| `scores` | object | 是 | 九个维度各 0–10 的数字；推荐 1–10；若返回 11–100，插件会按 0–100 归一化除以 10；超过 100 会被截断到 10；非数字直接判该张失败 |
| `flags` | object | 否 | 缺失的布尔字段按 `false`；`eyesClosed` 与 `missedFocus` 为硬门槛；其他为提示信息 |
| `summary` | string | 否 | 最长 400 字，用于列表和细节页 |
| `strengths` / `improvements` | string[] | 否 | 最多各 5 条 |
| `categories.composition.primary` 等 | string | 是 | 构图、影调、色彩、光线、题材五个维度必须有 primary；未知值回退为 `other` |
| `categories.*.secondary` | string[] | 否 | 最多保留 3 个去重后的补充值；`other` 会被丢弃 |
| `categories.subject` | object 或 string | 否 | `{ "primary": "...", "tags": ["..."] }`；标签最多 6 个 |

**重要：插件不读取模型自报的总分或结论。** `overall`、`verdict`、`gateFailures` 由 Host 端按 `src/rubric.js` 重新计算：

- `overall`：九维分数按当前方案权重加权平均（保留一位小数）。
- `gateFailures`：`focus < 4`、`exposure < 4`、`flags.eyesClosed`、`flags.missedFocus`。
- `verdict`：任一 gate 触发即为 `reject`；否则 `overall >= 7.5` 为 `pick`，`>= 5.5` 为 `maybe`，其余为 `reject`。
- 手动留/待定/弃（`manualVerdict`）另行保存；导出与计数使用人工优先的最终结论，但 AI 原始结论与评分保留。

缺失、非数字、无法解析的 JSON 视为该照片评分失败；插件会尝试逐张重试，失败信息显示在照片卡片与细节页（`aiError`），不会伪造分数。

### 2.6 错误响应与重试

- 非 2xx：响应体前 500 字会作为错误信息截断显示；408/409/425/429/5xx 与网络错误重试 2 次。
- 2xx 但 JSON 无法解析、缺少 `results`、条目格式错误：按失败处理并重试（规则见上）。
- 请避免在错误响应或日志中回显用户 Token。
- 结构化错误可返回：`{"error":{"message":"..."}}`；插件会读取 `error.message` 作为详情。

### 2.7 版本演进

- 协议的 `protocol` 字符串固定为 `xuantumiao-analyzer-v1`。
- 新增字段会保持向后兼容；请求里的 `rubric.version` 可用于判断规则版本。
- 破坏性变更会使用新协议名（如 `xuantumiao-analyzer-v2`），插件会在主版本中提供并行支持后再迁移。

---

## 3. Agent 工具（同一 Host 服务）

以下工具由 `src/tools.js` 注册，调用 `src/service.js` 中与界面相同的业务方法：

| 工具 | 与界面的关系 | 关键约束 |
| --- | --- | --- |
| `xuantumiao_scan` | 对应「导入一次拍摄」 | 参数路径由用户指定；不移动、不删除；与正在运行的导入互斥 |
| `xuantumiao_analyze` | 对应「筛选评价 / 重评全部」 | 需要已配置模型；会向模型服务发送预览图；应只在用户要求时调用 |
| `xuantumiao_sessions` | 无界面等价操作，便于接续旧场次 | 只读 |
| `xuantumiao_list` | 无界面等价操作，返回每张的 id、分数与评语 | 只读；不返回本地路径 |
| `xuantumiao_decide` | 对应细节面板的人工留/弃 | 只改变 `manualVerdict`；导出以它为准 |
| `xuantumiao_export` | 对应「导出」 | 目标文件夹由用户明确给出；只复制；同场次同时只允许一个任务 |

工具返回给模型的 `summary` 会提醒“结论是初选参考，不是最终审美判断”。工具调用也遵循 DSH 的取消 / 审批机制。

---

## 4. 更换模型的检查清单

1. 你的服务能接收 JSON 与 base64 图片，或在 OpenAI 兼容模式下支持 `image_url`。
2. 模型在系统提示词要求下能稳定输出指定 JSON；建议先用 2–4 张照片验证。
3. 单张评分的输出 token 留够；不足会被截断。
4. 先用「保存并测试」确认连接，再回到筛选台点击筛选。
5. 如果结果 JSON 经常格式异常，可在自定义分析器里做 schema 约束与重试，插件只负责协议级重试。
6. 任何“总分/结论”字段都会被忽略；不要试图通过返回 `overall` 绕过插件权重。
