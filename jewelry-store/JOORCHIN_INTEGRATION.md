# ĀRĀ: Joorchin integration and launch checklist

## Audit and architecture

The original template was React/Vite with two authored routes, placeholder art, fixture products, and a demo cart. The native router, SDK, platform contracts, lockfile and build tooling are preserved. Pages in `src/pages` assemble storefront modules in `src/site`; TanStack Query and Joorchin SDK hooks supply catalog data. No replacement backend, custom commerce model, or bundled inventory is used.

| Journey | Route or integration |
| --- | --- |
| Discover | `/`, `/about`, `/collections` |
| Explore | `/products`, `/search`, `/categories/:slug`, `/collections/:slug`; SDK faceted search with URL filters, sorting, availability and pagination |
| Evaluate | `/products/:slug` (SDK product **ID** in this URL segment), gallery, attributes, variant selection, related products and Product SEO |
| Save and purchase | `/wishlist` (browser preference of product IDs only), `/bag` (Joorchin cart), then plugin-native checkout |
| Customer and support | Native account/profile/addresses/orders; `/contact`, `/guide/:topic`, native unmatched-route page |

## Provisioning

1. In a confirmed Joorchin **website** app, import `joorchin-source.tar.gz` as source, or `joorchin-app.tar.gz` as a full bundle. There is no mapped destination in this repository. The importer must install `auth`, `delivery`, `ecommerce`, `forms`, `newsletter`, `cms` and `faq-kb`, materialize plugin pages and generate the image asset map. Use the platform's generated `/shop/checkout` and `/shop/account` surfaces, not substitute pages.
2. In the shop admin, configure currency, tax, delivery/pickup, enabled payment methods, customer login and contact data. Set up the built-in contact inbox and newsletter delivery/verification behavior. No generic model permissions or custom admin are required. Owners manage ecommerce records through the plugin admin. Customers use site-user auth only; order and address access remain server-authorized. No operator or staff credentials belong in the frontend.
3. Publish real product/category/collection records. For the three homepage category links create category slugs `rings`, `necklaces`, and `earrings` with appropriate localized names. Add imagery, title, description, stock, SKU, price, currency and applicable attributes; add real variant SKUs, stock and prices where applicable. Use collection membership/order managed in the plugin. The included AI-generated campaign images do not represent inventory or verify any material claim.
4. Store fixed merchant-managed prices in Joorchin; optional compare-at pricing displays only when higher. The selected variant SKU is sent with product ID and quantity. The server validates inventory and prices, and owns coupons, shipping, tax, totals and order creation. No live metal pricing, fabricated orders, or payment simulation is implemented here. If a payment gateway is not available, enable a supported merchant order method only if appropriate (e.g. cash on delivery); otherwise do not launch transactional checkout.
5. Review/publish merchant-specific legal, privacy, return and shipping policies. The guide supplies general help, not guarantees about merchant terms. Configure production payment separately from any sandbox method.

## Environment and validation

- `pnpm install --frozen-lockfile`, then `pnpm dev` for the unconnected preview. This mode does not show products or accept mutations. A merchant must provision an actual site to see and operate its catalog.
- Joorchin injects public `VITE_APP_ID` and `VITE_BASE` at deployment; do not set an arbitrary local ID (it will not provision assets, plugin pages, or API routes). Set `VITE_SITE_URL` to your published origin for the build-time sitemap. No private variables are required in source.
- `pnpm test`, `node scripts/check-routes.mjs`, `pnpm build`, `pnpm export:joorchin`, and `pnpm export:bundle` validate local delivery. They cannot validate plugin page provisioning or actual live transactions.
- Before launch, on the imported app: check served photos and draft visibility; use known product/category/collection identifiers; test a discounted variant, insufficient stock, a second shopper, cart quantities, coupon, delivery repricing, guest or signed-in checkout, cancellation/return and order ownership; find a real contact message and newsletter signup in their respective admin surfaces. Verify payment confirmation from Joorchin, never from a browser redirect alone.
- No live app was provided. Orders, authentication, delivery, payment and real submissions were not exercised against a tenant. Native plugin-owned surfaces may use Joorchin styling. Wishlist does not synchronize across browsers. Search operates on the fields supported by Joorchin's index; materials and other attributes can be exposed as facets through catalog configuration. Search suggestions use debounced ecommerce search. Apply the `featured` product tag to show merchant selections on the homepage.

## Merchant-managed editorial content

Publish CMS pages with slugs `ara-story`, `ara-shipping`, `ara-care`, `ara-privacy` and `ara-terms`. Use plain text, with paragraph breaks, for these storefront bodies. The storefront never injects CMS markup into HTML. Configure active FAQs with question, answer and sort order in `faq-kb`. General guidance is distinct from the merchant’s published policies.
