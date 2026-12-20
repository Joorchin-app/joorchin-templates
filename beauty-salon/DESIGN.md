# Design brief — سالن زیبایی ماه (فارسی، راست‌چین)

Filled from the shipped source (tokens, fonts, pages and declared assets), so the brief
describes the template as it actually renders. Update it whenever the visual direction changes.

## Brand and audience

A full Persian, RTL beauty-salon app for an upscale Tehran studio. Tone: considered, warm,
direct. The site must be remembered for one clear promise on the first screen and an honest,
unhurried path to the booking request. All visitor-facing copy is Persian; `index.html` ships
`lang="fa" dir="rtl"` and the layout keeps both on the document.

## Direction

Editorial single-column rhythm with generous whitespace and one strong accent: large heading
blocks, arch-shaped photography (rounded top, square bottom), card grids that break the column
for catalogs, and imagery that carries the hero instead of decoration. Sections differ by
density (hero → grid → detail → trust → CTA), never by random color swaps. Six routed pages —
Home, Services, Gallery, Team, About, Booking — share one header/footer chrome with a
`page-stage` fade on navigation. No stock-dashboard layouts.

## Color

Live theme values in `src/styles/salon.css` (`--mh-*` tokens):
- background: `#faf8f3` (`--mh-bg`)
- ink: `#332e2b` (`--mh-ink`)
- accent / wine: `#723b43` (`--mh-wine`), deep `#552930`, band `#703b41`
- muted text: `#827971`, border `#e3ded5`
- section surfaces: sand `#f0ede5`, blush `#f1e9e5`, cream `#f9f5eb`, paper `#fdfbf5`
- star gold: `#967448`

Pages compose these tokens directly; they never reference a CSS variable that is not defined.

## Type

- heading: Estedad (`--mh-font-heading`, weights 400/500/700, self-hosted Arabic + Latin subsets)
- body: Sahel (`--mh-font-body`, 400/700, self-hosted)
- brand wordmark / display accent: Aref Ruqaa (`Mah Display`, self-hosted from `public/fonts`)
- Latin micro-labels: DM Sans (`--mh-font-latin`)
- Scale: body `15px/1.7` (Persian line-height ≥ 2 for paragraphs), h1 hero
  `clamp(56px, 7vw, 94px)/1.3`, page h1 `clamp(38px, 5vw, 66px)/1.45`, h2
  `clamp(28px, 3.2vw, 42px)/1.6`, h3 `23–25px`, small `11–13px`. Persian copy renders with
  `dir="rtl"`; `Intl.NumberFormat('fa-IR')` renders display digits, Latin digits stay in
  `tel:`-bound inputs and `type="date|time"` fields.

## Layout and motion

Shared header/footer chrome around stacked responsive sections; pages: `Home`, `Services`,
`Gallery`, `Team`, `About`, `Booking`. Grids collapse to one column under `760px`, content
capped near `1300px`. Motion tokens live in `salon.css`: `--mh-ease-out`
(`cubic-bezier(0.22, 1, 0.36, 1)`), `--mh-ease-soft` (`cubic-bezier(0.33, 1, 0.68, 1)`),
durations `160/260/700ms`. Choreography: hero entrance stagger on first paint, IntersectionObserver
reveals per section (`Reveal` component, `transform`/`opacity` only), page-stage fade on route
change, tab panel cross-fade, FAQ `grid-template-rows` accordion, review cross-fade, hover lift /
image zoom / arrow slide at 160–260ms, dialog + lightbox scale-fade. `prefers-reduced-motion:
reduce` disables every animation and shows content immediately. No animation library is
required for the base template.

## Imagery

Declared keys in `joorchin/assets.json` (10): `studio`, `hair`, `skin`, `nails`, `lounge`,
`makeup`, `entrance`, `tea`, `products` (+ platform `sample`). Bytes in `public/images/`
(matching files). Each key renders through `image(key)`; hero images crop full-bleed with arch
radius, cards `3:2`, gallery rows `grid-auto-rows` tracks with arch variants, detail strips
`4:3`. No hotlinked URLs and no invented asset ids — a missing key throws its neutral error.
All ten photographs are original AI-generated illustrative assets in one warm-cream editorial
style (arched plaster, brass, bouclé, golden light).
