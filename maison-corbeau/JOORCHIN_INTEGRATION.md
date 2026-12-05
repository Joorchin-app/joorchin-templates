# Destination setup

Native **website** app imported from source. Requires the Joorchin `ecommerce`
plugin on the destination for the live catalog and server-cart actions.

## Declared models

| Model | Audience | Permissions | Purpose |
| --- | --- | --- | --- |
| `newsletter` | visitors (signed out) | `create: { public: true }`, read/update/delete: none | Footer newsletter capture. Stores `email`, `consent`, `language`, `source`. No email is sent. |

No product, variant, cart, order, payment or inventory models are declared — those
belong to the ecommerce plugin. Initial records: none. The newsletter model starts
empty; the storefront shows success only after the SDK confirms a persisted row.

The newsletter write also requires the app identity (`VITE_APP_ID`) injected at
import. Without it, the form reports that the template must be connected to a
Joorchin app and never calls the transport.

## Required plugin setup

- **ecommerce** — configure store settings (currency, tax, contact), delivery
  methods and pickup points, payment gateway and captcha; import product records
  with categories, variants and images; enable visitor authentication for the
  shopper cart. Until this is done the "Live" toggle on `/shop` cannot load a
  catalog and the live add-to-cart action fails closed.
- Checkout, address book and payment are **not implemented** in this template.
  The live action adds to the server cart; complete address, delivery and payment
  in the plugin's own cart/checkout surface (or wire it in `src/site/Shop.jsx` /
  `src/site/Product.jsx` using `@/api/plugins/ecommerce`).

## Managed images

Ten images are declared in `joorchin/assets.json` and referenced only through
`image()`: `hero`, three collection images, four product images,
`atelier-detail`, `newsletter-atelier`. After import, confirm they appear in the
app's Asset Library. Product/collection imagery is tied together in
`src/site/config.json`, so replacing an image only needs a new file with the same
key.

## Permissions to verify on the destination

- A signed-out visitor can create `newsletter` rows and cannot read, update or
  delete them.
- A visitor cannot read or write any plugin commerce model they should not.
- Editorial content is file-owned template copy (no CMS model); changing it is a
  source change, not an owner edit.

## Hosted checks (not yet run)

- Toggle EN/فا, reload, inspect RTL at 360 px and 1280 px.
- Search/filter/sort; open `/products/:slug` and `/journal/:slug` directly.
- Submit the newsletter signed out; confirm the stored row, the consent value and
  the recorded `language` in the authorised inbox.
- Configure the ecommerce plugin and repeat with a live catalog: confirm the live
  toggle, variant selection and server-cart add, and that failures show a retry
  message rather than demo data.

All app IDs are intentionally unmapped. Local tests, the build and the exporters
do not prove server acceptance.
