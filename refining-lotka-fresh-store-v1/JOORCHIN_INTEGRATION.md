# Lotka Fresh Store v1

This is a static React and Vite BYF application. The site uses the Joorchin client SDK for entities, authentication, media and guest forms. The host supplies `VITE_APP_ID` and the preview prefix `VITE_BASE`. The optional `VITE_JOORCHIN_SERVER_URL` overrides the public API origin. Keep secrets out of all Vite variables.

## Public design preview

Build without an app ID to browse the bundled catalog and local photos. The cart works locally. Checkout and contact submissions are disabled, and admin links return to the home page. Set the app ID when connecting to Joorchin. Connected stores always use live data.

## Import and first sign-in

1. Import this directory as the source root of a new BYF app. The importer provisions the declarations in `joorchin/` and generates `src/joorchin-assets.generated.json`. Keep the checked-in map empty. Verify the Forms plugin installed and allows guest messages.
2. Open `/admin/login` in the preview and sign in with a Joorchin site administrator who has app-wide read, write and bulk data access. There is no local administrator or default password.
3. On explicit sign-in, the app checks all seed collections. When all are empty it adds 5 categories, 29 products, 7 content blocks and 2 settings records from `joorchin/seed.json`. A failed read stops initialization. The importer itself does not restore rows. Public pages and builds never write sample data.
4. To resume an interrupted import, open **اطلاعات نمونهٔ لوتکا** on the dashboard and choose **افزودن اطلاعات نمونه**. This inserts missing slugs and keys, including deliberately deleted samples. It preserves rows with matching identities. If you empty every seed collection, another eligible sign-in will initialize them again.
5. Check prices, availability, delivery terms, sample reviews, contact details and generated photos before publishing. Replace examples with the store's own information.

## Data and access

The site uses `category`, `product`, `content` and `setting`. Guest orders are requests in the Forms message inbox. An `LK-` reference distinguishes them from contact messages. Staff maintain the fulfillment state in the private `order_status` model keyed by the Forms message ID. Verify totals and stock before confirmation.

Public reads use explicit field lists and restrict catalog rows to `published` records. The model rules name the site administrator, site administrator with team management, and shop manager presets. Platform capabilities and data policies still apply. The dashboard checks site staff membership. Media uploads use the staff SDK. Only the unfinished cart is kept in app-scoped browser storage. There is no payment processing or stock reservation.

## Verification

Run the following commands from this directory.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm check:joorchin
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

Local checks cover the model and image contracts, seed integrity, retry behavior, TypeScript, and static builds at root and preview paths. Browser checks used the actual client SDK with simulated API responses. No hosted app was mapped at delivery. Verify live sign-in, permissions, asset uploads and the guest Forms inbox after import.
