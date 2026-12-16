# FORM & HOME — Master Design System

**Version:** 1.0 · **Language:** فارسی · **Direction:** RTL · **Primary font:** Estedad

## Design intent

A contemporary furniture showroom expressed as a Persian editorial storefront. Photography and product material lead; controls stay quiet, precise and practical. The visual tone is warm, architectural, natural and timeless. The site is not a generic marketplace and does not use a translated English interface.

## Tokens

### Colors

| CSS token | Hex | Semantic use |
| --- | --- | --- |
| `--fh-ivory` | `#F5F1E9` | Main page canvas |
| `--fh-porcelain` | `#FBF9F5` | Secondary surface |
| `--fh-espresso` | `#302820` | Primary text |
| `--fh-walnut` | `#72533D` | Primary CTA / brand background |
| `--fh-walnut-ink` | `#604733` | Contrast-safe walnut link/icon text |
| `--fh-terracotta` | `#B87961` | Small secondary accents |
| `--fh-sage` | `#89917B` | Supporting accent |
| `--fh-stone` | `#D8D0C3` | Hairline borders |
| `--fh-taupe` | `#918579` | Decorative support only; not small text on light surfaces |
| `--fh-muted-ink` | `#74685B` | Contrast-safe secondary text (minimum 4.8:1 on ivory/porcelain) |
| `--fh-white` | `#FFFFFF` | Pure light surface |

Text on Walnut Brown is white (contrast 6.95:1). Use `--fh-muted-ink`, not Taupe, for secondary copy on light surfaces; body, labels and placeholders must keep WCAG AA contrast. Terracotta and Sage are accents, not text colors on the light canvas. Never rely on color alone for status.

### Type

- `--fh-font: "Estedad", "Vazirmatn", Tahoma, sans-serif`.
- Weights: 400 body, 500 emphasis, 700 major headings and key labels.
- Display: `clamp(2.6rem, 6.4vw, 6rem)`, leading 1.18–1.35 depending on Persian line count.
- Section headings: `clamp(2rem, 4vw, 3.75rem)`.
- Body: `1rem` / 1.75 leading; reading measure 45–75ch.
- Labels and captions: minimum 0.8125rem; small type uses espresso/taupe with verified contrast.
- Persian text is never letter-spaced. Latin identifiers and email/phone values use isolated LTR bidi runs.

### Spacing and container

`--fh-space-1: 4px`, `2: 8px`, `3: 12px`, `4: 16px`, `6: 24px`, `8: 32px`, `12: 48px`, `16: 64px`, `22: 88px`, `28: 112px`.

- Site container: `min(100% - 2 * clamp(20px, 5vw, 76px), 1440px)`.
- Desktop grid: 12 columns, 24px gutters; tablet: 8 columns, 20px gutters; mobile: 4 columns, 16px gutters.
- Mobile gutters: at least 20px; tap targets: 44px minimum.

### Corners, borders and elevation

- Images: square corners by default; editorial image frames may use 2px.
- Cards/panels: 12px; fields: 6px; primary/secondary buttons: 4px.
- Dividers: 1px Warm Stone or a tint of Warm Stone.
- Elevation: none by default. A contextual lift may use a warm, very low-opacity shadow; no black hard shadow or glow.

### Motion

- `--fh-ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
- `--fh-ease-move: cubic-bezier(0.77, 0, 0.175, 1)`
- `--fh-ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Quick feedback: 140–180ms; small panels: 180–240ms; drawers: 320–420ms; editorial reveal: 600–700ms once.
- Animate transform and opacity only. Hover motion is gated by `(hover: hover) and (pointer: fine)`. Under `prefers-reduced-motion: reduce`, remove spatial movement while preserving state feedback.

### Breakpoints

- `620px`: compact mobile / navigation transition.
- `900px`: tablet / editorial grid reflow.
- `1200px`: desktop spacing and full navigation.
- `1440px`: maximum content width.

## RTL architecture

- Root document: `lang="fa" dir="rtl"`.
- Use logical CSS properties and `text-align: start/end`; no layout dependence on physical `left/right`.
- In RTL, back/next icons are selected intentionally; physical object icons are not mirrored.
- Mobile navigation enters from inline-start (right). Breadcrumbs and category reading order follow RTL.
- Use `<bdi dir="ltr">` for phone numbers, email, URLs, SKUs and other technical identifiers.
- There is no language switcher or English UI.

## Content and commerce integrity

- All product, category, collection, availability, price, cart, shipping and checkout data comes from the Joorchin ecommerce SDK.
- Use `formatToman` for display only. Raw numbers stay untouched for SDK operations; cart totals are always server-calculated.
- Homepage new arrivals use actual product rows; collection stories use actual merchant collections. If the backend returns no rows, show a Persian empty state, never local demo inventory.
- Product and cart/checkout/account routes use official generated route constants. Do not create competing plugin-owned pages.
- Contact channels come from Contact Info; signed-out contact submissions use Forms; newsletter capture uses Newsletter. Do not hard-code business contact details.
- Unknown business policies, product reviews, delivery guarantees and payment availability are not fabricated.

## Imagery

| Asset key | Intended use | Source |
| --- | --- | --- |
| `hero-editorial` | Homepage hero and brand-world composition | Original generated interior photography |
| `category-lounge` | Category / living-room editorial tile | Original generated interior photography |
| `category-dining` | Dining category/editorial tile | Original generated interior photography |
| `category-bedroom` | Bedroom inspiration tile | Original generated interior photography |
| `material-study` | Materials and craft story | Original generated material still life |

Use the Joorchin `image()` helper for every authored asset. Commerce images use the server-returned product image values. Keep all alt text Persian and descriptive.

## Quality gates

- Verify 375/390px, 768px, 1024px and 1440px; zoom and dynamic content included.
- No horizontal overflow; keyboard order matches visual order; dialogs restore focus.
- Persian numerals, Toman conversion, Jalali dates, Arabic Yeh/Kaf input normalization, LTR data isolation.
- Loading, error, empty, retry and success states are specific and Persian.
- `pnpm check:joorchin`, typecheck, tests and production build pass; hosted Joorchin plugin routes and persistence are verified separately.
