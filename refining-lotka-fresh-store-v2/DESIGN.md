# Design brief — Lotka Fresh Store v2

> Recorded from the shipped site (tokens in `src/pages/globals.css`, `@theme`).
> This document describes the incumbent design so future edits evolve it
> instead of replacing it. There are no placeholder markers: if a value here
> disagrees with `globals.css`, the CSS wins and this file should be fixed.

## Brand and audience

- **Who:** households in Lahijan (Gilan, Iran) buying fresh fish, local
  poultry and daily meat — shoppers who buy from a trusted counter every
  morning and care about the morning's catch, not packaged brands.
- **Tone (three words):** warm, honest, unhurried. The metaphor is the
  physical *pishkhan* (پیشخوان, shop counter): produce set down on a
  counter, wrapped in kraft paper, carried home in the cold chain.
- **Must be remembered:** a family-run fresh counter since ۱۳۸۹ — fish from
  the Caspian at dawn, free cleaning, same-day cold-chain delivery.

## Direction

"Unbleached kraft paper + pine-painted shopfront + persimmon stamp."
Editorial, print-like surfaces: warm paper background with a subtle SVG
grain, deep pine used for headers/footers/price blocks, persimmon reserved
for stamps, prices and the primary call to action. Neo-brutalist-craft
edges (2px pine borders, hard 4px offset shadows) keep it feeling like a
real counter ticket rather than a glossy app. Sections are numbered
(۰۱، ۰۲…) with eyebrow labels above display headings — that numbering is
part of the identity, not decoration to be "tidied" away.

## Color

All colors are theme tokens (`@theme` in `src/pages/globals.css`); use the
Tailwind token classes (`bg-paper`, `text-pine`, `bg-persimmon`, …) and
never reference an undefined variable. Values were contrast-verified
(WCAG AA) in the production-readiness audit.

| Role | Token | Hex |
| --- | --- | --- |
| Page background | `paper` | `#fbf7ef` |
| Surface / panels | `kraft` (deep: `kraft-deep`, line: `kraft-line`) | `#f4eee2` (`#e8dcc6`, `#d8c9ac`) |
| Shopfront (headers, footer, prices) | `pine` (soft: `pine-soft`) | `#0f3b33` (`#17564a`) |
| Muted text on paper | `sage` | `#5a6e60` |
| Accent / stamp / primary CTA | `persimmon` (deep: `persimmon-deep`, light for dark bg: `persimmon-light`) | `#bc521f` (`#9c4419`, `#f2996b`) |
| Body text | `ink` (soft/faint: `ink-soft`, `ink-faint`) | `#14201c` (`#4d5b56`, `#5d6d66`) |
| Secondary accent | `teal` (deep: `teal-deep`) | `#4c7a7a` (`#336161`) |
| Danger | `danger` | `#a6321f` |

Single light theme by brand decision (`color-scheme: light` is declared).
Dark pine sections (hero panel, promo, footer) are part of the rhythm, not
a dark mode.

## Type

Self-hosted only, from `public/fonts/` (no CDN), `font-display: swap`:

- **Display:** Estedad (400/500/700) — `font-display` for headings/prices.
- **Body/UI:** Vazirmatn variable (100–900) — `font-body`.
- **Latin brand line:** Georgia fallback (`--font-latin`) for
  "LOTKA · FRESH COUNTER".

Arabic-script files cover U+0600–06FF etc. via `unicode-range`. Persian
digits for display (tabular figures on prices/quantities); Latin digits in
`tel:` hrefs and form inputs. Never letter-space Persian text (it breaks
joins). Headings use `text-wrap: balance`.

## Layout and motion

- **Container:** `max-w-[1400px]`, `px-4` on mobile with safe-area padding;
  sticky header (`z-40`) with announcement strip; drawer/dialogs `z-50`.
- **Mobile first:** every multi-column layout declares its <768px single
  column fallback in the same component; 44px minimum touch targets.
- **Motion (CSS only, no motion library):**
  - Cart drawer: keyframe slide (`lotka-drawer-in/out`,
    320ms/280ms `cubic-bezier(0.22, 1, 0.36, 1)`) + scrim fade 240ms.
    Keyframes (not mount+class-flip transitions) because the drawer mounts
    conditionally — see the comment in `globals.css`.
  - Scroll reveals: IntersectionObserver fade-up (22px, 500ms, same curve),
    once, staggered ≤80ms steps via `Reveal` delay.
  - Press feedback: `.btn-solid` translates into its hard shadow;
    `.btn-outline`/stepper buttons scale (Tailwind v4 `scale` property) on
    `:active` within 100ms.
  - `prefers-reduced-motion`: manual movement is removed — the drawer
    crossfades (180ms opacity), reveals appear immediately, smooth scroll
    is disabled. Opacity/color comprehension aids stay.

## Imagery

Declared keys in `joorchin/assets.json`, rendered only through
`image()`/`photo()` (`src/lib/images.ts`) — never `/images/…` paths, never
hotlinked:

| Key | Subject / crop |
| --- | --- |
| `hero` | Dawn fish counter, market herbs (home hero, 1672×941) |
| `counter` | Lahijan fresh counter (about/services) |
| `shop` | Storefront interior |
| `packing` | Kraft wrapping / cold-box packing |
| `kitchen` | Home kitchen preparation |
| `cat-fish`, `cat-shrimp`, `cat-salted`, `cat-poultry`, `cat-meat` | Category tiles (cards, roughly square crops) |

Product/owner-uploaded photos live in records (`lotka:<key>` or
`asset:<permalink>`, resolved by `photo()`). Below-fold images are
`loading="lazy"`; the hero is eager + `fetchpriority="high"`; all content
images carry explicit `width`/`height`.
