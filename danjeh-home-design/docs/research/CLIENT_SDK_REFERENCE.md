# `@joorchin/client-sdk` — reference notes

Collected 2026-12-07 from the published package (`npm pack @joorchin/client-sdk@0.3.5`,
`dist/sdk.js` 16,603 lines + `dist/types/**` + 86 `contracts/schemas` declarations).
Read from the **client**. Server-side policy is not observable from here.

**Scope note:** `danjeh-home-design` does **not** use this package. Generated sites use the
delivered `src/api/*` files instead (see the last section). This file is platform research,
not a dependency of the template.

---

## 1. Package facts

| Item | Value |
| --- | --- |
| Latest version | `0.3.5` (published 2026-12-06) |
| Versions | `0.0.0-stage`, `0.3.1` … `0.3.5` |
| Entry | `dist/sdk.js` (ESM bundle), types `dist/types/client-sdk/sdk.d.ts` |
| Subpath | `@joorchin/client-sdk/websocket-client` (`dist/websocket-client.js`) |
| Runtime deps | `axios ^1.20.0`, `js-tiktoken 1.0.21`, `uuid ^13`, `zod 4.6.6` |
| Registries | npmjs (public) and the Joorchin GitLab package registry |
| Replaces | the removed `@joorchin/sdk`; `@joorchin/studio-sdk` re-exports it internally |

`js-tiktoken` is now declared — the "Rollup failed to resolve import js-tiktoken/lite" defect
recorded in `docs/FINDINGS.md` (sdk 0.3.2) is fixed upstream.

## 2. `createClient(config)`

```ts
createClient({
  appId, serverUrl?, token?, refreshToken?, serviceToken?,
  requiresAuth?, appBaseUrl?, functionsVersion?,
  headers?,                       // extra headers
  tokenStorageKey?,               // MUST be per-app when one origin serves 2+ apps
  clientVersion?: { name, version, platformLevel? },
  options?: { onError?: (e: JoorchinError) => void },
})
```

Server URL resolution: explicit → `JOORCHIN_SERVER_URL` → `https://api.joorchin.ai`.
Every transport is `${serverUrl}/api/v1`. Five axios instances are built:

1. **app** (bearer, `X-App-Id`) — entities, site, backoffice, agents, appLogs, bookings
2. **functions** (bearer, `X-App-Id`, `Joorchin-Functions-Version?`, response not unwrapped)
3. **service-role** (`serviceToken`)
4. **service-role functions**
5. **platform** (bearer, **no** `X-App-Id`) — platform/apps/plugins/domains/pricing/system-settings/agent-chat

Headers on app-scoped transports: `X-App-Id: <appId>`, `Authorization: Bearer <access_token>`
(injected into all five on login), `x-joorchin-client: client-sdk@<version>[; level=N]`,
`withCredentials: true` in browsers.

### Sessions and refresh

- Token cached in `localStorage[tokenStorageKey]` (default `joorchin_access_token`); the
  access+refresh pair under `<key>:refresh:<baseURL>:<appId>`.
- Response interceptor: on `401`, `!retried`, not `/auth/refresh`, not a public auth route, and
  only when the request's bearer is the session's own → single-flight refresh, then one retry.
  A generation/revision counter aborts retries when the session changed mid-flight.
- Public auth routes are excluded from refresh (regex): `auth/{initiate,verify-otp,login/password,
  admin/*,logout,forgot-password,reset-password,magic-link,oauth/,passkeys/login/}`.
- `JoorchinError { message, status?, data?, cause? }`; `onError` hook runs before rethrow.

### Server-side use

`createClientFromRequest(request)` restores identity from headers: `Joorchin-App-Id` (required),
`Authorization`, `Joorchin-Api-Url`, `Joorchin-Functions-Version`, and
`Joorchin-Service-Authorization` (trusted server code only — never ship to a browser).
For SSR: create one client per request with `{ appId, serverUrl, token, refreshToken }`, then
persist `client.auth.getSession()` after each call so the rotated pair is reused.

## 3. Modules

### `client.entities.<entityName>` (Proxy — any model name)
`/api/v1/apps/:appId/entities/<name>`

| Method | HTTP |
| --- | --- |
| `list(sort?, limit?, skip?, fields?)` | `GET ?sort&limit&skip&fields` |
| `filter(query, sort?, limit?, skip?, fields?)` | `GET ?q=<JSON>&...` — **`q`, not `filter`** |
| `get(id)` / `create(d)` / `update(id,d)` / `delete(id)` | `GET/POST/PUT/DELETE /:id` |
| `deleteMany(query)` | `DELETE` with JSON body |
| `bulkCreate(records)` | `POST /bulk` |
| `importEntities(file)` | `POST /import` (multipart) |

Sort syntax: `field`, `-field`, `field,-field` — applied server-side before limit/skip; an
ordered custom model needs `sortOrder` with `index: true` and it must be in `publicRead.fields`.

### `client.site` (visitor)
- `plugin(id).action(path, { method, body, query, headers })` → `/apps/:appId/plugins/:id/<path>`.
  Path is validated: no leading `/`, no `?`/`#`; each segment URI-encoded; object query values
  JSON-stringified; `undefined|null|""` dropped.
- `plugin(id).records(entity).list(opts)` / `.get(id)` → `/plugins/:id/data/:entity`.
  Rows normalised with self-aliases `.items/.data/.results/.rows/.records/.list` and `.total`.
- `push.getStatus() / subscribe({topics}) / unsubscribe()`, base `…/plugins/push`:
  `GET config` (VAPID key), `POST subscriptions` (`deviceId`, `endpoint`, `keys`, `tz`,
  `platform`, `userAgent`, `topics`), `DELETE subscriptions/:id?deviceId=`.

### `client.backoffice` (staff; caller's site-member token, capabilities enforced server-side)
- `plugin(id)` = visitor API **plus** `records().create/update/remove` on `/data/:entity`.
- `media`: `POST …/assets` (upload → `{permalink, hostedName, url}`), `GET …/assets`,
  `DELETE …/assets/:permalink`, `PUT` asset policy `public|protected`; serve at `/assets/:permalink`.
- `team`: `GET …/members/me`, `GET …/members`, `GET …/roles`, `POST …/members/invite`.
- `ecommerce` (`…/plugins/ecommerce`): `orders`, `orders/:id`, `orders/:id/{fulfill,cancel,
  refund,fulfillment-status,manual-payment/approve}`, `stats`, `data/product[/:id]`,
  `data/customer`, `data/storesetting`. Money/status changes go through these actions, never
  generic record updates.

### `client.auth`
Route family switches on `authBase()`: `/apps/:appId/auth/*` when an appId **and** a session
exist, otherwise platform-level `/auth/*`. With an app session, `me()` → `GET /apps/:appId/users/me`
and `updateMe` → `PUT /users/me`; without it, `/auth/me` and `/users/me`.

| Audience | Methods → route |
| --- | --- |
| Customer (`site_user`) | `requestOtp`/`register`/`resendOtp` → `auth/initiate`; `verifyOtp({phone, otpCode, fullName?})`, `loginViaPhoneOtp` → `auth/verify-otp`; `loginWithPassword` → `auth/login/password`; `forgotPassword` → `auth/forgot-password`; `resetPassword` → `auth/reset-password`; `setPassword` → `auth/update-password` |
| Staff (`site_admin`) | `requestStaffOtp` → `auth/admin/initiate`; `loginStaffViaPhoneOtp` → `auth/admin/verify-otp`; `loginStaffWithPassword` → `auth/admin/login/password`; `forgotStaffPassword` → `auth/admin/forgot-password`; `resetStaffPassword` → `auth/admin/reset-password` |
| Both | `refreshSession` → `auth/refresh`; `logout` → `auth/logout` (also platform `/auth/logout`) |

Phone numbers are normalised (`normalizeIranianMobile`, Persian/Arabic digits → ASCII).
`redirectToLogin(next)` is a browser redirect to `${appBaseUrl}/login?from_url=…`.
`setPassword` revokes sessions server-side, so the stored token is dropped.

### `client.bookings`
`/apps/:appId/plugins/bookings/*`: `availability`, `slots`, `slots/:id`,
`slots/:id/book`, `slots/generate|recurring|bulk-delete|delete-range`, `bookings`,
`bookings/:id`, `bookings/:id/{cancel,reschedule,confirm,check-in,complete,no-show}`, `my`,
`credits`, `credits/my`, `credits/:id/consume`, `clients/:id/credits`,
`services`, `services/:id`, `services/:id/package/purchase`, `events`,
`events/:id`, `events/:id/{book,cancel,registrations,package/purchase}`, `events/my`,
`events/registrations/:id/cancel`, `calendar`, `locations[/:id]`,
`google/oauth/start|callback|status|disconnect`.
Anonymous flows carry an `x-booking-session` header.

### `client.functions` / `client.integrations`
- `functions.invoke(name, data | FormData)` → `POST /apps/:appId/functions/:name`.
- `integrations.<pkg>.<endpoint>(payload)` → `POST /apps/:appId/integration-endpoints/Core/:endpoint`
  or `…/integration-endpoints/installable/<pkg>/integration-endpoints/:endpoint`; object payloads
  only (a string throws), file payloads become multipart.

### `client.platform` (no `X-App-Id`)
`auth` (`registerOrLogin`, `verifyOtp` → `/auth/verify-otp`, `loginWithPassword`, `resetPassword`,
`resetPasswordWithOtp`, `updatePassword`, `getProfile`, `updateProfile`, `logout`), `apps`
(`POST /apps/:id/publish`, `POST /apps/:id/rollback`), `plugins` (`GET /apps/:id/plugins`,
`POST /apps/:id/plugins`, `DELETE …/:pluginId`, `GET …/:pluginId/status`, `GET …/:pluginId/schema`),
`domains` (`/domains`, `/domains/app/:id/{subdomain,custom,custom/reassign,purchase}`,
`/domains/:id/{status,check-status,verify,setup-cloudflare}`, `/domains/registrar/search`,
`/domains/orders/:id`), `pricing` (`/pricings`, `/pricings/active`, `/pricings/:id`),
`systemSettings` (`/system-settings[/:key]`).

### Agent / build surface (platform only)
`POST /agent/chat`, `POST /agent/chat/stream` (SSE, raw `fetch` with the bearer copied from
axios), `POST /agent/chat/init`, `POST /agent/chat/stop`, `POST /agent/chat/question`,
`GET /agent/run-policy`, `GET /agent/apps/:appId/resume-state`,
`GET /agent/conversations/:appId`, `GET /agent/conversation/:appId/:sessionId`,
`GET /agent/providers` + `POST /agent/providers/switch`.
Errors: `402 PIECES_REQUIRED`, `409 NOTHING_TO_RESUME`. Streams carry `id:` / `seq:` and are
buffered in Redis so `attachChatStream(sessionId, …, { lastEventId })` can replay.

### `client.appLogs`
`POST /app-logs/:appId/log-user-in-app/:page`, `GET /app-logs/:appId`, `GET /app-logs/:appId/stats`.

### Realtime — `RoomsSocket` (`@joorchin/client-sdk/websocket-client`)
`wss://<host>/ws-user-apps?app_id=<id>&client=<x-joorchin-client>&token=<bearer>`
(`http→ws`, `https→wss`). `subscribeToRoom(room, handlers)` / `updateModel(room, data)` /
`updateConfig` / `disconnect` / `isConnected`. Events: `connect`, `update_model`, `update_app`,
`update_entity`, `notification`, `notification.new`, `piece_balance.updated`, `error`,
`disconnect`. Lazy by default (`lazy: true` from `createClient`), reconnect attempts/interval.

### Helpers
`client.assets(id, { width, height, format, quality, download })` — pure URL builder, no request:
`${serverUrl}/api/v1/apps/:appId/assets/:id`.
`client.setToken`, `client.getConfig()`, `client.asServiceRole.*`, `client.cleanup()`.
`schemas` namespace: 86 contract modules (`core-entity`, `ecommerce`, `bookings`, `push`, `pwa`,
`page-routes`, `plugins`, `platform`, `vps`, `telegram-*`, `authz`, `app-bundle`,
`repository-project`, `client-version`, `compat-matrix`, …) plus `buildAssetServePath`,
`permalinkFromHostedName`, `permalinkFromAssetUrl`.

## 4. Verified quirks

- Entities filter param is **`q`**, while generated-site `listEntities` sends **`filter`**.
- `filter()`'s positional signature is `(query, sort, limit, skip, fields)` — easy to misread as
  `(query, {sort})`.
- The auth module sends platform routes (`/auth/*`) whenever no session exists yet, so the first
  OTP request of a session is platform-scoped, not app-scoped.
- `client.site` exposes no writes at all; only `client.backoffice` has plugin `create/update/remove`.
- `CodingAgent.chat` reads `axiosClient.defaults.headers["x-joorchin-client"]` (defaults object),
  not `defaults.headers.common` — a version header set per request would not be picked up there.
- `/apps/:appId/entities/User/me` appears in a comment as the *removed* path: `me` is not a valid
  ObjectId, hence `/users/me`.

## 5. How this compares with what this template ships

`danjeh-home-design` does not depend on `@joorchin/client-sdk` (its only `@joorchin/*` dependency
is `@joorchin/site-ui: file:vendor/site-ui`). It uses the platform-delivered modules:

| Delivered module | Transport it uses | Same server route as the SDK? |
| --- | --- | --- |
| `src/api/joorchin.js` | `fetch`, **relative** URL, no `X-App-Id` | `/api/v1/apps/:appId/entities/:e` — yes, but `filter=` instead of `q=` |
| `src/api/hooks.js` | TanStack Query over `joorchin.js` | same |
| `src/api/auth.js` | `fetch`, storage keys `joorchin_user_token:<appId>` / `joorchin_preview_token:<appId>`, bearer from preview `postMessage`/`?preview_token=` | — |
| `src/api/plugins/*.js` | per-plugin modules written at install | plugin routes; e.g. `postPublicPluginAction` posts **without** auth headers |
| `src/lib/images.js` | `/api/v1/apps/:appId/assets/:permalink` | same serve route as `client.assets()` |

Differences worth remembering: base URL (relative same-origin vs `api.joorchin.ai`), auth
storage keys and preview-token support, `filter` vs `q`, and per-plugin modules vs the generic
`site.plugin(id)` API.
