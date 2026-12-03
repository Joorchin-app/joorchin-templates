# Saray Boutique Hotel — EN / فارسی

A responsive, bilingual boutique-hotel website built on the native root of
[Joorchin-app/J-T](https://github.com/Joorchin-app/joorchin-templates/tree/main/Boiler-plate),
created December 3, 2026. The platform entries, SDKs, router, native Vite
configuration, vendored UI, fonts, package manifest, and lockfile remain
unchanged.

## Run

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0 --port 5173
```

For a reverse-proxied preview, pass its hostname through Vite's environment
variable `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`, without modifying the
protected Vite config. Use `VITE_SITE_URL` at production build time to enable
the starter's absolute sitemap generation.

## Site

- `src/pages/Home.jsx`: bilingual content, discovered by the native platform router.
- `src/styles/hotel.css`: scoped theme, local fonts, mobile layouts, RTL styles.
- Sections: hero, promise band, rooms (3 room types with detail dialogs), tea
  house & dining, story with statistics, gallery with lightbox, guest reviews,
  FAQ, visit information, footer.
- Persistent EN/FA toggle, document language/direction, localized prices and
  numbers, Persian typography (Estedad), keyboard-accessible dialogs and navigation.
- Room detail dialogs with amenities, capacity, and area; "request this room"
  preselects the room in the booking form.
- Gallery lightbox with previous/next navigation, rotating testimonials, FAQs.
- All six photographs are original AI-generated illustrative assets, stored in
  `public/images`, declared in `joorchin/assets.json`, and resolved exclusively
  via the delivered `image()` helper.

## Before publishing

Saray is a demonstration brand. Replace the illustrative room names, nightly
rates (no seed price is authoritative), testimonials, establishment date,
approximate Tehran address ("demo address" is labeled in the UI), hours,
contact details, and photographs with verified business information. Guest
reviews are fictional and must be replaced before making claims about real
guest experiences.

## Real stay-request integration

- Model: `stayrequest`, declared in `joorchin/models.json`.
- Fields: name, phone, room, checkIn, checkOut, guests, note, language. All
  except note are required. Dates use Gregorian ISO format from native date
  inputs; UI copy, prices, and numbers are localized. Room values are stored as
  the canonical English names so records stay stable across languages.
- Audience: anonymous visitors may create requests. Public reads, updates, and
  deletes are explicitly denied, protecting contact information.
- API: the native visitor `createEntity` helper, not backoffice APIs.
- Client validation: check-out must be after check-in; native min attributes
  keep dates at today or later. No fake availability calendar, automatic
  confirmation, payment, email delivery, or staff dashboard exists.
- No extra backend, database, plugin, secret, or service token is required.
- Standalone preview has no `VITE_APP_ID`: submission is visibly disabled,
  while visitors can still explore rooms and plan a visit.
- Import the source/bundle into a native Joorchin website. The destination
  provisions the declared model and image mappings, and supplies its app ID.
  Do not manually author asset IDs or put credentials in VITE values.
- Requests are not confirmed reservations. The owner must contact the visitor
  to confirm availability and price before any booking exists.

## Verification

```sh
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

The original contract tests are retained; starter-specific model/image fixtures
were updated to the actual hotel declarations, preserving all rejection checks.
Exports validate and build at both `/` and `/app/joorchin-compat/`.

Browser smoke coverage: desktop/mobile EN/FA rendering, complete images, room
detail dialog → preselected booking, preview submission disabled, gallery
lightbox, FAQ, persistent language, RTL, and no uncaught browser errors. Real
writes must be verified after import: submit a valid request, confirm the
record in the owner workspace, verify anonymous read/update/delete are denied,
and test a rejected request without showing success.
