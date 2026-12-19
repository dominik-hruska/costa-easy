# Costa Easy

Website of Costa Easy, villa rentals in Costa Rica: villas with photo galleries and a map, things to do nearby, and an enquiry form.

**Live site:** https://costa-easy.netlify.app

![Costa Easy homepage](docs/preview.webp)

## Stack

Nuxt 4 (Vue 3, TypeScript), SCSS, PhotoSwipe. Deployed on Netlify.

## What's inside

- Villas and activities live in typed JSON data (`app/data`). Each one gets its own page (`app/pages/properties/[slug].vue`, `app/pages/activities/[slug].vue`), and all pages are prerendered (`nuxt.config.ts`).
- Villa galleries open in a PhotoSwipe lightbox that loads only when it is needed (`app/components/detail/HeroSection.vue`).
- Every page sets its own SEO title and description.
- Page transitions, a video hero and an animated wordmark in the footer.

## Status

Front end only: the enquiry and contact forms are not connected to a back end yet.

## Run locally

```bash
pnpm install
pnpm dev        # development server on http://localhost:3000
pnpm generate   # static build in .output/public
pnpm preview    # serve the build
```

---

© Dominik Hruška. All rights reserved. The Costa Easy brand, copy and photos belong to their owners.
