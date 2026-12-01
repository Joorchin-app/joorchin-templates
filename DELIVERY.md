# Terra & Thread — built on the native Joorchin scaffold (J-T)

Bilingual (EN/FA) sustainable-clothing storefront implemented **inside** the
J-T native React/Vite scaffold per `AGENTS.md` / `docs/REPOSITORY_CONTRACT.md`.
All 145 protected platform files are byte-for-byte unchanged; the store lives
entirely in author-owned files.

## Pages (auto-discovered by the platform router)

| File | Route | Content |
|---|---|---|
| `src/pages/Home.jsx` | `/` | Hero, Men/Women/Accessories collections, best-sellers carousel, brand values (organic / fair trade / carbon neutral), Instagram-style gallery |
| `src/pages/Shop.jsx` | `/shop` | Filters: category, size, colour swatches, price buckets + sorting; removable filter pills; mobile bottom-sheet filters; deep links (`?gender=Women`, `?cat=Accessories`) |
| `src/pages/Product/[id].jsx` | `/product/:id` | Image gallery + thumbs, colour/size selectors, qty stepper, add-to-bag, perks, accordions, verified reviews + rating bars, "you may also like" |
| `src/pages/Checkout.jsx` | `/checkout` | Steps, contact/address form, delivery radio-cards, demo payment, sticky order summary, confirmation screen |
| `src/components/Layout.jsx` | wraps all routes | Announcement bar, sticky header, **EN/فارسی switch**, newsletter (writes through the canonical `inquiry` model when app identity exists), footer, slide-out cart drawer, toast |

## Bilingual EN/FA

- Catalogues live in the scaffold's own `src/locales/en.json` + `fa.json`
  (editable plugin catalogue files); a small author provider
  (`src/lib/store-i18n.jsx`) reads them, drives `<html lang/dir>` and persists
  the choice in `localStorage`. Default locale: **fa** (Persian-first scaffold),
  one click flips to EN.
- Fully RTL: the stylesheet is written with logical properties, drawer/sheet
  slide from the correct side, carousel arrows flip, card/expiry inputs stay LTR.
- Prices render exclusively through the platform's `@/lib/money`
  (`formatMoney(x, "IRT")` → Persian digits + تومان); catalog prices are whole
  Toman in `src/data/catalog.js`.
- Typography: self-hosted scaffold fonts — Nunito (Latin, rounded) with
  Vazirmatn falling through for Persian glyphs. No CDN.

## Assets & models (repository contract)

- 15 photos under `public/images/`, all declared in `joorchin/assets.json`
  and referenced **only** via `image(key)` from `@/lib/images`
  (hero, 3 collection tiles, 7 products, 2 detail/alt shots, 2 social tiles).
- `joorchin/models.json`: scaffold's canonical `inquiry` model (newsletter
  intake, create=public, reads denied) — required unchanged by scaffold tests;
  `sample` asset retained for the same reason.
- Demo cart is client-side (`src/lib/store-cart.jsx`, localStorage) because the
  ecommerce plugin snapshot is platform-managed; it maps 1:1 to the platform
  cart surface if that plugin is enabled later.

## Delivery checks (all executed)

| Gate | Result |
|---|---|
| `pnpm test` | PASS — 12/12 (incl. contract fixtures, forged-hash, export refusal) |
| `pnpm build` (check:joorchin + typecheck + vite build) | PASS |
| `pnpm export:joorchin` | PASS → `joorchin-source.tar.gz` (362 entries, 7.9 MB) |
| `pnpm export:bundle` | PASS → `joorchin-app.tar.gz` (manifest + app.json + entities.json + source.tar.gz) |

Local dev: `pnpm dev` (or `pnpm exec vite --config preview.config.js` for a
sandbox-bound server on :8001 — the only addition, used for preview only).
