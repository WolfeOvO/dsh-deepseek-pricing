# dsh-deepseek-pricing

在 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）的会话视图栏里新增 **定价** 标签，把 DeepSeek API 的官方价格做成一张可随时查看的价目表，并按当前会话的真实 token 用量估算费用。

价格不是写死在界面里的：Host 半区会读取 DeepSeek API Docs 的官方定价 Markdown，解析后通过同源接口提供给浏览器；中文界面读取中文官网，英文界面读取英文官网。官网不可达时回退到安装时保存的官方快照，并明确标注数据可能过期。

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![dsh](https://img.shields.io/badge/dsh-0.2.x-black.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![node](https://img.shields.io/badge/node-%3E%3D20-5fa04e.svg)](package.json)
[![tests](https://github.com/WolfeOvO/dsh-deepseek-pricing/actions/workflows/ci.yml/badge.svg)](https://github.com/WolfeOvO/dsh-deepseek-pricing/actions/workflows/ci.yml)

![定价标签](docs/pricing.png)

![本次会话费用](docs/session-cost.png)

## 功能

- **本次会话费用**：读取当前会话的 tokenUsage 与 modelSelection，用实际缓存命中、缓存未命中、输出 token 数乘以当前模型对应的官网单价；按当前时段给出估算，并同时显示全高峰 / 全空闲总额。
- **模型价格**：缓存命中输入、缓存未命中输入、输出，分别展示空闲时段与高峰时段价格。
- **官方模型信息**：模型版本、上下文长度、最大输出、并发限制、能力矩阵。
- **其他 API 价格**：Search / Fetch、文件解析与 OCR、语音合成与识别。
- **官方计费说明**：保留官网的脚注、高峰时段说明与价格调整提示。
- **实时跟随官网**：Host 端拉取官方 `.md` 页面，默认缓存 10 分钟；支持 `ETag` 条件请求与手动刷新。
- **离线兜底**：官网不可达时使用随包快照，并在界面顶部显示黄色提示；不会把旧价格伪装成最新价格。
- **中英双语**：跟随 DSH 当前语言，自动切换官网数据源与界面文案。
- **无构建步骤**：浏览器半区是手写的 lazy-CJS 模块，修改 `lib/client.js` 后刷新页面即可。

## 安装

从 GitHub 安装：

```bash
dsh plugin --profile web add github:WolfeOvO/dsh-deepseek-pricing
```

从本地克隆安装：

```bash
git clone https://github.com/WolfeOvO/dsh-deepseek-pricing
dsh plugin --profile web add ./dsh-deepseek-pricing
```

如果使用图形化的插件管理器，选择安装本地插件并指向本目录即可。安装后 profile 会增加：

```yaml
- insert:
    - id: deepseek-pricing
      name: dsh-deepseek-pricing
```

刷新已打开的 DSH 页面，不需要重启服务。若使用其他 profile，把 `--profile web` 换成对应 profile 名。

卸载：

```bash
dsh plugin --profile web remove dsh-deepseek-pricing
```

## 使用

1. 打开任意会话。
2. 在会话头部的视图栏点击 **定价**（英文界面为 **Pricing**）。
3. 页面加载后显示当前语言对应的官网价格；点击 **刷新** 可立即重新请求（Host 端有 30 秒强制刷新冷却）。
4. 点击 **查看官网** 打开对应的官方定价页。

## 会话费用怎么算

会话卡片使用 DSH 标准的 `tokenUsage` 与 `modelSelection` 投影，不使用估算的字符数：

```text
费用 = 缓存命中输入 × 缓存命中单价
     + (缓存未命中输入 + 缓存写入) × 缓存未命中单价
     + 输出 × 输出单价
```

- 单价来自当前语言对应的官网价目表，单位是“每百万 tokens”。
- 模型 ID 会映射到官网列，例如 `deepseek-v4.1-flash` / `deepseek-v4-flash` → `deepseek-flash`。
- 当前时段按北京时间判断：周一至周五 09:00–12:00、14:00–18:00 为高峰，其余为空闲；法定节假日未单独处理。
- 会话跨越高低峰时，卡片同时显示“全部按高峰”和“全部按空闲”的总额，实际费用落在两者之间。
- 当前会话由第三方提供方（例如 `fcy-deepseek`）承载时，卡片会注明“按 DeepSeek 官方价估算”，实际账单以提供方为准。

## 数据链路

```text
api-docs.deepseek.com/.../pricing.md
        │  Host: fetch + parse + 10 min cache
        ▼
GET /dsh-deepseek-pricing/pricing.json?lang=zh|en
        │  同源 JSON
        ▼
浏览器半区 conversation.view = "pricing"
```

浏览器不直接访问 `api-docs.deepseek.com`，因为该站点不返回 CORS 头。Host 路由只返回解析后的公开价格数据，不接收任何任意 URL。

### 同步策略

| 情况 | 行为 |
| --- | --- |
| 缓存 10 分钟内 | 直接返回内存缓存 |
| 缓存超过 10 分钟 | 重新请求官网；带 `If-None-Match` |
| 官网返回 `304` | 复用上次内容，刷新检查时间 |
| 官网请求失败且有缓存 | 返回上次成功数据，标记 `stale` |
| 官网请求失败且无缓存 | 返回 `lib/fallback.js` 中的官方快照，标记 `stale` |
| `?refresh=1` | 跳过 TTL，但 30 秒内只允许一次强制刷新 |

### 更新离线快照

```bash
node scripts/update-fallback.mjs
```

脚本会同时抓取中英文官方页面并重写 `lib/fallback.js`。该文件由脚本生成，不建议手改。

## 结构

```text
.
├── cordis.patch.yml        # 插入 Host Loader 行
├── lib/
│   ├── index.js            # Host：官方抓取、缓存、同源 JSON 路由
│   ├── parse.js            # 官方 Markdown 表格解析
│   ├── fallback.js         # 安装时官方快照（脚本生成）
│   └── client.js           # 浏览器：定价视图与样式
├── scripts/
│   └── update-fallback.mjs # 重新抓取并生成 lib/fallback.js
├── test/parse.test.mjs     # 解析、快照与包清单测试
└── package.json            # dsh.bundle + dsh.client 声明
```

## 开发

需要 Node.js 20 或更新版本。仓库没有构建依赖，测试直接跑解析器与随包快照：

```bash
npm test          # 等价于 node --test
```

CI 在 `.github/workflows/ci.yml` 中运行同一组测试，并对 `lib/` 做语法检查。

## 兼容性

- 面向 DSH `0.2.2-rc.5`。
- 依赖 `conversation.view`、`locale`、`webServer` 这些公开契约。
- 使用 `@deepseek-ai/dsh-client-locale` 提供的语言服务；不修改会话、消息、工具调用或历史记录。
- Host 端只发起一个固定域名的 GET 请求，不执行远程脚本。

## 相关插件

- [dsh-session-overview](https://github.com/WolfeOvO/dsh-session-overview)：同一会话视图栏里的只读会话概览。

## English

Adds a **Pricing** tab to the DeepSeek Harness conversation view. The host half fetches the official DeepSeek pricing Markdown, parses the model matrix, caches it for ten minutes with `ETag` revalidation, and serves a same-origin JSON snapshot; the browser half renders the price table and estimates the current session's cost from the real `tokenUsage` and `modelSelection` projections. If the docs site is unreachable the packaged snapshot is shown and clearly marked as stale. UI strings follow the DSH locale (Chinese/English).

## License

MIT
