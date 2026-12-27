# App integration notes — Apex Motor (اپکس موتور)

Default: native Joorchin website app (`src/pages/Home.jsx`, `src/data/apexData.js`, `src/styles/apex.css`).

## Declared Models (`joorchin/models.json`)
All three models allow anonymous visitor `create` and deny public `read`, `update`, and `delete` so customer contact information stays private:
- `orderrequest`: cart checkout submission requests (`customerName`, `phone`, `city`, `itemsSummary`, `totalToman`, `note`).
- `consultationrequest`: VIP interior & Stage 2 tuning consultation requests (`carModel`, `phone`, `requestType`, `note`).
- `newslettersubscriber`: Apex Club newsletter signups (`email`).

## Visitor API & Identity Behavior
- Uses delivered `createEntity` and `APP_ID` from `@/api/joorchin` (never `@/api/backoffice/*`).
- No separate backend, database, plugin, secret, or service token is required.
- When `VITE_APP_ID` is absent in standalone preview, form submissions are visibly disabled with clear Persian guidance while browsing, filtering, fitment lookup, wishlist, hotspot exploration, and cart calculation remain fully interactive.
- Orders and consultation requests are not confirmed until the Apex Motor team contacts the customer.

## Assets (`joorchin/assets.json`)
22 local automotive images plus `sample.png` live under `public/images/` and resolve through `image(key)` from `@/lib/images`.
