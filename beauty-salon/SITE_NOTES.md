# Māh Beauty Studio — EN / فارسی

A responsive, bilingual beauty salon website built on the native root of
[tahalahij/J-T](https://github.com/tahalahij/J-T), imported December 1, 2026.
The platform entries, SDKs, router, native Vite configuration, vendored UI,
fonts, package manifest, and lockfile remain unchanged.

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
- `src/styles/salon.css`: scoped theme, local fonts, mobile layouts, RTL styles.
- Sections: hero, care commitments, service collections, story, care ritual,
  artists, gallery, testimonials, FAQ, visit information, footer.
- Persistent EN/FA toggle, document language/direction, localized prices,
  Persian typography, keyboard-accessible dialogs and navigation.
- Treatment menu with category tabs and 11 treatment options.
- Gallery lightbox, navigable reviews, FAQs, artist-specific booking requests.
- All four salon/beauty photographs are original AI-generated illustrative assets,
  stored in `public/images`, declared in `joorchin/assets.json`, and resolved
  exclusively via the delivered `image()` helper.

## Before publishing

Māh is a demonstration brand. Replace the illustrative artist names, testimonials,
rating, establishment date, approximate Tehran address, hours, services, and prices
with verified business information. Artist initials are deliberately used instead
of photos purporting to show real staff. Replace the testimonial content before
making claims about real customer experiences.

## Real appointment-request integration

- Model: `appointmentrequest`, declared in `joorchin/models.json`.
- Fields: name, phone, treatment, artist, preferredDate, preferredTime, note,
  language. All except note are required. Dates use Gregorian ISO format;
  UI copy and prices are localized.
- Audience: anonymous visitors may create requests. Public reads, updates,
  and deletes are explicitly denied, protecting contact information.
- API: the native visitor `createEntity` helper, not backoffice APIs.
- No extra backend, database, plugin, secret, or service token is required.
- Standalone preview has no `VITE_APP_ID`: submission is visibly disabled,
  while visitors can still explore and plan a visit.
- Import the source/bundle into a native Joorchin website. The destination
  provisions the declared model and image mappings, and supplies its app ID.
  Do not manually author asset IDs or put credentials in VITE values.
- Requests are not confirmed appointments. The owner must contact the visitor
  to confirm availability. There is no fake availability calendar, automatic
  confirmation, payment, email delivery, or staff dashboard.

## Verification

```sh
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

The original contract tests are retained; starter-specific model/image fixtures
were updated to the actual salon declarations, preserving all rejection checks.
Exports validate and build at both `/` and `/app/joorchin-compat/`.

Browser smoke coverage: desktop/mobile EN/FA rendering, complete images, treatment
tabs → preselected booking, preview submission disabled, FAQ, persistent language,
RTL, and no uncaught browser errors. Real writes must be verified after import:
submit a valid request, confirm the record in the owner workspace, verify anonymous
read/update/delete are denied, and test a rejected request without showing success.
