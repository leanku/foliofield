# 部署

部署前在 `astro.config.mjs` 中把 `site` 设为生产 URL。sitemap、RSS、llms.txt、robots.txt 均由此值派生，改一处全站生效。

## GitHub Pages

用 `npm ci && npm run build` 构建，然后发布 `dist/` 目录。若部署为项目站点（`用户名.github.io/仓库名`），需设置 Astro 的 `base` 选项为仓库路径。

## Cloudflare Pages

构建命令 `npm run build`，输出目录 `dist`。本站为纯静态输出（`output: 'static'`），无需任何 adapter。

## 注意事项

- Node 版本需 ≥ 22（构建机建议直接使用项目 `.nvmrc` 或 CI 默认 Node 24）。
- 部署平台若支持，确认 `site` 与实际访问域名一致；robots.txt 端点会读取 Astro 的 `site` 配置生成。
- 正式部署后，访客访问未知路径才会展示站点自己的 `404.html`（本地静态预览看不到该效果）。
