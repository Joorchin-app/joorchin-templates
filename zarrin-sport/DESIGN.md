# Design brief — Zarrin Sport / زرین اسپرت

Filled from the shipped source (tokens, fonts, pages and declared assets), so the brief
describes the template as it actually renders. Update it whenever the visual direction changes.

## Brand and audience
Native bilingual EN/FA `zarrin-sport` template, based on `Boiler-plate`. A Persian-first
sports goods store — athletic shoes, gym wear, strength equipment, football and volleyball
gear and team kits — for gym-goers, athletes and amateur teams. Tone: bright, direct,
uncluttered. The first screen must be remembered for one promise («برای هر تمرین، یک شروع
درخشان») and an obvious path into the catalogue.

## Direction
Bright minimal retail: a warm porcelain canvas with white hairline-bordered cards, one
strong vermillion accent used sparingly (CTAs, badges, prices on sale, active chips) and
editorial type scale. Sections differ by density (hero split → category tiles → product
grid → promise cards → contact band), never by random color swaps. Imagery is original
editorial still-life on a matching porcelain backdrop — one visual family across hero,
category tiles and product shots. No stock-dashboard layouts, no gradients, no heavy
shadows, no decorative icon libraries (icons are inline hairline SVG).

## Color
Live theme values appended to `src/styles/tokens.css` (the `@theme` block) and used through
Tailwind token classes and the scoped `.template` variables in `src/site/template.css`:
- background / paper: `#fbfaf7` (`--color-surface`, `--paper`)
- surface / cards: `#ffffff` (`--card`)
- text / ink: `#1b1916` (`--color-ink`, `--ink`)
- secondary text: `#55514a` (`--ink-soft`), muted: `#6d685f` (`--color-muted`)
- accent / primary: `#d63c16` vermillion (`--color-brand-600`, `--color-accent`), white on
  accent clears WCAG AA (4.65:1); soft accent fill `#fbe9e3` (`--accent-soft`)
- hairlines: `rgba(27, 25, 22, 0.1)` (`--line`)

## Type
- heading: Estedad (`--font-heading` → `var(--font-estedad)`)
- body: Vazirmatn (`--font-body` → `var(--font-vazirmatn)`)
- shipped families stay self-hosted from `public/fonts`; no external font CDN. Scale:
  body `1rem/1.7`, h1 `clamp(2.15rem, 4.6vw, 3.55rem)` bold, h2 `clamp(1.45rem, 2.6vw,
  2.05rem)`, small `0.86rem`. Persian copy renders in the Arabic subset with `dir="rtl"`
  and zero letter-spacing (tracking is applied to Latin eyebrows only).

## Layout and motion
Sticky hairline masthead around stacked responsive sections; content capped at `1240px`
with `max(4vw, 18px)` gutters. Hero is a 2-column split (copy + 4:3 media) that stacks
under `880px`; category tiles 3-up, product cards 4-up (3/2/1 columns down the breakpoints);
promise band 4-up; product detail is a 2-column media/copy split. Motion is restrained
CSS only: card lift `translateY(-3px)` and image scale `1.03` at `180–220ms ease`, button
press `scale(0.98)`; `prefers-reduced-motion: reduce` collapses all durations.

## Imagery
Declared keys in `joorchin/assets.json` (20): `sample`, `hero`, `cat-shoes`, `cat-gymwear`,
`cat-strength`, `cat-football`, `cat-volleyball`, `cat-kits`, and the twelve product keys
`p-aero-run` … `p-keeper-kit`. Bytes in `public/images/` (19 WebP + starter `sample.png`),
each rendered through `image(key, { width, format })`: hero `4:3` full-bleed in its frame,
category tiles `3:2`, product cards `4:3`, detail media `4:3`. No hotlinked URLs and no
invented asset ids — a missing key throws rather than rendering a stranger's image.
