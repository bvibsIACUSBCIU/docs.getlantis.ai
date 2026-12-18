# Lantis Docs

使用 Astro 和 Starlight 构建的多语言静态文档站，默认英文，提供 Español 和简体中文。界面风格参考 getlantis.ai，文档结构参考 Modelflare Docs。建议使用 Node.js 24 LTS 和 npm。

```sh
npm ci
npm run dev
```

开发时打开终端提示的本地地址。要测试全文搜索，请先运行 `npm run build`，再运行 `npm run preview`。静态部署目录为 `dist/`。

## Cloudflare Workers 部署

使用 Workers Static Assets，只发布 `dist/`，不需要 SSR 适配器或 Lantis API 密钥。首次部署前执行 `npx wrangler login` 和 `npx wrangler whoami`，确认目标账号。

- `npm run deploy:check`：重新构建并执行 Wrangler 预检，不上传文件。
- `npm run deploy`：重新构建并部署到 `lantis-docs`。
- 正式域名 `docs.getlantis.ai` 和 Worker 名称由 `wrangler.jsonc` 管理。

### 从 GitHub 自动更新

在现有 `lantis-docs` 的 Settings → Builds 中连接 GitHub 仓库 `bvibsIACUSBCIU/docs.getlantis.ai`。生产分支选 `main`，根目录 `/`，构建命令 `npm run build`，部署命令 `npx wrangler deploy`，关闭非生产分支的预览构建。首次连接需授权 Cloudflare Workers & Pages GitHub App 访问此仓库。

连接后，推送或合并到 `main` 即触发生产发布。在 GitHub 提交检查或 Cloudflare Builds 中确认构建结果，不需要再手动运行 `npm run deploy`。不要同时启用 GitHub Actions 部署。

## 维护文档

- 英文文档放在 `src/content/docs/`，西班牙语和中文使用 `es/`、`zh/` 子目录并保持相同路径。文档标题和 description 会渲染到正文顶部。
- 目录采用显式配置：新建 Markdown 或 MDX 文件后，在 `astro.config.mjs` 的 sidebar 中加入英文路径，译文会自动关联。
- 界面文案与组件在 `src/components/`，主题与响应式布局在 `src/styles/docs.css`。
- 发布前请用测试账号核实 API 基址、控制台入口、支持的模型 ID 及客户端请求示例。不要将真实密钥写入文档。
