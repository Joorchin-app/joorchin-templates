# لوتکا — Joorchin integration

This storefront is a **customer-hosted** Next.js application. All backend access
goes through the official **`@joorchin/client-sdk`** (`0.4.x`), created lazily in
`src/lib/joorchin.ts`. No hand-written HTTP client, no invented endpoints.

## Configuration

| Variable | Where | Purpose |
| --- | --- | --- |
| `JOORCHIN_APP_ID` | server | app identity; when absent the app runs against its own store and the dashboard says so |
| `JOORCHIN_SERVER_URL` | server | optional API origin (defaults to the SDK production origin) |
| `NEXT_PUBLIC_JOORCHIN_APP_ID` | public | fallback for the browser bundle |
| `NEXT_PUBLIC_SITE_URL` | server | `appBaseUrl` passed to the SDK client |
| `ADMIN_PHONE` / `ADMIN_INITIAL_PASSWORD` | server | bootstrap credentials for the local staff account |
| `DATABASE_URL` | server | PostgreSQL for Drizzle |

Nothing secret is exposed to the client: the SDK client is only constructed
inside server code (route handlers, server components).

## Models

Content is stored through the Joorchin entity API when an app identity exists,
and mirrored into PostgreSQL so the storefront still renders when the backend is
unreachable or not yet provisioned.

| Joorchin model | Table | Fields |
| --- | --- | --- |
| `category` | `categories` | `id` (slug), `name`, `tagline`, `description`, `image`, `hue`, `sortOrder`, `visible` |
| `product` | `products` | `id` (slug), `name`, `description`, `categoryId`, `price`, `unit`, `stock`, `origin`, `tags[]`, `image`, `gallery[]`, `featured`, `visible`, `rating`, `reviewCount`, `sortOrder` |
| `site_content` | `content_blocks` | `key`, `value` (jsonb) — blocks: `site`, `hero`, `home`, `promo`, `about`, `services`, `faq`, `gallery`, `testimonials` |
| `inquiry` | `inquiries` | `name`, `phone`, `email`, `message` — public create permission |

`site` is the website **configuration** block (name, tagline, city, phone,
address, hours, announcement, free-shipping threshold, currency, tax id,
Instagram). Everything else is editable **website content**.

## SDK methods used

| Concern | Call |
| --- | --- |
| read own model | `client.entities.<model>.list(sort, limit)` / `.get(id)` |
| write own model | `client.entities.<model>.create(data)` / `.update(id, data)` / `.delete(id)` |
| staff sign-in | `client.auth.loginStaffWithPassword(phone, password)` |
| session | `client.auth.me()` / `client.auth.logout()` |
| public form | `client.entities.inquiry.create(...)` |

Staff sign-in is **Joorchin's** API, not a local one: the login handler tries
`loginStaffWithPassword` first and stores the returned access token with the
session so later dashboard writes carry Joorchin authority. Only when no app
identity is provisioned does it fall back to the local staff account, and it
reports which mode it used (`via: "joorchin" | "local"`).

## Frontend ↔ dashboard synchronisation

* Every public page is `force-dynamic` and reads through `src/lib/content.ts`.
* Every dashboard mutation goes through `/api/admin/*`, which calls the same
  repository functions, so a change is visible on the public site on the next
  request — no caches in between.
* Images uploaded in the dashboard are stored under `/public/uploads` and
  referenced by URL; the Joorchin media API (`backoffice.media.uploadAsset`) is
  the intended replacement once a staff session carries a Joorchin token.
* Unpublished (`visible: false`) products and categories are filtered out of the
  public queries but remain in the dashboard.
* Missing blocks, empty catalogues and failed reads render explicit empty/error
  states; `src/app/error.tsx` and `src/app/admin/(dashboard)/error.tsx` keep a
  failed request from becoming a blank page.

## Verified

* Login / session / logout / expired-session rejection (`401` on protected API).
* Unauthenticated visitors are redirected from `/admin` to `/admin/login`.
* Product, category and content create → update → unpublish → delete, each
  confirmed against the public pages.
* Contact form persistence, image upload, settings round-trip.

## Known limitations

* Checkout/payment is intentionally **not** implemented: the `ecommerce` plugin's
  order flow needs a provisioned backend. The cart produces a persisted order
  draft (an `inquiry`) plus a phone-order action, and the UI says so plainly.
* Uploaded assets live on this host. When a Joorchin media library is available,
  switch `src/app/api/upload/route.ts` to `backoffice.media.uploadAsset`.
* `JOORCHIN_APP_ID` is not set in this environment, so live SDK round-trips could
  not be exercised here; the code paths are typed against the shipped
  `.d.ts` of `@joorchin/client-sdk@0.4.2` and degrade to the local store with a
  visible status banner in the dashboard.
