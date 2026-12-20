# Freeland — portfolio landing page

Astro 7 (static) · Tailwind CSS 4 · GSAP 3

```sh
npm install
npm run dev                              # http://localhost:4321
SITE_URL=https://your.domain npm run build
npm run check                            # type check
```

## Structure

```text
src/
├── assets/       portrait and logos (optimised by Astro)
├── components/
│   ├── hero/     handwriting title, logo wall, terminal
│   ├── layout/   navbar
│   ├── sections/ one file per page section
│   └── ui/       small shared pieces
├── data/         all copy and lists — edit these, not the markup
├── layouts/      BaseLayout: SEO meta, fonts, JSON-LD
├── pages/        index, robots.txt
├── scripts/      motion (GSAP), navbar, tabs
└── styles/       Tailwind theme and shared effects
```

## Before going live

- Replace the `[bracketed]` placeholders in `src/data/` and in the GitHub card and About intro.
- Set `SITE_URL` to the real domain (canonical, Open Graph, sitemap).
- Replace `public/og.png` (1200×630) if you want a different share image.
