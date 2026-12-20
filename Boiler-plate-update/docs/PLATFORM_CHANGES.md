# Platform changes generated sites should know about

This repository builds sites **outside** Joorchin that are then deployed **on**
Joorchin. The hosted platform keeps moving, so a site built from a stale copy of
this scaffold can pass every local check and still behave differently once
imported. Read this file before starting a site, and again before delivering one.

Each entry says what changed on the platform, what a generated site should do
about it, and which files here are affected. Newest first.

## How to stay current

Run [preflight](../START_HERE.md) before generation and handoff. Compare the full scaffold revision. Package versions and source commits alone cannot establish compatibility.

The repository workflow checks the committed baseline on pull requests, pushes to main and a weekly schedule. Set the GitHub Actions repository variable `JOORCHIN_NATIVE_REVISION` from the target platform's trusted manifest to detect release drift. A manual run can supply a specific revision. Without a target, CI reports the baseline result and warns that deployment compatibility is unknown.

## Plugin-installed staff clients

Joorchin installs some staff SDK files only after import. A clean checkout can pass
validation even when a publish would fail. Test the native validator with both
`src/api/backoffice/media.js` and `media.d.ts` from the target platform installed.

For SDK updates, compare the platform's `BACKOFFICE_PLUGIN_SOURCES` and
`BACKOFFICE_PLUGIN_DECLARATIONS` in `be/core/src/modules/plugins/shared/backoffice-sdk.generated.ts`.
Each `BACKOFFICE_PAIRS` value in `joorchin/contracts/compatibility.mjs` is SHA-256
of the official JavaScript, a single NUL byte, and its declaration, in UTF-8 with
CRLF normalized to LF. Refresh the affected entries from reviewed platform files
and test the installed pairs before copying the validator to native templates.
Keep visitor pages on the visitor SDK. Do not edit the native scaffold manifest.

## Maintainer refresh

1. Confirm the destination release. Use its clean LF checkout and a fresh output directory outside this repository. From the platform monorepo run:

   ```sh
   bun scripts/export-native-starter.ts --check /tmp/native-release
   bun scripts/export-repository-contract.ts /tmp/native-release/joorchin/contracts
   ```

2. Compare the export with the starter. Synchronize protected bytes, vendor files, runtime identity, SDKs, package requirements, workspace overrides, project declaration and public schemas. Verify plugin IDs and metadata against the release catalog. Preserve the external builder's checks, scripts, docs, examples and delivered plugin clients. Review changes in the platform validator and retain the extra local wiring checks.
3. Use the exported native manifest unchanged for its release fields, protected files and scripts. Keep the starter-only `scaffoldFiles` inventory current for authored-source checks. Never compute replacement hashes from an application. Copy the official revision and release commit into the repository's `scripts/native-release.json`. The manifest's `sourceCommit` can precede the release commit.
4. Update the lockfile with pnpm if dependencies changed. Verify a frozen install, run preflight against the independent export, then run all checks in START_HERE.md. Review the diff for unexpected application changes. Existing template copies require a separate migration.
5. Record release changes below and update the target variable when the environment changes.

## 2026-12-20 — `Boiler-plate-update` connectivity fixes (pending upstream re-export)

See [UPSTREAM_SYNC.md](../UPSTREAM_SYNC.md) for the exact split between protected files (to merge upstream and re-export with `native-scaffold.json`) and starter files:

- Fixed base64url JWT decoding (`decodeJwtPayload()`), `APP_ID` dynamic resolution (`resolveAppId()` / `requireAppId()`), consistent `getAuthHeaders()` across `plugins/auth.js` and `backoffice/client.js`, single-flight 401 refresh retry in `joorchinFetch`, and `x-app-id` on `logout()`.
- Fixed `bookings.js` (`localStorage` + `crypto.randomUUID` fallback, null-guarded `.slots`/`.items`), `ecommerce.js` (`localStorage` fallback, dynamic base, encoded IDs), `forms.js` (`postPublicPluginAction` + `getSiteSessionHeaders()`), `contact-info.js` (dynamic base + app-scoped cache), `live-updates.js`, `media.js`, and unencoded path params across plugin clients.
- Fixed `vite.standalone.config.js` proxy (`changeOrigin: true`, `secure: true`, `/assets`, `/ws-user-apps`), `vite.config.js` (`VITE_BASE` in PWA manifest/SW, no `"test-id"` baked on `build`), and `src/lib/images.js` (dev-only `VITE_DEV_LOCAL_IMAGES=1` fallback).
- Fixed `BookingFlow.jsx`, `dev-mock.mjs`, `mock-backend.mjs` (real base64url JWTs, customer auth/refresh, `contact-info`/`bookings` GET stubs, required-field validation, Windows support), and `examples/dashboard/ProjectsDashboard.jsx` (`error.status` check).
- Tightened `site-lint.mjs`, `compatibility.mjs`, and `models.schema.json` (reject `permissions.create/update/delete.public: true`, enforce per-plugin usage, catch silent write `catch {}`, landlines, placement fallbacks, hardcoded `api.joorchin.ai`).
- Added `.gitattributes` (LF enforcement) and `examples/contact-info/ContactLinks.jsx`.

## 2026-12-15 — Native baseline 1.0.119

The reviewed reference is platform commit `6958642ce`, revision `fc9394d9…`. It includes the license interval changes, updated push client and service worker, and a refreshed runtime identity. The starter now validates plugin IDs and requires declarations for direct plugin use. The deployed release must be confirmed separately.

## 2026-12: Local tooling and stricter site checks

- `node scripts/dev-mock.mjs`: in-memory mock of the model and forms APIs behind `pnpm dev` (staff code 123456). Not a substitute for a Joorchin preview.
- `pnpm test` renders every authored page's first frame (`scripts/check-routes.mjs`) and typechecks `examples/`.
- `pnpm build` also fails on hard-coded contact data, undefined CSS variables, unknown or unused models, back-office imports outside the dashboard, unindexed `sortOrder`, and unfilled `TODO(agent)` markers in `JOORCHIN_INTEGRATION.md` and `DESIGN.md` (`scripts/site-lint.mjs`, local only; Joorchin's importer does not run it).
- New guides: `docs/BRIEF_TYPES.md`, `docs/QUALITY.md`, `examples/dashboard/`, `DESIGN.md`.

## 2026-12: SDK wiring enforced; every plugin client ships here

External builders were producing sites that were not connected to the SDK: hand-written
`src/api/*` clients, raw `/api/v1` calls, `@joorchin/client-sdk` mixed into native sites,
data kept in `localStorage`, and plugin imports that could not resolve before import.

- **Every catalog plugin client** (`src/api/plugins/*.js` + `.d.ts`) is now shipped and typechecked
  here. Declare only what the brief needs in `joorchin/plugins.json`; importing an undeclared plugin fails.
- **Local validator** checks for unexpected files under `src/api/`, `/api/v1` literals and
  `VITE_APP_ID` reads in authored code, `@joorchin/client-sdk` in native sites, and declared
  models/plugins that no authored page imports through `@/api/*`.
- **Docs:** `AGENTS.md` is the single contract; `docs/SDK_GUIDE.md` has the patterns; `examples/` is typechecked by `pnpm test`.

## 2026-12: Contact info plugin (`contact-info`)

Joorchin issue 879. Before this, every page repeated its own social links,
phone, email and address, so a footer, a contact page and an about page could
disagree and the owner had to edit code to fix them.

- **New plugin id:** `contact-info`. Declare it in `joorchin/plugins.json` when the
  site shows any contact or social datum.
- **Model shape (joorchin issue 880):** each channel is one flat record: `kind`,
  `value`, optional `label`, `lat`/`lng`/`postalCode` (address), `url` (custom),
  and a boolean per place (`inHeader`, `inFooter`, `inContact`, `inAbout`,
  `floating`; footer and contact default on). The bundle still returns
  `placements` and `data` per channel.
- **Auto-installed:** every site created on Joorchin now gets `contact-info`, and
  channels found in the brief text (social profile URLs, emails, Iranian phone
  numbers) are seeded on install. Imported sites still declare it in
  `joorchin/plugins.json`.
- **Component:** copy [examples/contact-info/ContactLinks.jsx](../examples/contact-info/ContactLinks.jsx) to
  `src/components/ContactLinks.jsx` (`<ContactLinks placement="footer" showLabels />`) so each place renders only
  the channels assigned to `byPlacement[placement]` (never fall back to all `channels`).
- **One source:** a single model holds every channel (Instagram, Telegram,
  WhatsApp, SMS, phone, email, address, postal code, map, hours, website, custom).
  All pages read it through `@/api/plugins/contact-info`
  (`useContactInfo`, `getContactInfo`, `getContactChannels`, `getContactChannel`).
- **Do not hard-code** contact data or fabricate placeholders. Owners enter the
  values in Joorchin after import; the plugin starts empty.
- **Caching:** the server keeps the bundle for a week and purges it on every
  owner edit; the browser revalidates by ETag after 60 seconds. Sites must not
  layer their own cache on top.
- **Safe links:** `href` is built server-side from an allowlist of schemes. Use
  it as given; do not rebuild links from `value`.
- **Docs:** see "Contact and social links" in `docs/REPOSITORY_CONTRACT.md`.
- **Standalone dev:** the `contact-info` client **is already bundled** at `src/api/plugins/contact-info.js`.
  Do not stub or replace it; use `node scripts/dev-mock.mjs` (returns an empty bundle) or a live proxy via
  `JOORCHIN_LOCAL_API_URL` + `VITE_APP_ID` + `JOORCHIN_DEV_LOCAL_IMAGES=1`.
- **Availability:** this ships with the Joorchin platform change for issue 879.
  Until that is deployed to your target, the id is unknown to import and is
  rejected, so confirm the target first.
