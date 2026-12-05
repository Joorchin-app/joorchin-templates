# Maison Corbeau / مزون کوربو

Native bilingual EN/FA **fashion ecommerce** storefront, based on
[`Boiler-plate`](../Boiler-plate), the canonical Joorchin React/Vite scaffold.

A Parisian ready-to-wear atelier: bone-paper palette, one enamel-red accent,
Cormorant Garamond + Manrope, and campaign photography for the demo collection.

## Run and validate

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0        # add __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=.e2b.app for Arena previews
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

## Routes

| Route | Page | Notes |
| --- | --- | --- |
| `/` | Home | hero, collection tiles, featured pieces, atelier, journal, newsletter |
| `/shop` | Shop | search, collection/category filters, sort, demo ⇄ live catalog |
| `/collections` | Collections | the three collections with their pieces |
| `/atelier` | Atelier | studio story, promises, contact/policy placeholders |
| `/journal` | Journal | editorial index |
| `/journal/:slug` | Article | one note |
| `/products/:slug` | Product | gallery, size chips, specs, disclosures, related pieces |

## Bilingual EN/FA

- Site-owned `en` / `fa` dictionaries in `src/site/shared.js` and `config.json`;
  Persian copy is written, not transliterated.
- Language toggle in the header, footer and bag drawer; the choice persists in
  `localStorage` and `document.documentElement.lang` / `dir` switch with it
  (`src/site/state.jsx`), plus scoped `is-fa` RTL rules in `template.css`.
- Prices, counts and dates are localised (`Intl`) in both languages.
- Newsletter submissions record the visitor's `language`.

## Integrations and data boundaries

Requires the Joorchin **ecommerce** plugin for the live catalog and server-cart
actions. Product, variant, cart and order models belong to that plugin — this
template declares **no commerce models of its own**. One public write-only
capture model (`newsletter`) is declared for the footer sign-up.

- Demo catalog, bag and prices are illustrative; sample prices use USD.
- The demo bag is browser-local (`localStorage`), validated against the current
  catalog on every load, and is **never an order**. Checkout and payment are
  deliberately not implemented here; the live product action adds to the
  server cart, and the plugin/store owns address, delivery and payment.
- Live catalog data never falls back to demo products on failure.
- Images live in `public/images/`, are declared in `joorchin/assets.json`, and are
  read through `image()` from `@/lib/images`.

See [JOORCHIN_INTEGRATION.md](JOORCHIN_INTEGRATION.md) for destination setup,
model permissions and the setup gaps that remain.

## Acceptance checks

- Toggle EN/فارسی in header, footer and bag drawer; reload and inspect RTL at
  mobile widths.
- Search in English and Persian (including `ي`/`ی` and `ك`/`ک` variants); filter
  by collection and category; change sort order; clear filters.
- Add pieces from home, shop and product pages; change quantities in the drawer;
  reload and confirm the validated bag persists and stale rows are dropped.
- Open `/products/long-coat` and `/journal/cut` directly; check related pieces
  and the not-found states.
- Submit the newsletter while unconfigured (expect a setup message, no write),
  then on a configured destination as a signed-out visitor and verify the stored
  row in the authorised inbox.

All editorial copy, prices, dates and business details are demo content.
