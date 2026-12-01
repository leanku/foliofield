# 更新日志

本项目所有显著变更将记录在此文件。

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [0.0.3] - 2026-12-01

### 变更

- 子页主题按钮改 SVG 图标（半圆/太阳/月亮随状态显隐），与首页统一；头部按钮提到 44×44
- 作品区链接：GitHub 仓库显示「GitHub」，官网显示域名，详情页只留箭头
- 方印印文改为山字印

### 修复

- 首页滚动停在章节边界时场景横跳（切换加滞回）
- 移动端地址栏收展引发的滚动抖动（粒子画布锚定 100lvh，触屏端纯高度变化零响应）
- 触屏端点击主题/语言按钮后悬停背景残留（hover 限定真悬停设备）
- 移动端作品卡标题大于区块标题的层级倒挂（28px → 20px）

## [0.0.2] - 2026-12-01

### 新增

- 全站控制台签名：ASCII 双峰 + 版本徽章（构建时从 package.json 注入）+ 可点击仓库链接，配色跟随主题
- 回到顶部改为圆形图标钮（SVG 箭头，触屏 44px）
- 移动端头部主题/语言按钮放大至 40×40
- 文章可选 `updated` 字段；项目可选 `year`、`creator` 字段

### 变更

- 首屏粒子可读性优化：移动端密度提升（170×135 → 200×150），点径补偿只随首屏生效，梯田/星尘保持细点锐度
- 末章随视口拉伸，页脚贴底

### 修复

- 移动端文章/项目详情页被宽代码块撑破截断
- 移动端首页因地址栏收展引发滚动跳动
- 高屏机型页脚悬空离底部导航过远

## [0.0.1] - 2026-11-30

### 新增

- Astro 7 静态站点：中英双语路由（`/` 与 `/en/`），首页、作品、文字、联系
- 水墨首页：Three.js 粒子场随滚动经历 山形 → 梯田 → 行云 → 方印 四幕，含指针视差、canvas 回退、reduced-motion 支持与离屏暂停
- 子页 InkShell 布局：章节导航栏、主题三档切换（跟随系统/浅色/深色）与墨晕过渡、语言切换
- 项目列表（状态标签）与详情页（封面、档案栏）
- 博客：Shiki 代码高亮、双语文章、上下篇导航
- SEO 全套：canonical/hreflang、Open Graph/Twitter 卡片、JSON-LD、sitemap、robots.txt、RSS、llms.txt
- 星尘 404 页、GitHub Actions CI、双语 README

### 修复

- 移除联系页占位联系方式

[0.0.3]: https://github.com/leanku/foliofield/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/leanku/foliofield/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/leanku/foliofield/releases/tag/v0.0.1
