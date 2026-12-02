# Morrow & Moss — bilingual storefront

## Two explicit targets

- **Live preview:** the existing Next.js App Router + PostgreSQL/Drizzle application at the workspace root. Newsletter signup is backed by PostgreSQL. This is not presented as a native Joorchin import.
- **J-T-native delivery:** `joorchin-native/`, cloned from https://github.com/tahalahij/J-T at commit `5131700c2cbfb9c04ee2d7f4bdb53ab3dde38419`. It uses the real native React/Vite scaffold, native route discovery, delivered SDK, managed image helper, fonts, unchanged protected platform files, unchanged tests and exporters, and frozen pnpm lockfile.

The same translated UI, catalog, cart, and styles power both targets. Run `node scripts/sync-joorchin.mjs` after changing shared storefront files. It generates only site-owned native pages/components/styles, managed images and model declarations; it does not replace protected framework files or weaken validators.

## English / Persian

- A persistent EN / فارسی switch appears in the desktop/mobile header and mobile menu.
- The Next.js server reads the preference cookie to return the matching HTML language/direction. The native app restores its browser preference. Changing language does not reset the cart.
- Persian uses self-hosted Vazirmatn, right-to-left layouts, localized product names, options, descriptions, accessibility labels, help pages, reviews, validation messages, and Persian numerals.
- Search supports Persian and English simultaneously, normalizing Arabic/Persian letter variants and zero-width spaces. Category identifiers, product IDs, and option IDs stay language-independent.
- Prices stay in **US dollars** in both languages. This is language localization, not an exchange-rate or payment integration.
- Translations live in `src/lib/translations.ts` and `src/lib/catalog-fa.ts`.

## Commerce status

The product catalog and review data are illustrative; review text is marked as sample content. The cart is browser-local. Checkout is explicitly a preview; it does not save shipping data, create orders, or process payments. No payment provider or merchant credentials are configured.

## Native persistence and permissions

The native newsletter form calls the delivered `createEntity` visitor SDK only when Joorchin injects a real `VITE_APP_ID`. It reports success only after the server confirms the write. The newsletter model permits public create and denies public read/update/delete. The original inquiry example model and sample image remain to satisfy unchanged upstream regression tests; the storefront does not use that example model. No payment/order entities are fabricated.

Images are stored in `joorchin-native/public/images/`, declared in its `joorchin/assets.json`, and accessed through the delivered `image()` helper. The destination importer creates real asset mappings. No app identities, credentials, customer records or fabricated asset IDs are bundled.

## Native validation and artifacts

From `joorchin-native/`:

1. `pnpm install --frozen-lockfile --ignore-scripts`
2. `pnpm test`
3. `pnpm build`
4. `pnpm export:joorchin`
5. `pnpm export:bundle`

The exporters validate and build both `/` and `/app/joorchin-compat/` bases. The generated source and full-bundle tarballs are copied to `public/downloads/` for delivery. Import into a native **website** app using a compatible Joorchin importer. Local validation does not guarantee destination acceptance or configure plugins/payment credentials.

## Browser regression checks

Install the Chromium runtime with `npx playwright install chromium`, then run `node scripts/test-bilingual.mjs` after starting the managed Next.js preview. Set `STOREFRONT_TEST_URL` to override `http://127.0.0.1:3000`.

For the native build, run `NATIVE_BASE=/app/joorchin-compat/ node scripts/test-bilingual.mjs --native` after exporting. The script serves the native build temporarily and always closes its server/browser.
