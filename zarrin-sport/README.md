# Zarrin Sport / زرین اسپرت

Native bilingual EN/FA `zarrin-sport` template, based on `Boiler-plate`. A
Persian-first (RTL) sports goods store — athletic shoes, gym wear, strength
equipment, football and volleyball gear and team kits — with a bright minimal
look and a complete, server-owned purchase flow.

## Run and validate

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

## What it is

A storefront on the delivered Joorchin `ecommerce` plugin: category browsing,
catalogue search with sort, product detail pages, a server-owned cart and a full
checkout (delivery + payment) with online gateway hand-off, cash on delivery,
card-to-card settlement with receipt upload, and an order-result page that
verifies payment with the server.

- `/` — home: hero, six category tiles, featured products, service promises and
  a contact band fed by the `contact-info` plugin.
- `/catalog` — the whole catalogue with search, category chips and sort; the
  sample catalogue (illustrated, labeled) and the live store catalogue are two
  explicit modes that never mix.
- `/categories/:slug` — one category's banner and only its products.
- `/products/:slug` — product detail (image, price, description, specs,
  options, add to cart) for sample cards and live plugin records alike.
- `/about` — brand story, store values, category links and contact placement.
- `/shop/cart` — the store cart (server totals, coupons) plus the browser-local
  sample bag preview, clearly marked as never an order.
- `/shop/checkout` — customer details, shipping address (province/city from the
  server's location data), delivery method, payment method; places the order
  and hands off to the gateway.
- `/shop/card-to-card/:authority` — manual-payment destination and receipt
  upload; the server verifies the receipt.
- `/shop/order-success` — confirms the gateway return with the server and polls
  the order until it settles.

## Integration and data boundaries

- Products, orders, payments and carts are plugin-owned; `joorchin/models.json`
  is empty on purpose. Prices and totals are always server-owned.
- The sample catalogue (`src/site/config.json`) is illustrative content with
  sample prices in Toman; live data never falls back to it on failure.
- Contact and social data come only from `contact-info`; nothing is hard-coded.
- Account links use the plugin route constants (`/auth/login`, `/shop/account`);
  staff management is the plugin admin, not a custom panel.

See `DESIGN.md` for the visual direction and `JOORCHIN_INTEGRATION.md` for the
destination setup checklist.
