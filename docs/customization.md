# Customization

Foliofield keeps site-level details in `src/config/site.ts`.

```ts
export const site = {
  name: 'Your name',
  role: 'Your role',
  description: 'A concise introduction.',
  location: 'City, Country',
  email: undefined,
  url: 'https://your-domain.example',
  socials: [{ label: 'GitHub', href: 'https://github.com/your-handle' }],
};
```

Only add links and contact details that are real. Homepage presentation is composed from `src/components/sections/`; remove a section import from a page when it is not needed.
