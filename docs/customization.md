# 定制

站点级信息统一收敛在 `src/config/site.ts`，改文案、换头像、调社交链接都只动这一处，全站自动跟随。

```ts
export const site = {
  name: '你的名字',
  brand: '站点名',
  role: '你的身份',
  description: '一句话简介。',
  location: '城市，国家',
  email: undefined,          // 填写后首页与联系页展示
  url: 'https://your-domain.example',
  avatar: '/images/gravatar.jpg',   // 全站头像，替换 public 下的文件即可
  socials: [{ label: 'GitHub', href: 'https://github.com/your-handle' }],
  bio: { zh: '联系页自述，支持 <strong>/<a> 内联标记；置空则整块不渲染。', en: '...' },
};
```

原则：只写真实存在的链接与联系方式。首页呈现由墨系组件组合而成（`src/components/ink/`），不需要某个部分时从页面中移除对应片段即可；生产域名在 `astro.config.mjs` 的 `site` 配置，是 sitemap、RSS、llms.txt、robots.txt 的唯一事实源。
