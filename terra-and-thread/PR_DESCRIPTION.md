# Add Terra & Thread bilingual (EN/FA) storefront on the native scaffold

Implements a complete sustainable-clothing storefront **inside the existing native Joorchin scaffold**, per `AGENTS.md` and `docs/REPOSITORY_CONTRACT.md`. **No protected platform file is modified** (verified byte-for-byte against `joorchin/contracts/native-scaffold.json`; `check:joorchin` passes).

## Pages (router-discovered)

| File | Route | Content |
|---|---|---|
| `src/pages/Home.jsx` | `/` | Hero, Men/Women/Accessories collections, best-sellers carousel (RTL-aware), brand values (organic / fair trade / carbon neutral), Instagram-style gallery |
| `src/pages/Shop.jsx` | `/shop` | Filters (category, size, colour swatches, price buckets), sorting, removable filter pills, mobile bottom sheet, deep links `?gender=…` / `?cat=…` |
| `src/pages/Product/[id].jsx` | `/product/:id` | Image gallery + thumbs, colour/size selectors, qty stepper, add-to-bag, perks, accordions, verified reviews + rating bars, "you may also like" |
| `src/pages/Checkout.jsx` | `/checkout` | Steps, contact/address form, delivery radio-cards, demo payment, sticky order summary, confirmation screen |
| `src/components/Layout.jsx` | wraps all routes | Announcement bar, sticky header, EN/فا language switch, newsletter, footer, slide-out cart drawer, toast |

## Bilingual EN/FA

- Catalogues live in the scaffold's own plugin files `src/locales/en.json` + `src/locales/fa.json`; a small author provider (`src/lib/store-i18n.jsx`) drives `<html lang/dir>` and persists the choice (default `fa`, matching the scaffold's Persian-first orientation).
- Fully RTL: the site stylesheet (`src/styles/site.css`) is written with CSS logical properties — the cart drawer and filter sheet slide from the correct side, carousel arrows flip, card/CVC inputs stay LTR.
- Prices render **exclusively** through the platform's `@/lib/money` (`formatMoney(x, "IRT")` → Persian digits + تومان). Catalog prices are whole Toman in `src/data/catalog.js`.
- Typography uses the scaffold's self-hosted fonts: Nunito (Latin) with Vazirmatn falling through for Persian glyphs. No CDN.

## Contract compliance

- 15 photos under `public/images/`, all declared in `joorchin/assets.json` and referenced **only** via `image(key)` from `@/lib/images` — no direct managed-image paths anywhere in source (checker-verified).
- `joorchin/models.json` unchanged: the canonical `inquiry` model is retained and actually wired to the newsletter intake (`createEntity` when app identity exists; demo toast otherwise). The `sample` asset is kept as scaffold tests expect.
- Demo cart is client-side (`src/lib/store-cart.jsx`, `localStorage`) because the ecommerce plugin snapshot is platform-managed (`src/config/plugins.js` untouched); its surface maps 1:1 to the platform cart if that plugin is enabled later.
- Visitor pages import only `@/api/joorchin`; no backoffice imports, no added backend.
- `preview.config.js` is a **preview-only** dev-server wrapper (binds 0.0.0.0:8001); platform build/export scripts and vite configs are untouched.

## Checks (executed, not claimed)

| Gate | Result |
|---|---|
| `pnpm test` | **PASS — 12/12** (contract fixtures, forged-hash, missing-image, export-refusal cases) |
| `pnpm build` (`check:joorchin` + `typecheck` + vite build) | **PASS** |
| `pnpm export:joorchin` | **PASS** → `joorchin-source.tar.gz` (362 entries) |
| `pnpm export:bundle` | **PASS** → `joorchin-app.tar.gz` |
| Protected scaffold bytes | **145/145 unchanged** (independent sha256 re-check) |

## Demo

Local preview: `pnpm dev` (or `pnpm exec vite --config preview.config.js` for a LAN-bound server). Storefront: earthy sage/sand/terracotta design system, soft shadows, rounded typography, mobile-first.
