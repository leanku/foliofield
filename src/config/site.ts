export const site = {
	name: 'Leanku',
	brand: 'foliofield',
	role: 'Independent Developer',
	// 项目详情页档案栏「创建者」默认值；项目 frontmatter 可用 creator 覆盖（如合作作品）
	creator: {
		zh: '独立开发',
		en: 'Independent development',
	},
	description: 'Building useful software, writing about the work, and staying curious.',
	location: "Xi'an",
	email: 'support@leanku.com',
	url: 'https://leanku.com',
	avatar: '/images/gravatar.jpg',
	// 全站默认分享图（scripts/og.svg → scripts/gen-og.mjs 生成）
	ogImage: '/images/og-default.png',
	socials: [
		{ label: 'Blog', href: 'https://blog.leanku.com' },
		// 暂用首页同款占位地址，真实仓库确定后替换
		{ label: 'GitHub', href: 'https://github.com/leanku/foliofield' },
	],
	// 联系页 .who 下方的项目介绍；支持内联 <strong>/<a>，置空字符串时整块不渲染
	bio: {
		zh: 'foliofield 是我开发的一个静态站点：<br> 山水墨韵，章节如卷，<a href="/projects/">作品</a>、<a href="/blog/">文字</a>、<a href="/about/">联系 </a>各归其位。设计即所见——宣纸打底，墨字行文，朱砂一点；动效收敛，留白放宽。<br> 求简不求繁：支持 中英双语，深浅两档主题，<a href="/rss.xml">RSS</a>、<a href="/sitemap-index.xml">sitemap</a>、<a href="/llms.txt">llms.txt</a> 与移动端适应。<br> 觉得还不错？欢迎到 <a href="https://github.com/leanku/foliofield" rel="noreferrer" target="_blank">GitHub</a> Star点亮它，参照<a href="/blog/using-foliofield/">使用指南</a>，几分钟即完成搭建。有其他想法？欢迎交流与反馈。',
		en: 'foliofield is an open-source static site I built: chapters like a scroll, where <a href="/en/projects/">projects</a>, <a href="/en/blog/">writing</a>, <a href="/en/about/">about</a> and experiments each find their place. The design is this very page — rice paper beneath, ink for the words, one touch of cinnabar; restrained motion, generous whitespace. Features stay lean: bilingual by design, light and dark themes, <a href="/rss.xml">RSS</a>, sitemap, and <a href="/llms.txt">llms.txt</a> all included, with dual-theme code highlighting and a tidy mobile layout. <br> If you would like to bind a volume like this, a star on <a href="https://github.com/leanku/foliofield" rel="noreferrer" target="_blank">GitHub</a> is welcome — then follow the <a href="/blog/using-foliofield/">guide</a> on this site and spin up your own in minutes.',
	},
	hero: {
		title: 'Make work\nthat travels.',
		intro: 'I build backend systems and open-source tools, while exploring how AI can make software more useful.',
	},
} as const;

export const sections = {
	about: true,
	projects: true,
	writing: true,
	contact: true,
} as const;
