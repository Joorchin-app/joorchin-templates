# Upstream Platform Backlog (`Boiler-plate-update`)

> [!IMPORTANT]
> **Status: Import-ready on official baseline `fc9394d982e27b8c85be70519ef2f0ad2708d804fefeff7b93fbd0ed86adb0ab`.**
> All 11 protected files below have been **restored to their exact official LF bytes** so this
> starter passes `validateRepositoryCompatibility()` and **GitHub → Joorchin Studio import today**
> with zero Joorchin monorepo changes.
>
> This document remains as a bug-report backlog for the Joorchin platform monorepo maintainers.

## Protected files to fix upstream (currently at official baseline in this folder)

| File | Fix |
| --- | --- |
| `src/api/auth.js` | Add base64url JWT decoder `decodeJwtPayload()` (fixes `atob()` throw on `-`/`_` JWTs that silently dropped valid sessions and deleted `previewToken`); add `resolveAppId()`, safe storage helpers, `getSiteSessionHeaders()`, single-flight `refreshAccessToken()`; export `tokenMatchesApp` and token helpers. |
| `src/api/joorchin.js` | Resolve `APP_ID` dynamically via `getAppId()` / `requireAppId()` instead of freezing `import.meta.env.VITE_APP_ID`; encode app/plugin/entity IDs; add single-flight 401 refresh retry inside `joorchinFetch`; support optional `{ headers }` in `postPublicPluginAction`; skip dead requests when `APP_ID` is unset in `getPublicSettings` / `getPublicSiteSettings` (and scope caches by `appId`). |
| `src/api/plugins/auth.js` | Delegate `getUserAuthHeaders()` to `getAuthHeaders()` (fixes missing `tokenMatchesApp()` and `runtimeToken` checks); reuse `resolveAppId()` / `requireAppId()` / `refreshAccessToken()` / safe storage helpers; add `x-app-id` header to `logout()`; avoid putting raw bearer JWTs in React Query keys. |
| `src/api/backoffice/client.js` | Delegate `backofficeAuthHeaders()` to `getAuthHeaders()`; resolve `appId` dynamically with `requireAppId()`; URL-encode plugin ID, action segments, and entity name. |
| `src/api/plugins/bookings.js` | Wrap `bookingSession()` in `try/catch` with in-memory and non-HTTPS UUID fallback; null-guard `res?.slots` and `res?.items`. |
| `src/api/plugins/ecommerce.js` | Wrap `cartSession()` in `try/catch` with in-memory fallback; resolve `appId` dynamically via `ecommerceBase()`; URL-encode `addressId`, `id`, and `orderId`. |
| `src/api/plugins/push.js` | Resolve `appId` dynamically via `pushBase()` / `requireAppId()`. |
| `src/api/telegram-session.js` | Reuse `decodeJwtPayload()` and `resolveAppId()` from `./auth.js`. |
| `src/lib/images.js` | Inline `resolveAppId()`; keep strict throw in production builds, allow local file fallback **only** when `import.meta.env?.DEV && import.meta.env?.VITE_DEV_LOCAL_IMAGES === '1'` (with console warning). |
| `vite.config.js` | Do not bake `"test-id"` into `vite build` when env is unset; respect `VITE_BASE` in PWA `start_url`, `scope`, and `workbox.navigateFallback`. |
| `vite.standalone.config.js` | Add `changeOrigin: true` and `secure: true` to `/api/v1` proxy; also proxy `/assets` and `/ws-user-apps` (`ws: true`); expose `JOORCHIN_DEV_LOCAL_IMAGES` as `import.meta.env.VITE_DEV_LOCAL_IMAGES` in dev. |

## Unprotected files modified (already safe in `joorchin-templates`)

- **Plugin clients** (not listed in `native-scaffold.json.files`, synced by platform generator — upstream these too):
  - `src/api/plugins/forms.js` (use `postPublicPluginAction` with `getSiteSessionHeaders()`; encode `formKey`)
  - `src/api/plugins/contact-info.js` (dynamic `requireAppId()`, app-scoped cache)
  - `src/api/plugins/live-updates.js` (`decodeJwtPayload()`, dynamic `resolveAppId()`)
  - `src/api/plugins/media.js` (tenant-scoped `/api/v1/apps/:appId/assets/:permalink` when app ID is active)
  - `src/api/plugins/realtime.js`, `functions.js`, `payments.js`, `notifications.js`, `academy.js`, `ai-video.js`, `merchants.js`, `reviews.js`, `support-desk.js`, `passkeys.js` (dynamic `resolveAppId()`, `decodeJwtPayload()`, `encodeURIComponent` on IDs, no raw bearer tokens in query keys)
- **Booking UI section**: `src/sections/booking/BookingFlow.jsx` (surface `listSlots` errors, fail honestly when `createBooking` is missing, require/normalize phone, clean `bookSlot` body).
- **Local dev & mock**: `scripts/dev-mock.mjs`, `scripts/mock-backend.mjs`, `scripts/mock-backend.test.mjs`, `examples/dashboard/ProjectsDashboard.jsx`.
- **Validators, schema & scripts**: `scripts/site-lint.mjs`, `scripts/site-lint.test.mjs`, `joorchin/contracts/compatibility.mjs`, `joorchin/contracts/models.schema.json` (sync upstream too!), `scripts/export-source.mjs`, `scripts/preflight.mjs`.
- **Docs & examples**: `.gitattributes`, `README.md`, `START_HERE.md`, `docs/ARENA_PROMPT.md`, `docs/PLATFORM_CHANGES.md`, `docs/PORTING.md`, `docs/REPOSITORY_CONTRACT.md`, `docs/SDK_GUIDE.md`, `examples/bookings.md`, `examples/contact-info/ContactLinks.jsx`.

## Still requires backend / platform work outside this repo

1. **CORS policy** on `api.joorchin.ai` (decide whether external previews are supported or remain same-origin/proxy only).
2. **`/plugins/<id>/setup/public` probe behavior**: return `403` when a plugin is not installed instead of `200 {}`.
3. **Platform schema alignment**: reject `permissions.create.public: true` in the server validator that exports `models.schema.json`.
4. **Plugin-client integrity hashes**: extend `native-scaffold.json` or a hash map like `BACKOFFICE_PAIRS` to pin `src/api/plugins/*.js` contents (not just filenames).
5. **Catalog availability metadata**: indicate which plugins in `plugin-catalog.json` are enabled/available on the target server (e.g., `forms`).
