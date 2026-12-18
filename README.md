# Lantis Docs

使用 Astro 和 Starlight 构建的多语言静态文档站，默认英文，提供 Español 和简体中文。界面风格参考 getlantis.ai，文档结构参考 Modelflare Docs。建议使用 Node.js 24 LTS 和 npm。

```sh
npm ci
npm run dev
```

开发时打开终端提示的本地地址。要测试全文搜索，请先运行 `npm run build`，再运行 `npm run preview`。静态部署目录为 `dist/`。

## 维护文档

- 英文文档放在 `src/content/docs/`，西班牙语和中文使用 `es/`、`zh/` 子目录并保持相同路径。文档标题和 description 会渲染到正文顶部。
- 目录采用显式配置：新建 Markdown 或 MDX 文件后，在 `astro.config.mjs` 的 sidebar 中加入英文路径，译文会自动关联。
- 界面文案与组件在 `src/components/`，主题与响应式布局在 `src/styles/docs.css`。
- 发布前请用测试账号核实 API 基址、控制台入口、支持的模型 ID 及客户端请求示例。不要将真实密钥写入文档。
