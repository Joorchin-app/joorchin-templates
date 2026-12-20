# App integration notes

Default: native website app; author pages in src/pages/*.jsx and use delivered SDKs.
Record required plugins, model names/fields, visitor/staff audiences and test flows.
Models/images are provisioned at import. Plugins, records and credentials are not.

## What this site declares

- Runtime: `native` (website app). Preflight baseline: repository `scripts/native-release.json`
  (`fc9394d982e27b8c85be70519ef2f0ad2708d804fefeff7b93fbd0ed86adb0ab`); a trusted target
  manifest from the destination release should be passed to `node scripts/preflight.mjs
  --manifest /trusted/release/native-scaffold.json` before import.
- Model: `appointmentrequest` (unchanged from the delivered template). Fields: `name`,
  `phone`, `treatment`, `artist`, `preferredDate`, `preferredTime`, `note`, `language`
  (all required except `note`). `create: { public: true }` for anonymous visitors; read /
  update / delete are denied, so contact details never leave the owner workspace.
  Dates are Gregorian ISO (`YYYY-MM-DD`); UI copy and prices are Persian-localized.
- Plugin: `contact-info` (declared in `joorchin/plugins.json`). Read through the delivered
  `useContactInfo()` hook only: the footer and the booking aside render the owner's channels
  (phone, email, social, address, hours) when configured, an honest loading skeleton while
  fetching, and a content-based fallback (studio address + hours) when the owner has not
  configured any channel yet. No contact data exists in source.
- Images: 10 declared keys in `joorchin/assets.json`, bytes in `public/images/`, resolved
  exclusively through the delivered `image(key)` helper from `@/lib/images`.

## Pages and audiences

| Route | Page | Audience |
| --- | --- | --- |
| `/` | `Home.jsx` — hero, promises, featured services, story, ritual, artists, gallery, reviews, FAQ, visit CTA | anonymous |
| `/services` | `Services.jsx` — tabbed full treatment menu with prices → booking links | anonymous |
| `/gallery` | `Gallery.jsx` — 9-image grid + keyboard lightbox | anonymous |
| `/team` | `Team.jsx` — artist cards, values, per-artist booking links | anonymous |
| `/about` | `About.jsx` — story, ritual, image strip | anonymous |
| `/booking` | `Booking.jsx` — appointment-request form + visit info (contact-info) | anonymous (write) |

Staff: no staff screens are built. Owner verifies records in the Joorchin workspace; plugin
admins (contact-info channels) are installed with the plugin.

## Test flows

1. Visitor opens any route, scrolls: sections reveal once; `prefers-reduced-motion` shows them
   statically.
2. `/services` → category tabs switch with animated panel; «رزرو» on a row opens
   `/booking?treatment=<name>` preselected.
3. `/team` → «رزرو با …» opens `/booking?artist=<name>` preselected.
4. `/gallery` → click opens lightbox; ArrowLeft/ArrowRight step, Esc closes.
5. `/booking` → submit valid data: `createEntity('appointmentrequest', …)` resolves → success
   panel; a rejected request shows the failure message and never a fake success. Standalone
   (no `VITE_APP_ID` injected) shows the visible "not yet connected" notice and a disabled
   submit.
6. Footer/booking contact block: configured channels render as links; unconfigured shows the
   address/hours fallback; loading shows the skeleton.

## Backend connection — server `https://api.joorchin.ai`, app `6b276d436583732aaca7ae70`

Connection model (native scaffold, nothing else required):

- The delivered `src/api/joorchin.js` builds every request as
  `/api/v1/apps/${APP_ID}/…` with `APP_ID = import.meta.env.VITE_APP_ID`. The platform
  injects that value on hosted builds; locally it comes from the environment (below).
- `@joorchin/client-sdk@^0.4.3` is a separate public API client for *custom* frontends.
  Its own README states generated sites use the delivered `@/api/*` files, and the native
  compatibility check fails sites that add it as a dependency — so it is intentionally
  not installed. The wiring above is the supported connection path.
- Connected local run (dev server proxies `/api/v1` to the server):

  ```sh
  VITE_APP_ID=6b276d436583732aaca7ae70 \
  JOORCHIN_LOCAL_API_URL=https://api.joorchin.ai \
  pnpm dev --host 0.0.0.0 --port 5173
  ```

- Hosted builds need no env: the platform injects the app id and serves `/api/v1`
  same-origin. Until the export is imported, `image()` throws by design (the asset map
  is empty) — that resolves automatically when provisioning writes the map.

Verification performed 2026-12-19 (read-only):

| Check | Result |
| --- | --- |
| Server reachable, API answers | ✓ `https://api.joorchin.ai/api/v1/…` responds |
| App id exists on the server | ✓ `GET …/site-settings/public` → `200 {}` for this id; a bogus 24-hex id → error |
| Plugin route for this app | ✓ `GET …/plugins/contact-info/setup/public` → `200 {}` (route and app valid; anonymous probes cannot distinguish installed-vs-empty config) |
| Model `appointmentrequest` | non-2xx anonymously — consistent with the declared deny-read (401/403) but indistinguishable from 404 (bundle not yet imported) without status codes; the owner confirms the model in the studio after import |
| Local dev injection | ✓ the served module carries `"VITE_APP_ID": "6b276d436583732aaca7ae70"` |
| Local proxy wiring | ✓ vite routes `/api/v1/…` to `https://api.joorchin.ai`; the development sandbox's egress allowlist blocks TLS to it (environment limitation, not a configuration problem) |

Owner-side probe from any machine with internet access (read-only):

```sh
BASE=https://api.joorchin.ai/api/v1/apps/6b276d436583732aaca7ae70
curl -si "$BASE/site-settings/public" | head -1                 # 200 → server + app id valid
curl -si "$BASE/plugins/contact-info/setup/public" | head -1    # 200 → plugin route valid
curl -si "$BASE/entities/appointmentrequest?limit=1" | head -1  # 401/403 → model provisioned, anonymous read denied (expected)
                                                                # 404    → bundle not imported yet
```

After import, the booking form is the end-to-end write test (Test flows §5); no further
probe is needed.

## Verification status

Local (recorded 2026-12-19):
- `node scripts/preflight.mjs` → PASS against repository baseline (deployment unconfirmed).
- `pnpm check:joorchin` → PASS (scaffold hashes, declarations, assets, internal links, site wiring).
- `pnpm test` → 27/27 pass, including first-frame SSR render of all six pages.
- `pnpm build` → PASS (check:joorchin + typecheck + vite build).
- `pnpm lint` → clean for all authored pages/components (pre-existing scaffold advisories in
  `src/sections/**` and `src/seo/**` untouched).
- `pnpm export:joorchin`, `pnpm export:bundle` → see handoff artifacts.

Pending hosted verification (after import into a real Joorchin website app):
- Real write: submit a valid request, confirm the record in the owner workspace, verify
  anonymous read/update/delete are denied, and confirm a rejected request never shows success.
- contact-info: configure channels in the plugin admin and confirm they appear in the footer
  and booking aside; confirm the fallback disappears.
- Preview routes under `/app/<appId>/`, sitemap/SEO tags, and PWA install on the destination.

Requests are not confirmed appointments. There is no fake availability calendar, automatic
confirmation, payment, email delivery, or staff dashboard.
