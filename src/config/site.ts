export const site = {
	name: 'Leanku',
	brand: 'foliofield',
	role: 'Independent Developer',
	description: 'Building useful software, writing about the work, and staying curious.',
	location: 'Shenzhen, China',
	email: undefined,
	url: 'https://leanku.com',
	socials: [
		{ label: 'Blog', href: 'https://wenyanlu.cn' },
	],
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
