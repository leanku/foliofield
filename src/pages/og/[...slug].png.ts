import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPosts, getProjects, entrySlug } from '../../lib/content';
import { site } from '../../config/site';

interface OgProps extends Record<string, unknown> {
	title: string;
	description: string;
	kicker: string;
	meta: string;
	tags: string[];
}

function escapeXml(str: string): string {
	return str
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** Wrap text by visual width (CJK counts ~2, ASCII ~1) into at most maxLines lines. */
function wrapText(text: string, maxUnits: number, maxLines: number): string[] {
	const lines: string[] = [];
	let current = '';
	let units = 0;

	const charWidth = (ch: string) => (/[\u2e80-\u9fff\uff00-\uffef]/.test(ch) ? 2 : 1.05);

	for (const ch of text.replace(/\s*\n\s*/g, ' ').trim()) {
		const w = charWidth(ch);
		if (units + w > maxUnits && current.length > 0) {
			// Avoid breaking mid-ASCII word when possible
			const lastSpace = current.lastIndexOf(' ');
			if (lastSpace > current.length * 0.55 && !/[\u2e80-\u9fff]/.test(ch)) {
				lines.push(current.slice(0, lastSpace).trimEnd());
				current = current.slice(lastSpace + 1) + ch;
				units = [...current].reduce((s, c) => s + charWidth(c), 0);
			} else {
				lines.push(current.trimEnd());
				current = ch === ' ' ? '' : ch;
				units = ch === ' ' ? 0 : w;
			}
			if (lines.length === maxLines) {
				const last = lines[maxLines - 1];
				lines[maxLines - 1] = last.slice(0, Math.max(1, last.length - 1)) + '…';
				return lines;
			}
		} else {
			current += ch;
			units += w;
		}
	}
	if (current.trim()) lines.push(current.trim());
	return lines.slice(0, maxLines);
}

function renderOgSvg({ title, description, kicker, meta, tags }: OgProps): string {
	const titleLines = wrapText(title, 30, 2);
	const descLines = wrapText(description, 58, 2);
	const titleSize = titleLines.length > 1 || title.length > 26 ? 48 : 56;
	const titleLineHeight = titleSize * 1.24;
	const titleStartY = 235;
	const descStartY = titleStartY + titleLines.length * titleLineHeight + 26;

	const titleSvg = titleLines
		.map(
			(line, idx) =>
				`<text x="88" y="${titleStartY + idx * titleLineHeight}" font-size="${titleSize}" font-weight="600" letter-spacing="-0.03em" fill="#0a0a0a" font-family="PingFang SC, Hiragino Sans GB, Inter, sans-serif">${escapeXml(line)}</text>`,
		)
		.join('\n  ');

	const descSvg = descLines
		.map(
			(line, idx) =>
				`<text x="88" y="${descStartY + idx * 36}" font-size="24" font-weight="400" fill="#4a4a4a" font-family="PingFang SC, Hiragino Sans GB, Inter, sans-serif">${escapeXml(line)}</text>`,
		)
		.join('\n  ');

	const tagsLabel = tags.slice(0, 3).join(' · ');

	return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#f7f6f2"/>

  <!-- 水墨双峰远景水印 -->
  <path d="M620 630 L810 405 L930 515 L1035 375 L1200 540 L1200 630 Z" fill="#eceae2"/>
  <path d="M740 630 L900 475 L1015 555 L1120 445 L1200 520 L1200 630 Z" fill="#e5e2d8" opacity="0.72"/>

  <!-- 宣纸框线 -->
  <rect x="44" y="44" width="1112" height="542" fill="none" stroke="#e2dfd7" stroke-width="1"/>

  <!-- 页眉品牌 + 朱砂印点 -->
  <g transform="translate(88 92)" stroke="#0a0a0a" stroke-width="2" stroke-linecap="square" fill="none">
    <path d="M4 22 L14 4 L24 22"/>
    <path d="M9 17 L19 17"/>
  </g>
  <text x="130" y="111" font-size="18" font-weight="600" letter-spacing="0.06em" fill="#0a0a0a" font-family="SF Mono, Menlo, monospace">${escapeXml(site.brand.toUpperCase())}</text>
  <circle cx="272" cy="105" r="4.5" fill="#85241c"/>
  <text x="290" y="111" font-size="16" letter-spacing="0.14em" fill="#767676" font-family="SF Mono, Menlo, monospace">${escapeXml(kicker)}</text>

  <!-- 标题与摘要 -->
  ${titleSvg}
  ${descSvg}

  <!-- 卷末底栏 -->
  <line x1="88" y1="518" x2="1112" y2="518" stroke="#dfdcd3" stroke-width="1"/>
  <text x="88" y="552" font-size="18" fill="#3d3d3d" font-family="SF Mono, Menlo, monospace">${escapeXml(meta)}</text>
  ${tagsLabel ? `<text x="1112" y="552" text-anchor="end" font-size="16" letter-spacing="0.06em" fill="#85241c" font-family="SF Mono, Menlo, monospace">${escapeXml(tagsLabel)}</text>` : ''}
</svg>`;
}

export const getStaticPaths: GetStaticPaths = async () => {
	const paths: Array<{ params: { slug: string }; props: OgProps }> = [];

	for (const locale of ['zh', 'en'] as const) {
		const prefix = locale === 'zh' ? '' : 'en/';
		const posts = await getPosts(locale);
		for (const post of posts) {
			if (post.data.image) continue;
			const slug = entrySlug(post.id);
			paths.push({
				params: { slug: `${prefix}blog/${slug}` },
				props: {
					title: post.data.title,
					description: post.data.description,
					kicker: 'WRITING',
					meta: `${site.name} · ${post.data.date.toISOString().slice(0, 10)}`,
					tags: post.data.tags,
				},
			});
		}

		const projects = (await getProjects(locale)).filter((p) => p.data.detail);
		for (const project of projects) {
			if (project.data.image) continue;
			const slug = entrySlug(project.id);
			paths.push({
				params: { slug: `${prefix}projects/${slug}` },
				props: {
					title: project.data.title,
					description: project.data.description,
					kicker: 'PROJECTS',
					meta: `${site.name} · ${project.data.status.toUpperCase()}`,
					tags: project.data.tags,
				},
			});
		}
	}

	return paths;
};

export const GET: APIRoute = async ({ props }) => {
	const svg = renderOgSvg(props as OgProps);
	const png = await sharp(Buffer.from(svg), { density: 144 }).resize(1200, 630).png({ compressionLevel: 9 }).toBuffer();
	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
			'Cache-Control': 'public, max-age=31536000, immutable',
		},
	});
};
