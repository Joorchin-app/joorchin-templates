# سالن زیبایی ماه — Persian RTL app

A responsive, fully Persian (RTL) beauty-salon app built on the native J-T scaffold.
The platform entries, SDKs, router, native Vite configuration, vendored UI, fonts,
package manifest, and lockfile remain unchanged.

## Run

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0 --port 5173
```

For a reverse-proxied preview, pass its hostname through Vite's environment
variable `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`, without modifying the
protected Vite config. Use `VITE_SITE_URL` at production build time to enable
the starter's absolute sitemap generation.

## Backend connection

Server `https://api.joorchin.ai`, app id `6b276d436583732aaca7ae70` (public by design —
`VITE` values are public; credentials are never put there). The delivered `@/api/*`
files read the id from `VITE_APP_ID`; no npm dependency is added (`@joorchin/client-sdk`
is for custom frontends, and the native compatibility check rejects it on generated sites).

Connected local run — dev server proxies `/api/v1` to the server:

```sh
VITE_APP_ID=6b276d436583732aaca7ae70 \
JOORCHIN_LOCAL_API_URL=https://api.joorchin.ai \
pnpm dev --host 0.0.0.0 --port 5173
```

Hosted builds need no env (the platform injects the app id). While the export has not
been imported yet, `image()` throws by design because the asset map is empty; importing
the export provisions the model, plugin, and image mappings. Read-only connection
checks and their interpretation: `JOORCHIN_INTEGRATION.md` → "Backend connection".

## Site

Six routed pages, all Persian with `dir="rtl"` and `lang="fa"`:

- `src/pages/Home.jsx` (`/`) — hero, promises, featured services, story, ritual,
  artists, gallery, reviews, FAQ, visit CTA.
- `src/pages/Services.jsx` (`/services`) — tabbed treatment menu (11 treatments,
  3 categories) with durations and base prices; every row deep-links into the
  booking form with the treatment preselected.
- `src/pages/Gallery.jsx` (`/gallery`) — nine-image grid with a keyboard-navigable
  lightbox.
- `src/pages/Team.jsx` (`/team`) — three artist cards with per-artist booking links.
- `src/pages/About.jsx` (`/about`) — story, ritual steps, image strip.
- `src/pages/Booking.jsx` (`/booking`) — appointment-request form + visit info;
  accepts `?treatment=` and `?artist=` preselection.

Shared chrome: `src/components/Layout.jsx` (announcement, header, animated mobile
nav, footer with contact-info channels, scroll-to-top, page-stage fade). Content
lives in `src/content/salon.js`; styling and motion tokens in `src/styles/salon.css`.

Design system: warm cream (`#faf8f3`) + wine (`#723b43`), Estedad headings, Sahel
body, Aref Ruqaa wordmark, arch-shaped photography. Motion uses CSS tokens with
IntersectionObserver reveals, staggered hero entrance, tab/accordion/lightbox
transitions — all disabled under `prefers-reduced-motion`.

All ten salon photographs are original AI-generated illustrative assets, stored in
`public/images`, declared in `joorchin/assets.json`, and resolved exclusively via
the delivered `image()` helper.

## Before publishing

Māh is a demonstration brand. Replace the illustrative artist names, testimonials,
rating, establishment date, approximate Tehran address, hours, services, and prices
with verified business information. Artist initials are deliberately used instead of
photos purporting to show real staff. Replace the testimonial content before making
claims about real customer experiences.

## Real appointment-request integration

- Model: `appointmentrequest`, declared in `joorchin/models.json` (unchanged).
- Fields: name, phone, treatment, artist, preferredDate, preferredTime, note,
  language. All except note are required. Dates use Gregorian ISO format; UI copy
  and prices are Persian-localized (display digits via `fa-IR`).
- Audience: anonymous visitors may create requests. Public reads, updates, and
  deletes are explicitly denied, protecting contact information.
- API: the native visitor `createEntity` helper, not backoffice APIs.
- Plugin: `contact-info` — footer and booking aside render the owner's configured
  channels through `useContactInfo()`; unconfigured sites show an address/hours
  fallback. No contact data is hard-coded in source.
- No extra backend, database, secret, or service token is required.
- Standalone preview has no injected app id: submission is visibly disabled with an
  explanatory notice, while visitors can still explore and plan a visit.
- Import the source/bundle into a native Joorchin website. The destination
  provisions the declared model, plugin and image mappings, and supplies its app ID.
  Do not manually author asset IDs or put credentials in VITE values.
- Requests are not confirmed appointments. The owner must contact the visitor to
  confirm availability. There is no fake availability calendar, automatic
  confirmation, payment, email delivery, or staff dashboard.

## Verification

```sh
pnpm check:joorchin
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

Local run 2026-12-19: preflight PASS (repository baseline), check:joorchin PASS,
27/27 tests pass (including first-frame render of all six pages), build PASS.
Hosted checks pending after import: real request write + owner visibility,
anonymous read/update/delete denial, contact-info channel configuration, preview
routes under `/app/<appId>/`, and RTL/SEO rendering on the destination.
