# Joorchin integration — جوانه‌زار (plant-nursery-store)

Target app ID: `6b28e346f672685242e99814` (Website app, native runtime).
Branch folder: `plant-nursery-store/` inside the templates repository.
The API server is same-origin on Joorchin hosting (Vite proxy locally);
no backend URL is hardcoded anywhere — all calls go through the bundled
`@/api/*` SDK files. The BYF-only client package is not installed.

Preflight (baseline only, deployment target not independently supplied):
`node scripts/preflight.mjs` → PASS: repository baseline
`6958642ce70e5fd4c5769e3ac99a0ed27b9f53d8` matches scaffold revision
`fc9394d982e27b8c85be70519ef2f0ad2708d804fefeff7b93fbd0ed86adb0ab`.
No protected platform file was edited (verified by `pnpm check:joorchin`
against `joorchin/contracts/native-scaffold.json`).

## Models and initial records

`joorchin/models.json` is intentionally **empty** (`[]`).

- No custom editorial model was added: care guides, FAQs, the seasonal
  calendar and finder recommendations are fixed brand copy owned by the
  developer (`src/lib/nursery-content.js`), exactly the “developer changes
  it, owner does not edit it in Studio” case from the brief types.
- Nothing duplicates plugin data: products, categories, collections, cart,
  orders, addresses and delivery all live in the ecommerce/delivery plugins
  and are read at runtime. No generic model holds shop or contact data.
- Initial records are therefore all owner/plugin records created in Studio
  after import (see “Not verified”): contact-info channels, ecommerce
  products/categories/collections/prices, delivery methods and pickup
  points, and payment gateway settings. A fresh import starts with honest
  Persian empty states for each of these.

## Plugins

`joorchin/plugins.json` declares exactly, with no duplicates:

```json
{ "plugins": ["ecommerce", "delivery", "payments", "auth", "contact-info"] }
```

How each declared plugin is wired (every one is imported by authored code,
as `pnpm check:joorchin` requires):

- **ecommerce** — `@/api/plugins/ecommerce`
  - `useProducts` on Home (live product grid with server prices via
    `formatPrice` and honest stock badges), `useCategories` on Home and
    Collections, `listCollections` (react-query) on Collections.
  - `addToCart` from product cards (variant-aware; success shown only after
    the server cart resolves, failures show `error.message`).
  - Authored storefront pages built on the SDK (this site never calls
    `payments.createPayment()` for shop orders and never computes totals —
    the server prices everything):
    - `/shop` and `/shop/products` — `useProductSearch` catalogue with URL
      params for `q`, `categoryId`, `sort` (`-created_at`, `price`, `-price`),
      `inStock`, `limit`/`skip` pagination; `useCategories` chips. When no
      app id is configured or the live catalogue is completely empty, badged
      sample rows (`DEMO_PRODUCTS`) stand in and are not purchasable.
    - `/shop/product-detail/:id` — `useProduct`, gallery, variant/qty pickers.
    - `/shop/cart` — `getCart`, `updateCartItem`, `removeFromCart`,
      `clearCart`, `applyCoupon`/`removeCoupon` (react-query mutations,
      server totals only).
    - `/shop/checkout` — `useAddresses` (saved addresses), new address with
      the `useShippingLocations` province/city catalog, delivery methods and
      pickup locations from the delivery plugin, `useCheckoutPaymentMethods`
      flags, then `checkout()`; online orders hand off with
      `redirectToPayment()` (never `startCheckout()` right after).
    - `/shop/order-success` — `useOrderPaymentResult` verifies the gateway
      return server-side and polls while pending; retry uses its `retry()`.
  - `SHOP_ROUTES` constants remain for the plugin card-to-card route
    (`/shop/card-to-card/:authority`) linked from the order-result page.
- **delivery** — `@/api/plugins/delivery`
  - `listDeliveryMethods()` and `listPickupLocations()` on `/delivery`
    (react-query, with loading/error/empty states). Costs are displayed only
    when the server row carries them; the authoritative cost is computed at
    checkout by the server.
- **payments** — `@/api/plugins/payments`
  - Used only for one custom, payer-entered amount: the optional
    consultation-deposit box on `/wholesale`. The visitor types an amount in
    تومان, it is converted to ریال for the gateway call, `listGateways()`
    decides whether the box is enabled at all (fail-closed when no gateway
    is configured), and `redirectToPayment()` hands off to the bank. This is
    deliberately separate from shop checkout.
- **auth** — `@/api/plugins/auth` (+ `normalizeIranianMobile` from
  `@/api/auth`)
  - Authored customer sign-in at `/auth/login` (`AUTH_LOGIN_PATH`):
    SMS one-time code (`requestOtp`/`verifyOtp` with `normalizeIranianMobile`
    from `@/api/auth`, 60-second resend countdown), password login
    (`loginWithPassword`) and uniform forgot-password (`forgotPassword`
    never reveals whether an account exists). Success navigates to a
    `safeReturnPath(?next, "/")` destination. Signed-in detection on this
    page uses mount-gated `hasAuthToken()` (the SDK reads localStorage,
    which does not exist during the server first-frame render).
  - `useCustomerProfile()` in the Layout header to switch between
    «ورود مشتریان» and «حساب من»; staff sign-in remains the plugin page at
    `SITE_ADMIN_LOGIN_PATH` (`/admin/login`).
  - `normalizeIranianMobile` validates/normalises Iranian mobile inputs in
    the enquiry forms before an SMS is composed.
- **contact-info** — `@/api/plugins/contact-info`
  - `src/components/ContactLinks.jsx` is a verbatim copy of
    `examples/contact-info/ContactLinks.jsx`, rendered strictly from
    `byPlacement[placement]` (`header` top strip, `footer`, `contact` on
    /contact, `about` on /about). No fallback to all channels, and no
    phone, email, social link, address or opening hours are hardcoded
    anywhere in authored code.
  - The enquiry forms (`InquiryForm`) read the `contact` placement and
    hand the composed request to the visitor’s SMS app (`sms:` channel when
    configured, otherwise the direct-call channel). The forms plugin is not
    in the required plugin list, so no form pretends to write to a backend
    it does not have.

## Permissions

No custom models exist, so there are no model permission objects to weaken:
no `create.public`, `update.public` or `delete.public` is set anywhere.

Plugin permission boundaries (to confirm on the hosted app):

- Public reads: active products, categories, collections and delivery
  methods are storefront-safe reads the plugins already expose to visitors.
- Cart writes and checkout belong to the ecommerce plugin’s own session and
  server-side pricing; signed-out shoppers use the plugin’s cart/checkout
  pages, signed-in shoppers their account.
- Customer profile reads use the visitor’s own auth session; a customer
  token grants no staff authority. Staff/admin work goes through
  `/admin/login` and the plugins’ own admin surfaces — no
  `@/api/backoffice/*` import exists in visitor pages.
- Contact channels are owner-written in the contact-info plugin admin and
  read-only for visitors.

## Managed images

All imagery lives in `public/images/` and is declared in
`joorchin/assets.json` (14 keys, 10 unique files). Authored code renders
them exclusively with `image(key)` from `@/lib/images`; server product and
category images come from ecommerce rows at runtime.

| Key | File |
| --- | --- |
| `greenhouse-hero`, `hero` | `public/images/greenhouse-hero.jpg` |
| `monstera-corner`, `card0` | `public/images/monstera-corner.jpg` |
| `repotting-hands` | `public/images/repotting-hands.jpg` |
| `pots-shelf`, `card1` | `public/images/pots-shelf.jpg` |
| `sapling-rows`, `card2` | `public/images/sapling-rows.jpg` |
| `balcony-garden` | `public/images/balcony-garden.jpg` |
| `wholesale-trays` | `public/images/wholesale-trays.jpg` |
| `watering-light` | `public/images/watering-light.jpg` |
| `consultation-corner` | `public/images/consultation-corner.jpg` |
| `sample` | `public/images/sample.png` (starter contract file, kept declared) |

The old starter placeholder PNGs (`hero.png`, `card0–2.png`) were replaced
by these generated nursery photographs; `sample.png` is retained because
the scaffold’s own contract tests reference it. `src/joorchin-assets.generated.json`
was **not** authored or edited — it still holds the empty starter mapping
and must be populated by the GitHub → Studio import for app
`6b28e346f672685242e99814` (manual uploads to Studio `/assets` alone do not
populate that file).

## Dashboard

No custom dashboard was built because there are no custom models.

- Shop data (products, categories, collections, orders, prices): managed in
  the ecommerce plugin admin delivered with the plugin.
- Delivery methods and pickup points: delivery plugin admin.
- Payments gateway: payments plugin settings.
- Customers and staff sign-in: auth plugin (`/auth/login` for customers,
  `/admin/login` for staff) — the site links to both and builds neither.
- Phone, email, socials, address, hours: contact-info plugin admin; the
  site renders strictly per placement.

If the owner later wants editable care guides, add a `care_guide` model with
`published` + `sortOrder` and a small dashboard from `examples/dashboard/`;
the guide pages already isolate their content in
`src/lib/nursery-content.js` for that migration.

## Verification evidence

Run locally in `plant-nursery-store/` (Linux, Node 22 in this sandbox,
pnpm 12.3.4 via corepack; the pinned typechecker ran fine):

- `node scripts/preflight.mjs` — PASS (repository baseline
  `6958642c…` matches scaffold `fc9394d9…`; deployment unconfirmed — no
  independent target manifest was supplied).
- `pnpm check:joorchin` — PASS: “local native scaffold, declarations,
  assets, internal links and site wiring.”
- `node scripts/check-routes.mjs` — `17/17 pages rendered a first frame`
  (Home, About, Collections, Contact, Delivery, Faq, Guides, Guides detail,
  PlantFinder, Wholesale) with `VITE_APP_ID` unset.
- `pnpm test` — 40/40 tests pass.
- `pnpm build` — PASS (`check:joorchin` + `tsrs` typecheck + Vite build;
  the sitemap plugin notes `VITE_SITE_URL` is unset locally, as expected).
- `pnpm lint` on all authored files — clean. (A full-repo `pnpm lint` still
  reports pre-existing scaffold findings in untouched platform files such
  as `src/sections/booking/*` and `src/seo/EnamadSeal.jsx`; none are in
  files this app authored.)
- `pnpm dev` without `VITE_APP_ID` was started for a local image preview
  (Vite ready on port 5173); standalone calls without an app id fail by
  design and the pages render their Persian error/empty states.

Commands from the original handoff that differ in this template version:
there is no `check:delivery` npm script; the equivalent delivery lint is
`node scripts/check-compat.mjs --delivery`, which passes once this file and
`DESIGN.md` are complete (see below). `pnpm export:joorchin` was not run as
a delivery requirement because the handoff is a GitHub → Joorchin Studio
import of this subdirectory, not an archive import.

## Not verified

Nothing below was verified against the hosted app
`6b28e346f672685242e99814`; local checks cannot prove server acceptance.
Required after GitHub → Joorchin Studio import:

1. **Asset map population.** Confirm `src/joorchin-assets.generated.json`
   is populated with appId `6b28e346f672685242e99814` and every declared
   image key above. Manual uploads to Studio `/assets` alone do not
   populate that file; the import must ingest `public/images/*` from
   `joorchin/assets.json`. Until then, app-bound previews will throw the
   documented “has not been imported for this Joorchin app” error (by
   design), while `pnpm dev` without `VITE_APP_ID` previews the bundled
   files.
2. **Real owner data.** Add in Studio: contact-info channels (phone, SMS,
   address, hours, socials — assigned to header/footer/contact/about
   placements), ecommerce products/categories/collections with ریال
   prices and stock, delivery methods and pickup points, and payment
   gateway settings. Until then the live sections correctly show their
   Persian empty states.
3. **Hosted route and write verification.** On the hosted preview: open
   every route, follow a product/category into the plugin shop, reload a
   product-detail page directly (no error boundary), add one item to the
   cart and complete one real checkout/order write against a test product,
   verify totals come from the server, confirm the delivery cost at
   checkout, sign in as a customer (`/auth/login`) and as staff
   (`/admin/login`), and confirm the permission boundary (customer cannot
   reach admin surfaces; signed-out visitors cannot write orders/admin
   data). Also verify the enquiry SMS path end-to-end (a real SMS channel
   must be configured first) and one deposit payment of a known small
   amount to confirm the gateway interprets the amount unit as expected.
