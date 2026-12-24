# Villa Azzura website

Trilingual (French, English, Arabic) showcase site. Next.js, TypeScript, Tailwind CSS, next-intl.

```bash
npm install
npm run dev      # http://localhost:3000, redirects to /fr
npm run build && npm start
```

## Where to change things

| What | Where |
|---|---|
| Phone, address, hours, links | `src/data/restaurant.ts` |
| Texts in each language | `src/messages/{fr,en,ar}.json` |
| Gallery photos, order, captions | `src/data/gallery.ts` |
| Photo crops | `scripts/prepare-images.mjs`, then `npm run images` |
| Hero photo | `HERO_IMAGE` in `src/components/sections/Hero.tsx` |
| Logo | `public/images/branding/logo.svg` (keep the ids `mark` and `full`) |
| Colours and type | `src/app/globals.css`, documented in `DESIGN.md` |

When replacing a photo under the same filename, delete `.next/cache/images` locally to see the change.

Gallery categories can be linked to directly: `/fr#main-dishes`, `/fr#desserts`, `/fr#breakfast`, `/fr#drinks`
(same for `/en` and `/ar`). Handy for Instagram stories.

## Deployment

Deploy to Vercel with no special settings. Set `NEXT_PUBLIC_SITE_URL` to the final domain (for example
`https://example.com`, without a trailing slash) so canonical links, the sitemap, share images and structured data use it.
