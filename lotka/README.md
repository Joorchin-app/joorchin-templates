# Lotka — tazeh market

A bilingual Persian/English fresh-food storefront for the Joorchin native website runtime. The home page presents seafood, chicken and meat, with an ecommerce-backed catalog, cart and checkout plus editorial delivery, recipe and freshness sections.

This app uses the current native scaffold from [`Boiler-plate`](../Boiler-plate/). Keep the platform SDK, routes, Vite configuration and scaffold manifest intact; build the store in `src/pages/`, `src/components/storefront/` and the site styles.

## Data and integrations

- Products, cart and orders are managed by the `ecommerce` plugin. The platform installs its required dependencies.
- Guest contact messages and newsletter signups use the `forms` plugin. The owner must configure the `newsletter` form key and its `email` and `language` fields after import.
- There are no custom entity models. Product images and editorial photos are declared in `joorchin/assets.json` and rendered through `image(key)`.
- Store policies, delivery areas, slots and fees in the storefront are editorial defaults, not a live carrier integration. Confirm them against the destination business before publishing.

See [`JOORCHIN_INTEGRATION.md`](JOORCHIN_INTEGRATION.md) for owner setup and hosted-preview checks, and [`START_HERE.md`](START_HERE.md) for the working contract.

## Develop and validate

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

Standalone development has no Joorchin app identity, so API-backed shop and form actions cannot be verified locally. Confirm real catalog, checkout and form persistence in the hosted preview after importing into a **website** app. Both exporters run compatibility checks and builds before producing artifacts.
