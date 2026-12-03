# car-parts-e-commerce-website — Joorchin integration

Native website app. Use injected `VITE_APP_ID`; do not reuse a source/staging identity or store credentials in Vite values. `VITE_BASE` controls the deployment base. `JOORCHIN_LOCAL_API_URL` optionally proxies `/api/v1` through the standalone adapter; browser code never contacts localhost directly.

## Provisioning
Import creates declared models and ingests declared images, not seed rows, plugins or credentials. Empty `src/joorchin-assets.generated.json` is intentional and must be replaced by the importer. Once identity exists, missing/foreign asset mappings are errors (not local-image fallbacks).

## Models
- `inquiry`: `name`, `email`, `phone`, `message`, `details`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `subscriber`: `email`, `source`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.

## Plugins and feature gaps
- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.
- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.
- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/cat-brakes.jpg`, `/images/cat-cooling.jpg`, `/images/cat-electrical.jpg`, `/images/cat-engine.jpg`, `/images/cat-filters.jpg`, `/images/cat-ignition.jpg`, `/images/cat-jacks.jpg`, `/images/cat-lighting.jpg`, `/images/cat-suspension.jpg`, `/images/facility.jpg`, `/images/hero.jpg`, `/images/jacks-shop.jpg`. Replace these with licensed bytes and keep the manifest keys.

## Acceptance
Follow `PARITY.md`. Builds and exports do not establish persistence, permissions, plugin setup, transactionality, email delivery or rendered hosted acceptance. No destination app was used in this migration.
