# Joorchin integration — Lotka Fresh Food Store

This document records how the site talks to Joorchin, what is verified, and what
could not be verified in this environment.

## Package and surface used

- **Package:** `@joorchin/client-sdk` **0.4.2** (latest on the public registry at
  the time of writing; `axios ^1.20`, `zod 4.6.6`).
- **Entry:** `createClient({ appId, serverUrl, token, tokenStorageKey, clientVersion })`.
- Only the public, documented surface is used — no invented methods:

| Concern | SDK call |
| --- | --- |
| Read own models | `client.entities.<model>.list(sort, limit, skip)` / `.filter(query, sort, limit, skip)` |
| Create / update / delete | `client.entities.<model>.create(data)` / `.update(id, data)` / `.delete(id)` |
| Staff sign-in | `client.auth.loginStaffWithPassword(phone, password)` |
| Staff OTP sign-in | `client.auth.requestStaffOtp(phone)` → `client.auth.loginStaffViaPhoneOtp(phone, code)` |
| Media upload | `client.backoffice.media.uploadAsset(file, alt)` → `{ permalink, hostedName, url }` |
| Asset URL | `client.assets(assetId, query)` (no request) |
| Server rendering | one client per request, hydrated with the staff `token` from the signed session cookie |

Customer helpers (`requestOtp`, `loginWithPassword`) are deliberately **not** used:
this dashboard is a staff surface, and a customer token must never grant staff
capabilities.

## Configuration

| Variable | Where | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_JOORCHIN_APP_ID` | public | Joorchin app id. **When absent the site runs on the local content store.** |
| `JOORCHIN_SERVER_URL` | server | API origin; defaults to `https://api.joorchin.ai` |
| `ADMIN_PHONE` / `ADMIN_PASSWORD` | server | seeded local administrator (local mode only) |
| `SESSION_SECRET` | server | HMAC key for the signed session cookie |

Everything is routed through one seam, `src/lib/store.ts`. Pages, API routes and
the dashboard never branch on the mode themselves.

## Models

Declared in [`joorchin/models.json`](joorchin/models.json) with the field names
the UI already uses, so both drivers return one identical shape:

`product`, `category`, `content`, `setting`, `order`, `inquiry`.

- Public reads (`product`, `category`, `content`, `setting`) are `public.read`.
- `order` and `inquiry` are `create: public`, read/update/delete staff-only —
  the visitor can place an order or send a message, only staff can see them.

## Content → dashboard → website sync

Every manageable value on the public site comes from `src/lib/store.ts`:

- Products, categories → home, catalog, product detail, related products.
- `content` blocks (`hero`, `about`, `delivery`, `kitchen`, `gallery`,
  `testimonials`, `faq`) → hero copy, banners, gallery captions, testimonial and
  FAQ lists.
- `setting.general` → header/footer contact details, hours, delivery thresholds.
  `setting.ui` → announcement bar and ticker text.

Writes go through `/api/admin/*`, which is guarded by `requireAdmin()`. Because
the pages are `force-dynamic`, an edit made in the dashboard is visible on the
next page view with no rebuild.

## Images

- Seed photography ships in `public/images/` (hero, five category plates, shop,
  courier, kitchen) and is referenced by relative path.
- Admin uploads go to `POST /api/admin/upload`:
  - **Joorchin mode** → `client.backoffice.media.uploadAsset`, stored as the
    hosted permalink/asset id; the site renders it through the Joorchin asset
    route (resize/format query supported).
  - **Local mode** → bytes in PostgreSQL, served from `/api/media/:id` with
    immutable cache headers.
- Product/category/content forms accept either an uploaded asset or a pasted
  URL, and always show a live preview.

## Authentication and session

- Login: `POST /api/auth/login` → staff password, or OTP when in Joorchin mode.
- The session is an **HMAC-signed, httpOnly, SameSite=Lax cookie** (8 h) holding
  `sub`, `name`, `role`, `exp` and — in Joorchin mode — the staff `access_token`.
  Admin API routes rebuild a scoped SDK client from that token per request.
- `GET /api/auth/session` reports `authenticated` + `mode`; expired or invalid
  signatures are rejected, `logout` clears the cookie.
- Route protection is two-layer: the `/admin` layout refuses to render the
  dashboard without a verified session, and every `/api/admin/*` handler calls
  `requireAdmin()` (401 otherwise). Verified: an unauthenticated call to
  `/api/admin/overview` returns **401**.

## States

Loading (skeletons), error (message + retry) and empty states are implemented for
the catalog, product detail, contact, FAQ and every dashboard view. A failed read
never falls back to fixtures.

## Verified in this environment

- Public pages render with real data: `/`, `/products`, `/products/[slug]`,
  `/contact`, `/faq`, branded 404.
- `GET /api/products`, `/api/categories`, `/api/settings`, `/api/content`.
- Admin CRUD round-trip: create → visible in the public catalog → update →
  public detail reflects it → delete → public detail returns 404.
- Contact form → inquiry appears in the dashboard inbox; order placement respects
  `settings.general.minOrder`.
- Unauthenticated `/api/admin/*` → 401; unauthenticated `/admin` → sign-in card.
- All nine images and the self-hosted Estedad/Sahel fonts return 200.

## Limitations / not verified

1. **No Joorchin app id was available in this sandbox**, and
   `https://api.joorchin.ai` is not reachable from it, so the live Joorchin
   round-trip (staff OTP, `media.uploadAsset`, entity writes) could not be
   exercised. The SDK calls above are taken verbatim from the published 0.4.2
   declarations and README; they are the only calls used.
2. In local mode the staff account lives in PostgreSQL (`admin_users`, scrypt
   hash). Set `ADMIN_PHONE` / `ADMIN_PASSWORD` before first run to avoid the
   seeded default shown on the sign-in card.
3. Checkout is order-placement only — no payment gateway, shipment tracking or
   stock reservation is implemented, matching the upstream template's stated
   boundary for simulated checkout.
