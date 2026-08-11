# 部署指南

将「简历通关器」部署为可公开访问的 Web 应用，他人通过链接即可使用。

## 前置要求

- Node.js 18+
- pnpm（推荐）或 npm
- 一个 OpenAI 兼容的 API Key（OpenAI / DeepSeek / 通义千问 / Moonshot 等）

## 本地开发

**方式 A：在项目根目录（推荐）**

```bash
pnpm install
cp web/.env.example web/.env.local
# 编辑 web/.env.local，填入 API Key

pnpm dev
```

**方式 B：在 web 目录**

```bash
cd web
cp .env.example .env.local
# 编辑 .env.local，填入 API Key

pnpm install
pnpm dev
```

浏览器打开 http://localhost:3000

### 本地使用

1. 首页选择工具 → 粘贴内容或点「加载示例」→ 点「开始分析」
2. 示例内容来自 `web/templates/` 目录
3. 未配置 `OPENAI_API_KEY` 时会报错，请先完成环境变量配置

### 环境变量

| 变量 | 必填 | 说明 |
|------|------|------|
| `OPENAI_API_KEY` | 是 | API 密钥 |
| `OPENAI_BASE_URL` | 否 | API 地址，默认 `https://api.openai.com/v1`。DeepSeek 示例：`https://api.deepseek.com/v1` |
| `AI_MODEL` | 否 | 模型名称，默认 `gpt-4o-mini`。DeepSeek 示例：`deepseek-chat` |

## 部署到 Vercel（推荐）

1. 将项目推送到 GitHub
2. 登录 [vercel.com](https://vercel.com)，Import 该仓库
3. **Root Directory** 设置为 `web`
4. 在 Environment Variables 中添加：
   - `OPENAI_API_KEY`
   - `OPENAI_BASE_URL`（如使用国内 API）
   - `AI_MODEL`
5. 点击 Deploy

部署完成后获得 `https://your-app.vercel.app` 链接，分享给他人即可使用。

## 部署到其他平台

任何支持 Next.js 的平台均可：

- **Railway / Render / Fly.io**：Root 目录选 `web`，配置同上环境变量
- **自有服务器**：

```bash
cd web
pnpm install
pnpm build
pnpm start
# 默认端口 3000，可用 nginx 反代
```

## 作为模板 Fork 给他人

他人 Fork 后需要：

1. 配置自己的 API Key（费用由 Fork 者承担）
2. 按上述步骤部署
3. （可选）修改 `web/templates/` 下的示例文件，定制 Web 端「加载示例」内容
4. （可选）同步修改根目录 `templates/`（供 Cursor 工作流使用）
5. （可选）修改 `web/src/lib/prompts.ts` 调整 AI 行为

## 项目结构

```
简历通关器/
├── web/                     ← Web 应用（部署此目录）
│   ├── src/app/             ← 页面与 API
│   ├── src/lib/             ← 工具定义与 AI Prompt
│   ├── templates/           ← Web 端示例（「加载示例」读取）
│   └── .env.example
├── templates/               ← Cursor 工作流示例（复制到 data/）
├── data/                    ← 私人数据（gitignore，勿提交）
├── .agents/skills/          ← Cursor Agent Skills
└── DEPLOY.md                ← 本文件
```

## 安全建议

- 不要将 `.env.local` 提交到 Git
- 公开部署时建议在 Vercel 设置访问密码或 IP 限制（Pro 功能）
- 告知用户：简历内容会发送到 AI 服务商，请勿输入身份证号等敏感信息
