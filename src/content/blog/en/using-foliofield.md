---
title: "Using foliofield"
description: "From clone to deploy: how to start your own site with foliofield, and the few files you touch when writing posts, adding projects, and tweaking config."
date: 2026-11-30
updated: 2026-12-01
tags: ["foliofield", "Astro"]
locale: en
translationKey: using-foliofield
draft: false
---

## Prepare

- Node.js ≥ 22 (declared in `engines`)
- Any package manager — npm and pnpm both work; the repo has no workspace complexity

## Three steps to run

```bash
git clone https://github.com/leanku/foliofield.git
cd foliofield
npm install && npm run dev
```

Open `http://localhost:4321` for the cover page. Common commands:

| Command | Purpose |
|:--|:--|
| `npm run dev` | Local dev server with hot reload |
| `npm run build` | Build static output into `dist/` |
| `npm run preview` | Preview the built output locally |
| `npm run check` | Type check via astro check |
| `npm test` | Run vitest tests |

## Writing a post

Create a Markdown file under `src/content/blog/en/` with this frontmatter:

```yaml
---
title: "Post title"
description: "One-line summary, used in lists, RSS, and SEO description"
date: 2026-11-30
updated: 2026-11-30   # optional: revision date, emitted as dateModified
image: "/images/cover.png"   # optional: custom share image, falls back to the site default
tags: ["tag"]
locale: en
translationKey: my-post
draft: false
---
```

Three things to know:

1. **Pairing is done via `translationKey`**. Put the Chinese version under `src/content/blog/zh/` with `locale: zh` and the same `translationKey`, and the two pages will point at each other (hreflang and og:locale follow automatically). Single-language posts are fine — just skip the other side.
2. **`draft: true` hides a post everywhere**: lists, RSS, sitemap, and llms.txt all exclude it.
3. **Want your own share card?** Set `image` in the frontmatter (relative path or full URL) and og:image / twitter:image follow along; project detail pages also render this image as their cover (the glyph watermark shows when unset). Otherwise the site default from `site.ogImage` is used.

The body is plain Markdown: code blocks get Shiki dual-theme highlighting, tables degrade to horizontal scroll on mobile, and no layout work is needed.

## Adding a project

Projects live in `src/content/projects/{zh,en}/`. Beyond `title` / `description` / `tags`, the frontmatter supports:

```yaml
featured: true   # whether it appears in the homepage "Work" section
order: 1         # display order, used by the list page and prev/next navigation
status: live     # live | building | planned | archived
website: "https://example.com"          # optional: official site
github: "https://github.com/you/repo"   # optional: source code
year: 2024        # optional: launch year
creator: "Collab"  # optional: overrides the site default in site.creator
image: "/images/cover.png"   # optional: custom share image + detail-page cover; falls back to the site default (share) and the glyph watermark (cover)
detail: true      # optional: generate a detail page (default true); false skips it and card links fall back to website || github
```

Every project gets a detail page (`/projects/<slug>/`): a scroll-label heading, a one-line fact row for status / stack / site, the body beside a "Colophon" sidebar, and prev/next navigation at the bottom linking all projects. For external-only projects set `detail: false` — no detail page is generated, list and homepage links point to the official site or GitHub, and prev/next navigation plus sitemap skip the project automatically.

`status` renders as a four-level state dot: live gets a cinnabar dot with a glow, building breathes as an outlined circle, planned and archived fade into greys — the Chinese site shows Chinese labels, the English site shows Live / Building and so on.

## Configuration

Almost everything lives in `src/config/site.ts`:

- `name` / `brand`: shown in page titles, JSON-LD, and llms.txt; the footer brand and year come from the shared `SiteFooter.astro` component, which reads the same place
- `url`: your domain; RSS / sitemap / robots / llms.txt links all derive from it
- `avatar`, `socials`: rendered in the homepage contact block; socials also feed the JSON-LD `sameAs`
- `bio.zh` / `bio.en`: the self-introduction on the contact page, inline links supported
- `intro.zh` / `intro.en`: the About one-liner, shared by the homepage about block, the contact aside, and the SEO description — change it once and the whole site follows; `\n` line breaks are supported and normalized to spaces in SEO output
- `facts`: the three-fact row on the homepage and contact page (Based / Now building / Open to); "Now building" automatically picks the project with `status: building`, falling back to `fallback` when none matches
- `home.works` / `home.notes`: how many latest entries the homepage "Work" and "Writing" chapters show (3 each by default) — just change the numbers
- `creator.zh` / `creator.en`: the site default for the "Creator" row on project detail pages; each project can override it via frontmatter
- `ogImage`: the site-wide default share image (1200×630) — replace `public/images/og-default.png` to change it
- `email` / `location` / `role`: contact and profile info, also consumed by the JSON-LD Person node

The "· site name" suffix on subpage titles is appended by `InkShell.astro`; pages pass the bare title only — rebranding still means editing `site.ts` alone.

One level deeper: `astro.config.mjs` (domain and Shiki settings) and `src/layouts/InkShell.astro` (the design tokens of the ink system — `--paper`, `--ink`, `--cinnabar`; change a few lines and the site takes on another temperament).

## SEO & structured data

SEO works out of the box, no plugins required — one shared `SEOHead` component emits it all:

- **The basics**: canonical, the hreflang trio (zh-CN / en / x-default), Open Graph, and Twitter Card on every page.
- **JSON-LD structured data**: a single site-wide `@graph` with nodes linked by `@id` — the homepage is a `ProfilePage` (entity pointing at `Person`), list pages are `CollectionPage + ItemList`, articles are `BlogPosting`, and post/project detail pages carry a `BreadcrumbList`. The `Person` node picks up your role, location, email, and socials from `site.ts`.
- **Bilingual sitemap**: each URL carries zh-CN / en-US `xhtml:link` alternates, making it easier for search engines to pair the language versions.
- **Share images**: one site-wide default; posts and projects can set their own via the frontmatter `image` field (see above).

Before going live, paste the homepage and any post URL into the [Rich Results Test](https://search.google.com/test/rich-results) to validate the structured data.

## Deploy

`npm run build` produces a purely static `dist/` directory with no server-side dependencies — Cloudflare Pages, Vercel, Netlify, or plain Nginx all work.

After going live, check three things: `/sitemap-index.xml` responds, `robots.txt` points at your new domain, and the sitemap is submitted once to Search Console. `llms.txt` and RSS refresh with every build; no manual upkeep needed.
