# Content

Articles live in `src/content/blog/<locale>/`; projects live in `src/content/projects/<locale>/`. Each locale uses the same filename and `translationKey` for translations of one entry.

Projects require a `status` of `live`, `building`, `planned`, or `archived`. `github` and `website` are optional, but must be valid URLs when present.

The schemas in `src/content.config.ts` are the source of truth. `npm run check` validates every content entry before publishing.
