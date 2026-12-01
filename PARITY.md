# PARITY.md — tazeh port Parity report

Parity of the ported tazeh storefront against the source app, categorised as
**Ported**, **Changed**, or **Not-ported**. Governed by `docs/PORTING.md`.

---

## Summary

| Category | Count |
|----------|-------|
| Ported (feature present, same behaviour) | 18 |
| Changed (rebuilt on a different mechanism, same user-visible behaviour) | 8 |
| Not-ported (dropped per PORTING.md or out of scope) | 6 |

The storefront is fully functional: every user-visible section, dialog and flow
of the source app is present. The differences are in *where the logic lives*
(server-owned plugins/models instead of client-side Next.js routes + Drizzle),
which PORTING.md mandates.

---

## Ported (same behaviour, rebuilt on the scaffold)

| Source | Target | Notes |
|--------|--------|-------|
| Hero section | `Sections.jsx` → `Hero` | Bilingual headline, lead, CTAs, hero image, stats |
| Benefits (4 cards) | `Sections.jsx` → `Benefits` | snowflake/clock/leaf/shield icons + copy |
| Category discovery (3 cards) | `Sections.jsx` → `CategoryDiscovery` | fish/chicken/meat → scroll to shop |
| Shop section | `Shop.jsx` | Category tabs, search, sort, product grid |
| Product card | `ProductCard.jsx` | Image, badge, title, desc, origin, weight, price, add-to-cart |
| Product detail dialog | `ProductDialog.jsx` | Wide dialog: image, copy, origin/weight/chill notes, add-to-cart |
| Weekly planner (3 plans) | `Sections.jsx` → `WeeklyPlanner` | Balance/High-Protein/Family, items, price |
| Promise (3 steps) | `Sections.jsx` → `Promise` | Numbered three-step flow |
| Delivery banner | `Sections.jsx` → `DeliveryBanner` | Same-day copy, fee/free stats, CTA |
| Freshness care (3 guides) | `Sections.jsx` → `FreshnessCare` | 0–4°C rule, two-day window, clean/seal/label |
| Recipe ideas (3 recipes) | `Sections.jsx` → `RecipeIdeas` | Expandable ingredients + steps, allergens |
| FAQ (4 items) | `Sections.jsx` → `Faq` | Accordion |
| Newsletter | `Sections.jsx` → `Newsletter` | Email form → `newsletter_subscriber` model |
| Footer | `Sections.jsx` → `Footer` | Nav columns, contact/track/privacy buttons |
| Cart drawer (bag view) | `CartDrawer.jsx` | Lines, qty controls, remove, subtotal/delivery/total |
| Cart drawer (checkout) | `CartDrawer.jsx` | Name, UAE phone, area, address, date, slot, COD |
| Cart drawer (success) | `CartDrawer.jsx` | Order confirmation + reference |
| Bilingual EN/FA toggle | `LanguageContext.jsx` | Persists choice, sets `dir`/`lang`, `L(en, fa)` helper |

---

## Changed (rebuilt on a different mechanism — same user-visible behaviour)

| Source | Source mechanism | Target mechanism | Why / Impact |
|--------|------------------|------------------|--------------|
| Product catalog | `src/app/api/products/route.ts` (Next route + Drizzle) | Joorchin ecommerce plugin (`useProducts`/`listProducts`) | Persistence is Joorchin's. The merchant creates the 8 seed products in the ecommerce backoffice; the storefront merges server rows with bilingual display metadata (`catalog.js`). Price/stock/images come from the server. |
| Cart state | `src/lib/store.ts` (client store) | `useCart()` (Joorchin cart provider) | Cart is server-owned; totals recomputed server-side. The drawer reads `subtotal`/`shippingCost`/`total`/`currency` from `useCart()`. |
| Add to cart | local store mutation | `useCart().add(productId, qty)` → ecommerce plugin | Same behaviour; server prices and recomputes totals. |
| Orders / checkout | `src/app/api/orders/route.ts` (Next route) | `checkout()` (ecommerce plugin) | Checkout posts address + customer + `paymentMethod: 'cod'` (pay-on-delivery) to the server; returns an order with `orderId`. |
| Order tracking | `src/app/api/orders/track/route.ts` (Next route) | `trackOrder(orderId)` (ecommerce plugin) | `TrackingDialog` calls `trackOrder`; shows status/trackingNumber/eta. |
| Contact form | `src/app/api/contact/route.ts` (Next route + DB) | `inquiry` model (`createEntity`) | Public create on the Joorchin `inquiry` model. |
| Newsletter | `src/app/api/newsletter/route.ts` (Next route + DB) | `newsletter_subscriber` model (`createEntity`) | Public create on the Joorchin `newsletter_subscriber` model. |
| Layout / fonts / head | `src/app/layout.tsx` + `globals.css` | Scaffold `main.jsx` + `StorefrontHead` + `index.css` | Platform owns the root layout, head and fonts. The 3 fonts tazeh needs (DM Sans, Fraunces, Vazirmatn) are already shipped in the scaffold `public/fonts/`. |

---

## Not-ported (dropped per PORTING.md / out of scope)

| Source | Reason |
|--------|--------|
| `src/app/api/health/route.ts` | PORTING.md explicitly drops `api/health`. No health endpoint on the scaffold. |
| `drizzle.config.json` | No ORM on the scaffold; data model mapped to `joorchin/models.json`. |
| `src/db/index.ts` + `src/db/schema.ts` | Drizzle schema replaced by Joorchin models. Only the two visitor forms become models; commerce data lives in the ecommerce plugin. |
| `next.config.ts` | Next.js runtime discarded entirely. |
| tazeh `package.json` deps (`next`, `pg`, `drizzle-orm`, etc.) | PORTING.md forbids carrying framework/server deps over. The scaffold's own deps are used. |
| `src/lib/types.ts` | Type-only file; inlined into the JS port (catalog.js / component props). No runtime behaviour lost. |

---

## Gaps / caveats (honest reporting)

1. **Product seed data is merchant-configured, not code.** The 8 tazeh products
   (atlantic-salmon, chicken-breast, ribeye-steak, king-prawns + family packs)
   are described in `src/lib/catalog.js` as display metadata keyed by slug. The
   actual ecommerce product records (price, stock, images, `_id`) must be created
   in the Joorchin ecommerce backoffice. The storefront merges server rows with
   this metadata by `slug`/`_id`; products the merchant creates with their own
   titles still render (server title used as fallback).
2. **Currency display.** The ecommerce plugin's default currency is IRR/IRT; the
   tazeh storefront is Dubai/AED. Product/cart prices render via
   `formatPrice`/`formatMoney` using the server-provided currency; editorial
   prices (plans, delivery fee) are shown as AED via `catalog.js`. If the
   merchant configures AED in the store settings, all prices render in AED.
3. **No account system.** The source had no auth; neither does the port. The
   `auth` plugin is disabled.
4. **Newsletter `language` field** is set to the visitor's active language
   (`en`/`fa`) at subscribe time.
5. **`lucide-react` / `@tanstack/react-query`** are declared in the scaffold
   `package.json`; `react-query` is present at runtime (provides
   `QueryClientProvider` at `main.jsx`). Icons are inline SVG (`src/lib/icons.jsx`)
   so the storefront has zero icon-library dependency.
