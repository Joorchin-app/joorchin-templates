# FORM & HOME — Design System

## Brand and experience

**فرم و خانه** is a Persian-first furniture and home-decor storefront. Its visual direction is contemporary luxury × warm minimalism × editorial architecture. It should feel like a calm, carefully curated showroom: large real-looking material photography, precise Persian typography, asymmetrical but legible compositions, and restrained interface chrome.

This is a **Persian-only, RTL-native** website. The document uses `lang="fa"` and `dir="rtl"`; every customer-facing route, form, control, error and state remains Persian. There is no language switcher or English storefront.

## Color system

The FORM & HOME palette is centralized as `--fh-*` tokens in `src/styles/site.css` and documented in `design-system/MASTER.md`:

| Token | Hex | Role |
| --- | --- | --- |
| Warm Ivory | `#F5F1E9` | Main canvas |
| Soft Porcelain | `#FBF9F5` | Cards and secondary surface |
| Deep Espresso | `#302820` | Primary text |
| Walnut Brown | `#72533D` | Main actions and brand emphasis |
| Terracotta | `#B87961` | Rare supporting emphasis |
| Sage | `#89917B` | Subtle secondary support |
| Warm Stone | `#D8D0C3` | Dividers and borders |
| Taupe | `#918579` | Decorative support; not body copy on light surfaces |
| White | `#FFFFFF` | High-contrast light surface |

Warm Ivory dominates; solid CTAs use Walnut Brown with white text. Inline links and icons use contrast-safe derived Walnut Ink `#604733` instead of the lighter Walnut swatch. Secondary text uses `--fh-muted-ink: #74685B` (at least 4.8:1 against Warm Ivory and Soft Porcelain); the Taupe palette swatch is not used for small text because it does not meet WCAG AA on those surfaces. Terracotta and Sage are accents, not text colors on the light canvas. Avoid gradients, neon, glow and glassmorphism.

## Typography

Use the local, self-hosted **Estedad** family from `public/fonts/estedad-arabic-{400,500,700}.woff2`. Estedad is both the Persian display and UI family; do not apply an English display face to Persian copy or track connected Arabic script. Use a fluid heading scale, comfortable Persian leading, and a 45–75ch reading measure. Body copy is at least 16px on mobile; dense metadata remains readable and contrasts at WCAG AA.

## Layout and composition

- RTL is structural: primary content begins at inline-start, which is the right edge. Use CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start/end`) and mirror only directional icons.
- Shared content width: 1440px maximum. Desktop uses an asymmetric 12-column editorial grid; tablet collapses to balanced 8-column layouts; mobile becomes a purpose-built one-column flow with no horizontal overflow.
- Use 4px spacing increments: 4, 8, 12, 16, 24, 32, 48, 64, 88 and 112px. Increase section spacing when the composition needs a pause; avoid repeated identical three-column blocks.
- Image ratios are chosen by content: hero 16:10, editorial portrait 4:5, material study 3:2, and product media follows the real product image. Avoid decorative masks that distort the photography.
- Shape policy: square architectural image edges; 12px content-panel radius; 6px form controls; 4px primary buttons. Hairline Warm Stone dividers, no heavy shadows.

## Motion

Motion communicates hierarchy, focus, or feedback. Use the centralized 180–700ms token range and custom `--fh-ease-out` / `--fh-ease-drawer` curves. Animate `transform` and `opacity`; gate hover motion to fine pointers; use a right-edge (inline-start) mobile navigation drawer; respect reduced motion. The hero has one controlled entrance and editorial sections reveal once; catalog content remains still and usable.

## Localization and data display

- Use Persian numerals for visible counts, quantities, dates and amounts.
- Display Iranian commerce values in Toman at the presentation layer: backend `IRR` is formatted as Toman after the 10:1 Rial-to-Toman display conversion; `IRT`/`TOMAN` values are formatted as supplied. Never mutate an SDK value or calculate an authoritative cart/order total in the browser.
- Use `Intl`'s Persian calendar for displayed dates. Keep phone numbers, email addresses, URLs and SKUs isolated with `<bdi dir="ltr">`.
- Normalize Persian and Arabic Yeh/Kaf for search input only; send the normalized query to the e-commerce SDK.

## Images and assets

All authored photography is local in `public/images/`, declared by stable names in `joorchin/assets.json`, and resolved with `image(key)` from `@/lib/images`. The editorial photos are brand atmosphere only, not live product records. Commerce thumbnails come from Joorchin product rows. Every image has meaningful Persian alt text and explicit dimensions; below-fold media is lazy-loaded.

## Accessibility and SEO

Use one page-level H1, Persian page titles/descriptions, semantic landmarks, keyboard-operable links/buttons, visible focus, accessible dialog labels, inline Persian validation, reduced-motion styles, and sufficient contrast. Direct product/catalog/account/cart links use official Joorchin `SHOP_ROUTES` / `AUTH_LOGIN_PATH` exports. Hosted route availability and plugin provisioning remain pending until a destination import is exercised.
