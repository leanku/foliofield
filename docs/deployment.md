# Deployment

Set `site` in `astro.config.mjs` to the production URL before deploying. This value is used by the sitemap and RSS feed.

## GitHub Pages

Build with `npm ci && npm run build`, then publish `dist/`. For a project site, set Astro's `base` option to the repository path.

## Cloudflare Pages

Use `npm run build` as the build command and `dist` as the output directory. Foliofield uses static output and does not require an adapter.
