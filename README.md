# Villa Azzura website

Trilingual (French, English, Arabic) showcase site. Next.js, TypeScript, Tailwind CSS, next-intl.

```bash
npm install
npm run dev      # http://localhost:3000, redirects to /fr
npm run build && npm start      # the finished site, as Cloudflare serves it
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

When replacing a photo under the same filename, returning visitors may see the old one for a day.

Gallery categories can be linked to directly: `/fr#main-dishes`, `/fr#desserts`, `/fr#breakfast`, `/fr#drinks`
(same for `/en` and `/ar`). Handy for Instagram stories.

## Deployment (Cloudflare)

`npm run build` writes a fully static site to `out/`. There is no server. `wrangler.jsonc` tells Cloudflare how to serve it.

In the Cloudflare dashboard: Workers & Pages, Create application, connect this GitHub repository.

- Name: `villa-azzura` (must match `wrangler.jsonc`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Build variable: `NEXT_PUBLIC_SITE_URL`, the final address such as `https://example.com`, without a trailing slash

Canonical links, the sitemap, share images and structured data use that variable. Rebuild after changing it.

| What | Where |
|---|---|
| Security and cache headers | `public/_headers` |
| `/` to `/fr` | `public/_redirects` |
| Photo sizes | `src/image-widths.json` |
