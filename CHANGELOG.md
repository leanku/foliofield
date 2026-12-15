# 更新日志

本项目所有显著变更将记录在此文件。

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [未发布]

## [0.0.7] - 2026-12-15

### 新增

- DeskHush 项目页（中英双语，translationKey 配对），含封面图；作品详情页 `.prose` 补齐 h3/表格/引文/分隔线样式（与博客详情页同规格）
- og 分享卡构建端点（`src/pages/og/[...slug].png.ts`）：为未写 `image` 的文章/作品按内容自动生成 1200×630 分享卡（中英各一张），新增内容不再需要手做分享图
- 英文版 RSS（`/en/rss.xml`），与中文版同构
- 作品 frontmatter `cover` 字段：页内封面与分享图解耦（`image` 专管 og:image，缺省走构建期生成卡）
- 站长平台验证配置 `site.verification`（google / bing / baidu）：填值即全站输出对应 meta，留空不渲染
- sitemap 条目按内容 frontmatter 生成 lastmod（文章取 updated/date，作品取 year），首页与列表页取最新内容时间

### 变更

- SEO：首页标题带定位词（`Leanku — 独立开发者 · foliofield`），meta/og 描述扩写含关键词（独立开发者、开源模板、Astro、双语）；口号版描述保留给 RSS 与 JSON-LD Person
- 作品 description 扩写（闻言录 / LeanStudio / DeskHush 中英）：保留口号开头，补事实信息，搜索摘要不再只有一句话
- 作品详情页底部上一篇 / 下一篇只显示标题（原「标题 — 描述」拼接过长）
- 项目详情页结构化数据补 SoftwareApplication / SoftwareSourceCode 节点（InkShell 透传 project 元数据）
- 首屏重心下沉：intro 章底部留白收紧（78→64px）、字标网格下移（2.1fr→2.35fr）、近景山脚下延（FOOT[3] −0.92→−1.05）、ASCII 避让带同步下扩（clearZone +0.42）
- 粒子加墨：基础粒径与不透明度基数上调、颗粒质感下限提亮，密度感知更沉
- 粒子性能：THREE 全量导入改具名导入 + 关闭 MSAA（antialias:false），首页 JS 771KB→557KB（−28%），粒子点更实、移动端带宽减负

### 修复

- llms.txt 英文区 8 条链接缺 `/en` 前缀（全部指向中文页）
- og:image 显式使用全站默认图时补 1200×630 尺寸元数据
- THREE 具名导入后命名空间标识符失引用，首页脚本报错致粒子消失（重组 `THREE` 命名空间常量修复）
- DeskHush 封面随 og 解耦误失（`cover` 字段回退链恢复）

## [0.0.6] - 2026-12-03

### 变更

- 顶栏右侧控件紧凑化：图标按钮定稿 32 方块、语言按钮固定宽（EN/中切换不再跳动）、hover 底色随文字色轻染 8%（双主题自动适配）；移动端横向贴身收紧（间距归零、宽 36，触控高度保持 44）
- 移动端「回到顶部」按钮去 backdrop-filter 改实底，消除子页 iOS 工具栏动画期间的抖动放大器（与首页头部/底栏同理由）
- 列表页移动端断点统一为 760px（原 blog/projects/about 用 720px，720–760px 区间各页形态不一致）
- 列表页悬停动效（文字标题下划线、作品标题右移）限定真悬停设备，触屏端不再有 sticky hover 粘滞
- 作品页：触屏端描述行默认展开（原 hover 展开在移动端不可见）；手型只给可点链接行，静态条目不再误导
- 文字页标签改矩形胶囊（中性墨描边，与详情页同形）；内容库为空时显示占位
- 使用指南（中英）同步上述变化

### 新增

- `home.works` / `home.notes`：首页作品与文字展示数量可配置（默认各 3）
- About 简介句 `intro` 支持 `\n` 换行：页面渲染真实换行，SEO 输出自动归一为空格

### 修复

- 首页文字列表 hover 末行上下分隔线同时变墨；hover 反馈统一改为行下方下划线（与「归档」链接同语言）

## [0.0.5] - 2026-12-01

### 修复

- 移动端滑动抖动根治：粒子画布锚定改为 `position: fixed; inset: 0`（对标 overtrue.me，让 resize 无害），移除触屏 resize 守卫；移动端底栏去掉 backdrop-filter 改高不透明实底
- CI astro check 4 个 TypeScript 错误（复制按钮 `querySelectorAll` 泛型）
- 微信/QQ 分享卡片：body 首位注入离屏 og 图，微信可抓取缩略图（微信不读 OG 的平台限制）
- 中文首页分享/SEO 描述误用英文默认值：`site.description` 双语化，首页/JSON-LD/RSS 按语言取值

### 新增

- 首页作品卡脚注补文案：仅详情页显示「观 / View」（原为空只留箭头），无链接且无详情页兜底作品名录显示「名录 / Index」；仅 GitHub 仓库且无官网的作品优先跳详情页（详情页内含仓库链接）
- 作品 frontmatter `detail` 开关（默认 true）：false 时不生成详情页，卡片链接回退 website || github，前后篇导航与 sitemap/JSON-LD 自动跳过
- 作品详情页封面：frontmatter `image` 有值时渲染真图（细框裁切），缺省保持字形水印；该字段与 og:image 一处两用

## [0.0.4] - 2026-12-01

### 变更

- 公共内容分离：页脚组件、About 简介与事实三联、标题后缀统一由 `site.ts` / 共享组件提供
- 标签改词：坐标 / 在做 / 开放；「在做」动态取当前构建中项目
- 文章页重排：byline 收紧、新增 deck 简介、标签移至文末（朱砂矩形胶囊）、可选引首图（frontmatter `image`）
- 代码高亮换 vitesse 双主题、字号增至 14px，新增语言标签与复制按钮
- 使用指南（中英）同步上述全部变化

### SEO

- JSON-LD 重构为单一 `@graph`，Person 补全；首页 ProfilePage、列表页 CollectionPage、详情页 BreadcrumbList
- 文章/项目可选 `image` 自定义分享图；sitemap 输出 zh/en 双语 alternate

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

[0.0.6]: https://github.com/leanku/foliofield/compare/v0.0.5...v0.0.6
[0.0.5]: https://github.com/leanku/foliofield/compare/v0.0.4...v0.0.5
[0.0.4]: https://github.com/leanku/foliofield/compare/v0.0.3...v0.0.4
[0.0.3]: https://github.com/leanku/foliofield/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/leanku/foliofield/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/leanku/foliofield/releases/tag/v0.0.1
