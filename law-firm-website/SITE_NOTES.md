# Andisheh & Partners — EN / فارسی

A responsive, bilingual boutique law-firm website built on the native root of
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
- `src/styles/legal.css`: scoped theme, local fonts, mobile layouts, RTL styles.
- Sections: hero, promise band, six practice areas, the firm (story, statistics,
  meeting-room and desk photos), counsel (initials only, no purpurated staff
  photos), three-step process, client words, FAQ with library photo, contact
  band, footer.
- Persistent EN/FA toggle, document language/direction, localized numbers,
  Persian typography (Estedad), keyboard-accessible dialogs and navigation.
- All four photographs are original AI-generated illustrative assets, stored in
  `public/images`, declared in `joorchin/assets.json`, and resolved exclusively
  via the delivered `image()` helper.

## Before publishing

Andisheh & Partners is a demonstration brand. Replace the illustrative lawyer
names and roles (initials are deliberately used instead of photos purporting
to show real staff), practice areas, statistics, testimonials, approximate
Tehran address ("demo address" is labeled in the UI), hours, contact details,
and photographs with verified business information. Client quotes are
fictional and must be replaced before making claims about real client
experiences. The disclaimer that the site is information, not legal advice,
must remain; a lawyer-client relationship requires a signed agreement.

## Real consultation-request integration

- Model: `consultationrequest`, declared in `joorchin/models.json`.
- Fields: name, phone, practiceArea, preferredDate, preferredTime, note,
  language. All except note are required. Dates use Gregorian ISO format from
  native date inputs; UI copy and numbers are localized. Practice-area values
  are stored as the canonical English names so records stay stable across
  languages.
- Audience: anonymous visitors may create requests. Public reads, updates, and
  deletes are explicitly denied, protecting prospective-client contact
  information.
- API: the native visitor `createEntity` helper, not backoffice APIs.
- Client validation: preferred date must be today or later. No fake calendar,
  automatic confirmation, payment, fee quotes, email delivery, or staff
  dashboard exists.
- No extra backend, database, plugin, secret, or service token is required.
- Standalone preview has no `VITE_APP_ID`: submission is visibly disabled,
  while visitors can still explore the practice and prepare questions.
- Import the source/bundle into a native Joorchin website. The destination
  provisions the declared model and image mappings, and supplies its app ID.
  Do not manually author asset IDs or put credentials in VITE values.
- Requests are not confirmed consultations, and no lawyer-client relationship
  arises from submitting the form. The office must contact the visitor to
  confirm the fixed fee and slot.

## Verification

```sh
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

The original contract tests are retained; starter-specific model/image fixtures
were updated to the actual firm declarations, preserving all rejection checks.
Exports validate and build at both `/` and `/app/joorchin-compat/`.

Browser smoke coverage: desktop/mobile EN/FA rendering, complete images,
practice area → preselected booking form, lawyer select, preview submission
disabled, FAQ, persistent language, RTL, and no uncaught browser errors. Real
writes must be verified after import: submit a valid request, confirm the
record in the owner workspace, verify anonymous read/update/delete are denied,
and test a rejected request without showing success.
