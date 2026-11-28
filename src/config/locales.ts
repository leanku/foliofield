export const locales = ['zh', 'en'] as const;
export type Locale = (typeof locales)[number];

export const copy = {
	zh: {
		nav: { about: '关于', projects: '项目', writing: '文字', contact: '联系' },
		about: '我做什么', projects: '一些项目', writing: '最近写作', contact: '保持联系',
		allProjects: '查看全部项目', allPosts: '阅读全部文章',
	},
	en: {
		nav: { about: 'About', projects: 'Projects', writing: 'Writing', contact: 'Contact' },
		about: 'What I do', projects: 'Selected work', writing: 'Recent writing', contact: 'Say hello',
		allProjects: 'View all projects', allPosts: 'Read all writing',
	},
} as const;
