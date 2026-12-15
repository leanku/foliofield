export const site = {
	name: 'Leanku',
	brand: 'foliofield',
	role: 'Independent Developer',
	// 项目详情页档案栏「创建者」默认值；项目 frontmatter 可用 creator 覆盖（如合作作品）
	creator: {
		zh: '独立开发',
		en: 'Independent development',
	},
	// 站点描述（首页 meta/og:description、RSS 频道、JSON-LD Person 共用）；按语言取值
	description: {
		zh: '构建有用的软件，写下构建的过程，保持好奇。',
		en: 'Building useful software, writing about the work, and staying curious.',
	},
	// 首页 meta/og:description 专用：比口号多带定位关键词（独立开发者 / 开源模板 / 技术栈），搜索摘要更有信息量
	seoDescription: {
		zh: '独立开发者 Leanku 的个人站点：构建有用的软件，写下构建的过程，保持好奇。本站由开源博客模板 foliofield 驱动 —— Astro 静态构建、中英双语、山水墨韵的中文排版。',
		en: 'Personal site of Leanku, an independent developer — building useful software and writing about the work. Powered by foliofield, an open-source Astro template: bilingual, fully static, ink-on-paper typography.',
	},
	location: "Xi'an",
	email: 'support@leanku.com',
	url: 'https://www.leanku.com',
	avatar: '/images/gravatar.jpg',
	// 站长平台验证码（搜索资源归属验证）：公开信息无安全风险（本就随页面 HTML 公开），
	// 但属个人站点标识，模板用户 fork 后在此填自己的值即可；留空字符串 = 不输出对应 meta
	verification: {
		// Google Search Console（meta 名 google-site-verification）
		google: '',
		// Bing Webmaster（meta 名 msvalidate.01）
		bing: '',
		// 百度搜索资源平台（meta 名 baidu-site-verification）
		baidu: '',
	},
	// 全站默认分享图（scripts/og.svg → scripts/gen-og.mjs 生成）
	ogImage: '/images/og-default.png',
	socials: [
		{ label: 'Blog', href: 'https://blog.leanku.com' },
		// 暂用首页同款占位地址，真实仓库确定后替换
		{ label: 'GitHub', href: 'https://github.com/leanku/foliofield' },
	],
	// 联系页 .who 下方的项目介绍；支持内联 <strong>/<a>，置空字符串时整块不渲染
	bio: {
		zh: 'foliofield 是我开发的一个静态站点：<br> 设计即所见：山水墨韵叙事风格，包含 <a href="/">主页</a>、<a href="/projects/">作品</a>、<a href="/blog/">文字</a>、<a href="/about/">联系</a>等页面。宣纸打底，墨字行文；动效收敛，留白放宽。<br> 求简不求繁：支持 中英双语，深浅两色主题，<a href="/rss.xml">RSS</a>、<a href="/sitemap-index.xml">sitemap</a>、<a href="/llms.txt">llms.txt</a> 与移动端适应。<br> 觉得还不错？欢迎到 <a href="https://github.com/leanku/foliofield" rel="noreferrer" target="_blank">GitHub</a> Star点亮它，参照<a href="/blog/using-foliofield/">使用指南</a>，几分钟即完成搭建。有其他想法？欢迎交流与反馈。',
		en: 'foliofield is an open-source static site I built: chapters like a scroll, where <a href="/en/projects/">projects</a>, <a href="/en/blog/">writing</a>, <a href="/en/about/">about</a> and experiments each find their place. The design is this very page — rice paper beneath, ink for the words, one touch of cinnabar; restrained motion, generous whitespace. Features stay lean: bilingual by design, light and dark themes, <a href="/rss.xml">RSS</a>, sitemap, and <a href="/llms.txt">llms.txt</a> all included, with dual-theme code highlighting and a tidy mobile layout. <br> If you would like to bind a volume like this, a star on <a href="https://github.com/leanku/foliofield" rel="noreferrer" target="_blank">GitHub</a> is welcome — then follow the <a href="/blog/using-foliofield/">guide</a> on this site and spin up your own in minutes.',
	},
	hero: {
		title: 'Make work\nthat travels.',
		intro: 'I build backend systems and open-source tools, while exploring how AI can make software more useful.',
	},
	// About 简介句（首页 about-bio、联系页 aside 与 meta description 共用，改一处全站同步）；支持 \n 换行，SEO 输出自动归一为空格
	intro: {
		zh: '后端，也略懂前端以及DevOps。\n关注技术开发、互联网、设计与文学。',
		en: 'Backend systems and also know a bit of frontend and DevOps.\nFocused on technology, internet, design, and literature.',
	},
	// About 事实三联（首页与联系页共用标签）；「在做」动态取 status=building 项目，取不到回退 fallback
	facts: {
		location: { label: { zh: '坐标', en: 'Based' } },
		now: { label: { zh: '在做', en: 'Now building' }, fallback: 'TypeLex' },
		open: { label: { zh: '开放', en: 'Open to' }, value: { zh: '协作', en: 'Remote work' } },
	},
	// 首页作品与文字两章的展示数量（各取内容库最新 N 条；背景粒子形态按章节固定，与此数量无关）
	home: {
		works: 3,
		notes: 3,
	},
} as const;

export const sections = {
	about: true,
	projects: true,
	writing: true,
	contact: true,
} as const;
