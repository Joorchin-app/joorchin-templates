# Joorchin integration and delivery record

## Destination and security

- Intended destination: the Joorchin Website application selected by the owner at import.
- The app identifier and API origin are deliberately not copied into source. Runtime identity and all backend transport are provided by Joorchin through the native SDK.
- Native runtime remains `native`; the repository baseline preflight passed at `fc9394d982e27b8c85be70519ef2f0ad2708d804fefeff7b93fbd0ed86adb0ab` against reviewed baseline commit `6958642ce70e5fd4c5769e3ac99a0ed27b9f53d8`. This is baseline compatibility only; destination release and hosted deployment are not confirmed.

## Declared plugins

- `ecommerce`: live products, categories, collections, product search, server cart, delivery methods, account and generated shop/checkout routes.
- `auth`: required by ecommerce and used through the generated customer sign-in/account routes.
- `forms`: contact form submissions through `submitContactMessage`.
- `contact-info`: footer/contact channels through `useContactInfo`; channels remain empty until owner configuration.
- `newsletter`: newsletter subscription through `subscribe`; plugin response is shown without claiming mail delivery or confirmed opt-in.

The separate `delivery` plugin is not declared: this storefront only reads the ecommerce plugin's configured shipping-method list and does not implement carrier operations or tracking. The separate `payments` plugin is not declared. The inspected ecommerce SDK includes checkout/payment APIs and route constants, but this template's existing integration boundary deliberately marks checkout and payment unavailable; this UI does not link to or execute those flows.

## SDK wiring

- Homepage products: `listProducts({ sort: '-created_at', limit: 4 })`.
- Homepage categories / collections: `listCategories()` and `listCollections()`.
- Product search and category result sets: `searchProducts({ q, categoryId, collectionId, ... })`.
- Homepage add-to-cart for products without variants: `addToCart(productId, 1)`; variant products link to the generated product-detail route so a shopper can select a real variant.
- Cart: link to `SHOP_ROUTES.cart`; the plugin owns cart persistence, item mutations and server totals.
- Shop/product/account routes are sourced from `SHOP_ROUTES`; customer login uses `AUTH_LOGIN_PATH`. These pages are generated on Joorchin plugin install and are not duplicated in this source tree.
- Checkout/payment: not exposed by this template. Although the inspected SDK has checkout APIs and route constants, do not add a customer-facing checkout CTA or imply successful payment until the destination owner confirms the capability and tests it in hosted preview.
- Contact: `submitContactMessage({ name, email, phone, message })`.
- Contact data: `useContactInfo()`; no phone, email, address or social profile is hard-coded.
- Newsletter: `subscribe({ email, source })`.

## Models and assets

- Custom models: none. Products, categories, collections, addresses, carts and orders remain ecommerce-plugin owned. Static brand/editorial copy is source-owned and does not require a model.
- Stable authored image keys are declared in `joorchin/assets.json` and rendered via `image()` from `@/lib/images`. The five local editorial images are illustrative brand photography, not live catalog products.

## Capability and policy boundaries

- The inspected ecommerce SDK contract includes `listProducts`, `getProduct`, `searchProducts`, `listCategories`, `listCollections`, `getCart`, cart mutations, `checkout`, `getCheckoutPaymentMethods`, `startCheckout`, `confirmOrder`, `getShippingMethods` and `trackOrder`.
- The storefront links to plugin-owned shop, product-detail, cart and account journeys via the official route constants. Checkout/order/address/profile surfaces remain plugin-owned; this template adds no competing pages or direct checkout/payment actions. The destination plugin may expose links within its own routes, which must be verified in the hosted preview.
- No wishlist operation exists in the inspected storefront contract. Wishlist is omitted rather than represented as browser-only state.
- No hosted product records, shopper session, shipping configuration, payment gateway, live route, form inbox or newsletter confirmation has been tested from this checkout.
- Public policies, contact channels, product facts, stock, reviews and fulfillment promises must be configured and verified by the owner; the source does not invent them.

## Owner setup after import

1. Import into the intended Joorchin Website destination and confirm plugin installation for the declared IDs.
2. Add and publish real products, categories and collections in ecommerce, including Persian names/descriptions, images, variants, price currency and availability.
3. Configure Contact Info channels in Persian and select header/footer/contact/about placements.
4. Configure the Forms contact inbox, notification recipients and owner access.
5. Configure Newsletter consent/confirmation and delivery behavior.
6. Configure real delivery methods, locations, payment methods and any required gateway credentials in Joorchin.
7. Add owner-approved Persian legal, shipping and return policy content before publication.
8. Exercise shop/product/cart/checkout/account routes in the hosted preview with authorized test data; confirm server totals, session persistence, permissions, form inbox receipt and payment confirmation against the destination.

## Verification log

- **Local preflight:** PASS, reviewed repository baseline only; hosted target remains unconfirmed.
- **Local compatibility / typecheck / tests:** PASS (`pnpm check:joorchin`, `pnpm typecheck`, 31/31 tests).
- **Local production build:** PASS. Sitemap generation was skipped because `VITE_SITE_URL` was not supplied; set the public destination origin before release.
- **Authored storefront lint:** PASS for `Layout.jsx`, storefront components/pages and their helper modules. Full `pnpm lint` still reports 22 errors and 4 warnings in untouched platform/plugin, miniapp, booking, push and shared UI source; those protected areas were not modified to suppress existing findings.
- **Exports:** source archive and Joorchin application bundle generated locally after validation; these exports do not establish hosted import success.
- **Hosted import / route generation / live catalog / persistence / form inbox / newsletter / checkout:** pending. Do not treat a local render or SDK declaration as hosted verification.
