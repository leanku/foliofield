export const site = {
	name: 'Leanku',
	brand: 'foliofield',
	role: 'Independent Developer',
	description: 'Building useful software, writing about the work, and staying curious.',
	location: "Xi'an, China",
	email: 'support@leanku.com',
	url: 'https://leanku.com',
	avatar: '/images/gravatar.jpg',
	socials: [
		{ label: 'Blog', href: 'https://blog.leanku.com' },
		// 暂用首页同款占位地址，真实仓库确定后替换
		{ label: 'GitHub', href: 'https://github.com/leanku/foliofield' },
	],
	// 联系页 .who 下方的项目介绍；支持内联 <strong>/<a>，置空字符串时整块不渲染
	bio: {
		zh: 'foliofield 是我的个人站点——<strong>folio</strong> 是纸页，<strong>field</strong> 是田野：收纳做过的<a href="/projects/">作品</a>、写下的<a href="/blog/">文字</a>，以及还在进行中的实验。全站以 Astro 静态构建，以墨与宣纸为底、朱砂点睛；中文与 English 双语并行，并提供 <a href="/rss.xml">RSS</a>、sitemap 与 <a href="/llms.txt">llms.txt</a>，让人和机器都容易读到它。',
		en: 'foliofield is my personal field — <strong>folio</strong> for the page, <strong>field</strong> for the ground it grows on. It gathers <a href="/en/projects/">projects</a>, <a href="/en/blog/">writing</a>, and experiments still in progress. Built statically with Astro, ink on paper with a touch of cinnabar, bilingual in Chinese and English, and served with <a href="/rss.xml">RSS</a>, sitemap, and <a href="/llms.txt">llms.txt</a> so both people and machines can read it easily.',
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
