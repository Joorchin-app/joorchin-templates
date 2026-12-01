# PulseFit Studio — bilingual (EN/FA) site on the Joorchin J-T starter

This project is the PulseFit Studio site built to the repository contract of
[tahalahij/J-T](https://github.com/tahalahij/J-T) (native Joorchin website starter,
scaffold revision `3a3552ba…`). The same site source runs in two places:

| Where | Entry | How CSS loads | `image()` / `createEntity()` |
| --- | --- | --- | --- |
| This sandbox (single built HTML preview) | `src/App.tsx` → `src/pages/Home.jsx` | `src/index.css` → `styles/pulsefit.css` | local preview shims (see below) |
| A J-T checkout (Joorchin website app) | platform `src/App.jsx` routes to `src/pages/Home.jsx` | `src/styles/site.css` → `@import "./pulsefit.css"` | platform modules `@/lib/images`, `@/api/joorchin` |

## Site-owned files (what makes up the site)

- `src/pages/Home.jsx` — the page (route `/`), mounts the language + booking providers.
- `src/components/pulsefit/*.jsx` — Navbar (with EN/فارسی switch), Hero, Marquee, Classes, Schedule, Trainers, Pricing, Results, Booking, Footer, MobileBookBar, shared `ui.jsx`/`icons.jsx`.
- `src/lib/pulsefit/` — `i18n.jsx` (language provider, digits/date/time formatters), `content.en.js` + `content.fa.js` (all copy, identical keys), `data.js` (declared images + schedule), `time.js`, `booking-context.jsx`, `cn.js`.
- `src/styles/pulsefit.css` — Tailwind v4 `@theme` tokens, utilities, Persian font/RTL rules.
- `joorchin/models.json` — canonical models `booking` and `subscriber` (public create, no public read).
- `joorchin/assets.json` + `public/images/*` — declared images (the starter's `sample` key is kept because J-T's declaration tests reference it).
- `public/images/*` are the only image sources; the hero video is streamed from Pexels with the declared `hero_poster` image as fallback.

## Local preview shims (never copied into J-T)

Two files exist only so the single-file preview can build here. J-T ships
hash-protected platform modules at the same paths, so the sync script never
copies these:

- `src/lib/images.js` — inlines declared images as data URLs.
- `src/api/joorchin.js` — `createEntity()` stores records in `localStorage` and the UI labels this as preview mode. In J-T the real SDK is used and writes go to the app's models.

`src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/types/` are also local-only.

## Deploying to Joorchin

```bash
git clone https://github.com/tahalahij/J-T jt && cd jt
bash /path/to/this/project/scripts/sync-to-joorchin.sh .
pnpm install --frozen-lockfile --ignore-scripts
pnpm test && pnpm build && pnpm export:joorchin && pnpm export:bundle
```

`scripts/sync-to-joorchin.sh` copies only the site-owned files above, rewrites
`src/styles/site.css` to import the site stylesheet, and points the two
name-based assertions in `scripts/project-contract.test.mjs` at this site's
first model (`booking`) instead of the starter sample (`inquiry`). No platform
file, check or exporter is modified.

Results of that exact run against J-T `5131700` (2026-11-28): `pnpm test` 12/12,
`pnpm build` PASS (compatibility + typecheck + Vite build), `pnpm export:joorchin`
and `pnpm export:bundle` OK. The produced artifacts are in `exports/`
(`joorchin-source.tar.gz`, `joorchin-app.tar.gz`).

## Language behaviour

- Default language: a saved choice, then the host page (`<html lang="fa">` on Joorchin), then the browser language; English otherwise.
- Persian uses RTL (`dir` set on `<html>`), Lalezar for display type and Vazirmatn for text (both self-hosted in J-T under `public/fonts/`), Persian digits, 24-hour times and the Persian calendar; letter-spacing is disabled for joined script.
- English loads Anton / Barlow / Barlow Condensed from Google Fonts on first use.
- The chosen language is sent with each booking and newsletter record (`language`).
