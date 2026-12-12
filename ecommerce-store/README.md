# Meridian Goods / کالاهای میریدین

Native bilingual EN/FA `ecommerce-store` template, based on `Boiler-plate`.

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

A general-purpose ecommerce storefront on the delivered Joorchin `ecommerce`
plugin: catalog with search and category filters, product detail pages, a
server-owned cart, a full checkout (delivery + payment), card-to-card
settlement with receipt upload, and an order-result page that verifies
payment with the server.

- `/` — storefront: hero, search/category filters, demo product cards,
  side-by-side spec comparison, and a live-catalog mode that loads real
  products from the plugin.
- `/products/:slug` — product detail (illustrated demo card by default; the
  real record in live mode, with no fallback to demo content on failure).
- `/shop/cart` — server cart: quantities, coupon, and server-computed
  subtotal/discount/tax/shipping/total.
- `/shop/checkout` — customer details, shipping address (province/city from
  the server's location data), delivery method, payment method; places the
  order and hands off to the gateway.
- `/shop/card-to-card/:authority` — manual-payment destination and receipt
  upload; the server verifies the receipt.
- `/shop/order-success` — confirms the gateway return with the server and
  polls the order until it settles.

## Integration and data boundaries

Requires the Joorchin `ecommerce` plugin for live products, server carts and
checkout, plus destination payment configuration for online orders. No
generic commerce models are declared — products, orders and payments are
plugin-owned. Product records, variants and payment setup require destination
configuration.

The demo bag is local to this browser and separate from the server cart.
Sample prices use USD. Live product data never falls back to demo products
on failure. The server owns commerce prices and totals and recomputes them
at checkout; the client never computes or submits order amounts, and no
success is claimed before the server confirms it.

All editorial cards, prices, sizes and origins are clearly labeled demo
content. Replace them with verified records in `src/site/config.json` before
publishing. Illustrations are original artwork, not photos. Images are
declared in `joorchin/assets.json` and accessed through `image()`.

EN/FA dictionaries are site-owned, language selection persists per template,
and document language/direction plus scoped RTL styles switch together.
Demo amounts, counts and dates are localized. Visitor-authored live records
are not machine-translated.

## Acceptance checks

- Toggle English/فارسی in both header and footer; reload, and inspect RTL
  at mobile widths.
- Search and filter the catalog; open detail routes directly and from cards;
  reload a detail URL.
- In demo mode, use the local bag; confirm it never touches the server.
- With a configured destination: load the live catalog, add to the server
  cart, and run a real checkout for each payment method. Verify the order and
  its totals in Joorchin — never infer success from the preview alone.
- Verify that no app identity means no API writes.
- Configure an authorized owner session through the destination platform
  before using private live data; this template does not provide an
  authentication screen.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this
directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered
SDKs are unchanged.
