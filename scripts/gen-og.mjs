// OG 分享图生成：scripts/og.svg → public/images/og-default.png（1200×630）
// 运行：node scripts/gen-og.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = await readFile(join(root, 'scripts/og.svg'));

await sharp(svg, { density: 144 })
	.resize(1200, 630)
	.png({ compressionLevel: 9 })
	.toFile(join(root, 'public/images/og-default.png'));

console.log('og-default.png 已生成');
