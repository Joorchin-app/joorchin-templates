# PORT_INVENTORY.md — tazeh → Joorchin native scaffold

Port of the **tazeh** Next.js + PostgreSQL/Drizzle bilingual (EN/FA) fresh-grocery
storefront onto the **Joorchin native scaffold** (J-T), governed by
`docs/PORTING.md`. This file is the filled port inventory: every source artefact,
where it went, and how it was rebuilt on the scaffold.

**Source** (read-only reference): `/home/user/tazeh-source` — Next.js 15 app,
PostgreSQL + Drizzle ORM, single-page bilingual storefront.
**Target**: `/home/user/tazeh` — Joorchin native scaffold (Vite + React 19),
Next.js runtime discarded.

---

## 1. Source artefacts → port mapping

| # | Source artefact | Type | Ported to (target) | Status |
|---|-----------------|------|-------------------|--------|
| 1 | `src/app/page.tsx` (storefront) | Page | `src/pages/Home.jsx` | Ported — rebuilt as the storefront composition |
| 2 | `src/app/layout.tsx` (root layout, fonts, head) | Layout | Scaffold `src/main.jsx` + `src/seo/StorefrontHead.jsx` | Changed — platform owns layout; fonts already shipped in scaffold `public/fonts/` |
| 3 | `src/app/sections.css` + `src/app/globals.css` | Styles | `src/styles/storefront.css` (+ `index.css` import) | Ported — storefront visual layer rebuilt on platform tokens |
| 4 | `src/components/storefront.tsx` | Component | `src/pages/Home.jsx` (`Storefront`) + `Sections.jsx` | Ported — composition split into section components |
| 5 | `src/components/market-sections.tsx` | Components | `src/components/storefront/Sections.jsx` | Ported — Hero, Benefits, Discovery, Planner, Promise, Delivery, Care, Recipes, FAQ, Newsletter, Footer |
| 6 | `src/components/cart-drawer.tsx` | Component | `src/components/storefront/CartDrawer.jsx` | Ported — bag → checkout → success, pay-on-delivery |
| 7 | `src/components/market-dialogs.tsx` | Components | `ProductDialog.jsx`, `DeliveryDialog.jsx`, `MiscDialogs.jsx` | Ported — Product, Delivery, Tracking, Contact, Privacy dialogs |
| 8 | `src/components/dialog.tsx` (shared dialog shell) | Component | Inline overlay shells in dialog components | Ported — inlined as a small `Overlay`/`DialogShell` helper |
| 9 | `src/lib/catalog.ts` | Data | `src/lib/catalog.js` | Ported — product display metadata, categories, delivery config, helpers |
| 10 | `src/lib/editorial.ts` | Data | `src/lib/editorial.js` | Ported — plans, recipes, care guides, benefits, FAQ, promise, copy |
| 11 | `src/lib/images.ts` | Data | Scaffold `src/lib/images.js` + `joorchin/assets.json` | Changed — uses Joorchin `image(key)` asset system |
| 12 | `src/lib/types.ts` | Types | Inline (catalog.js / component props) | Changed — JS port, types inlined |
| 13 | `src/lib/store.ts` (client store / state) | State | React state + `useCart()` + react-query `useProducts` | Changed — server-owned cart/products replace local store |
| 14 | `src/app/api/products/route.ts` | API (Next route) | Joorchin ecommerce plugin (`useProducts`/`listProducts`) | Changed — persistence is Joorchin's ecommerce plugin |
| 15 | `src/app/api/orders/route.ts` | API (Next route) | Joorchin ecommerce plugin (`checkout`) | Changed — server-side checkout |
| 16 | `src/app/api/orders/track/route.ts` | API (Next route) | `trackOrder()` (ecommerce plugin) | Changed — server-side tracking |
| 17 | `src/app/api/contact/route.ts` | API (Next route) | `inquiry` model (`createEntity`) | Changed — Joorchin model, public create |
| 18 | `src/app/api/newsletter/route.ts` | API (Next route) | `newsletter_subscriber` model (`createEntity`) | Changed — Joorchin model, public create |
| 19 | `src/app/api/health/route.ts` | API (Next route) | — | **Not ported** — dropped per PORTING.md |
| 20 | `src/db/index.ts` + `src/db/schema.ts` | DB (Drizzle) | `joorchin/models.json` | Changed — data model mapped to Joorchin models |
| 21 | `drizzle.config.json` | Config | — | **Not ported** — dropped per PORTING.md |
| 22 | `next.config.ts` | Config | — | **Not ported** — dropped (Next.js runtime discarded) |
| 23 | `package.json` (tazeh) | Config | Scaffold `package.json` | **Not ported** — scaffold deps used; no `next`/`pg`/`drizzle-orm` carried over |
| 24 | `postcss.config.mjs`, `tsconfig.json`, `eslint.config.mjs` | Config | Scaffold equivalents | **Not ported** — scaffold owns these |
| 25 | `public/images/*.jpg` (declared, never committed) | Assets | `public/images/*.jpg` (generated) + `joorchin/assets.json` | Ported — 8 images generated and declared |
| 26 | Fonts (DM Sans, Fraunces, Vazirmatn) | Assets | Scaffold `public/fonts/*.woff2` | Ported — equivalent fonts already in scaffold |

---

## 2. Data model (`joorchin/models.json`)

| Source table (Drizzle) | Joorchin model | Fields | Permissions |
|------------------------|----------------|--------|-------------|
| `inquiry` (contact form) | `inquiry` | `name` (max 120), `email` (max 254), `message` (max 2000) | public create; no read/update/delete |
| `newsletter_subscriber` | `newsletter_subscriber` | `email` (max 254), `language` (max 5) | public create; no read/update/delete |
| product / order / cart tables | — | — | **Not ported as models** — owned by the Joorchin ecommerce plugin |

> Per PORTING.md: explicit permissions, no ORM artefacts. Only the two
> visitor-submitted forms become models; commerce data lives in the ecommerce
> plugin.

---

## 3. Assets (`joorchin/assets.json`)

9 declared keys, all → `public/images/*.jpg`:

| Key | File | Used by |
|-----|------|---------|
| `sample` | `public/images/fresh-selection.jpg` | fallback / cart placeholder |
| `hero` | `public/images/fresh-selection.jpg` | Hero |
| `salmon` | `public/images/salmon.jpg` | Salmon product, Balance plan |
| `chicken` | `public/images/chicken.jpg` | Chicken product, High-Protein plan |
| `steak` | `public/images/steak.jpg` | Steak product, Family plan |
| `shrimp` | `public/images/shrimp.jpg` | Prawns product, Fish discovery |
| `salmonRecipe` | `public/images/lemon-dill-salmon.jpg` | Lemon & Dill Salmon recipe |
| `chickenRecipe` | `public/images/saffron-chicken-bowls.jpg` | Saffron Chicken Bowls recipe |
| `steakRecipe` | `public/images/rosemary-steak.jpg` | Rosemary & Garlic Steak recipe |

---

## 4. Plugins (`src/config/plugins.js`)

| Plugin | Enabled | Why |
|--------|---------|-----|
| `ecommerce` | **true** | Products, cart, checkout, order tracking |
| `auth` | false | No account system in the source |
| `delivery` | false | Delivery is config data, not a separate plugin |
| `i18n` | false | Storefront owns its EN/FA language state |

---

## 5. New files written (not in source)

| File | Purpose |
|------|---------|
| `src/lib/icons.jsx` | Inline SVG icon set (avoids external icon dep) |
| `src/lib/icon-registry.js` | Icon name → component map |
| `src/components/storefront/LanguageContext.js` + `.jsx` | Bilingual EN/FA language context + provider |
| `src/components/storefront/Header.jsx` | Site header, nav, cart button, lang toggle |
| `src/components/storefront/ProductCard.jsx` | Product card (ecommerce row + bilingual meta) |
| `src/components/storefront/Shop.jsx` | Shop section (tabs, search, sort, grid) |
| `src/components/storefront/CartDrawer.jsx` | Cart drawer (bag → checkout → success) |
| `src/components/storefront/ProductDialog.jsx` | Product detail dialog |
| `src/components/storefront/DeliveryDialog.jsx` | Delivery info dialog |
| `src/components/storefront/MiscDialogs.jsx` | Tracking, Contact, Privacy dialogs |
| `src/styles/storefront.css` | Storefront visual layer |

---

## 6. Dropped (per PORTING.md)

- `next.config.ts` — Next.js runtime discarded
- `drizzle.config.json`, `src/db/**` — no ORM; data model mapped to `models.json`
- `src/app/api/health/route.ts` — health endpoint dropped
- All `next` / `pg` / `drizzle-orm` / server dependencies
- No backend code written by the agent — persistence is Joorchin's (models + ecommerce plugin)

---

## 7. Verification

| Check | Command | Result |
|-------|---------|--------|
| Compatibility | `pnpm check:joorchin` | PASS |
| Typecheck | `pnpm typecheck` | PASS |
| Build | `pnpm build` | PASS |
| Alternate base | `VITE_BASE=/app/test-app/ pnpm build` | PASS |
| Tests | `pnpm test` | 12/12 pass |
| Lint (storefront files) | `npx eslint src/components/storefront src/pages/Home.jsx src/lib/*.js src/lib/icons.jsx` | PASS |
| Source export | `pnpm export:joorchin` | `joorchin-source.tar.gz` (364 entries) |
| Bundle export | `pnpm export:bundle` | `joorchin-app.tar.gz` |
