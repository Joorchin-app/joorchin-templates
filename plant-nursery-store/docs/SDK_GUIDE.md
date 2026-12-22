# SDK guide: connecting every screen to Joorchin

The SDK is already in this repository as files you import with `@/api/...`. Types sit beside each
file (`*.d.ts`); read them for exact signatures. All calls use the signed-in session (or none, for
public reads) and the app id that Joorchin injects. You never write a URL, a token or a server.

## 1. Own data: a model per thing the owner edits

Declare it in `joorchin/models.json` (shape, permissions, labels: see `docs/REPOSITORY_CONTRACT.md`
and `examples/projects/models.json`). Then read and write it with the hooks:

```jsx
import { useEntityList, useEntity, useEntityMutation } from "@/api/hooks";

const { data: rows, isLoading, error, refetch } = useEntityList("project", { sort: "sortOrder", limit: 20 });
const { data: row } = useEntity("project", id);               // disabled until id is set
const rowsBySlug = useEntityList("project", { filter: { slug }, limit: 1 }); // detail by slug
const projects = useEntityMutation("project");
projects.mutate({ action: "create", data: { title, slug } }, { onSuccess, onError });
```

Always render all four states: loading, error (with the message and a retry), empty, data. Model
names are lowercase in calls. Rows have `_id`, `created_at`, `updated_at`. Outside React use
`listEntities`, `getEntity`, `createEntity`, `updateEntity`, `deleteEntity` from `@/api/joorchin`.

Generic writes need a signed-in session, so signed-out visitors submit through a plugin (forms),
never through `createEntity` on a public model.

## 2. Capabilities: plugins, not hand-built features

Declare ids in `joorchin/plugins.json`; Joorchin installs them on import and writes ready-made pages
for several (shop, bookings, account, auth, admin, support). Link to those routes instead of rebuilding.

| Brief says | Plugin id | Client |
| --- | --- | --- |
| Contact form, lead capture, any signed-out form | `forms` | `submitContactMessage`, `submitForm`, `getFormSchema` |
| Products, cart, checkout, orders | `ecommerce` (+ `delivery`) | `listProducts`, `getProduct`, `addToCart`, `getCart`, ... |
| Appointments, classes, events | `bookings` | `listServices`, `listAvailability`, `bookSlot`, `listEvents`, `bookEvent` |
| Customer login / profile | `auth` | `requestOtp`, `verifyOtp`, `loginWithPassword`, `forgotPassword`, `resetPassword`, `hasAuthToken`, `useCustomerProfile`, `me`, `updateMe`, `logout` |
| Web push | `push` | see `src/api/plugins/push.d.ts` |
| Phone, email, social links, address, hours | `contact-info` | `useContactInfo`, `getContactChannels` |

### Canonical plugin routes (never guess paths!)

Always import and use the exported route constants instead of hard-coding route strings (for example, the customer account page is **`/shop/account`**, **not** `/account`):

```jsx
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { AUTH_LOGIN_PATH, SITE_ADMIN_LOGIN_PATH } from "@/api/plugins/auth";
```

| Constant | Value |
| --- | --- |
| `SHOP_ROUTES.shopIndex` | `/shop` |
| `SHOP_ROUTES.productList` | `/shop/products` |
| `SHOP_ROUTES.productDetail` | `/shop/product-detail/:id` |
| `SHOP_ROUTES.cart` | `/shop/cart` |
| `SHOP_ROUTES.checkout` | `/shop/checkout` |
| `SHOP_ROUTES.orderSuccess` | `/shop/order-success` |
| `SHOP_ROUTES.cardToCard` | `/shop/card-to-card/:authority` |
| `SHOP_ROUTES.account` | `/shop/account` |
| `SHOP_ROUTES.orders` | `/shop/account/orders` |
| `SHOP_ROUTES.orderDetail` | `/shop/account/orders/:id` |
| `SHOP_ROUTES.addresses` | `/shop/account/addresses` |
| `SHOP_ROUTES.profile` | `/shop/account/profile` |
| `AUTH_LOGIN_PATH` | `/auth/login` |
| `SITE_ADMIN_LOGIN_PATH` | `/admin/login` |

Known SDK pitfalls to watch for in this revision:
- `useCheckoutPaymentMethods()` takes **no arguments** in `src/api/plugins/ecommerce.js`; passing `{ enabled }` is silently ignored.
- When caching `getCart()` with React Query, **every** caller of `addToCart()` and `checkout()` must invalidate that same query key so header cart badges never go stale.
- Always resolve saved address IDs as `row._id || row.id` consistently (never `row._id` alone in one place and `row._id || row.id` in another).
- On dynamic detail pages (`[id].jsx` / `[slug].jsx`), reset local component state (`useEffect` on param change or inner component with `key={id}`) so navigating between related items never carries over stale state.
- Gate `listGateways()` on `APP_ID` so standalone previews without `VITE_APP_ID` do not fire failing requests.
- See `examples/ecommerce/README.md` and `examples/auth/README.md` for copy-safe patterns.

The full id list and one-line descriptions: `joorchin/contracts/plugin-catalog.json`. Each id has a
client at `src/api/plugins/<id>.js`. Plugin rows through hooks: `usePluginList(pluginId, entity)`,
`usePluginRecord`, `usePluginMutation`.

## 3. Sign-in

Only when the brief needs visitor accounts or staff: declare `auth`, use `@/api/plugins/auth`
(`.joorchin/AUTH.md`). Customer helpers and staff helpers are different; a customer token never
grants staff access. Never build login requests yourself. Staff dashboards use `@/api/backoffice/*`
and are a separate surface; visitor pages must not import them.

- In `Layout.jsx`, gate `useCustomerProfile()` with `{ enabled: Boolean(APP_ID) && hasAuthToken() }` (mount-gated since `hasAuthToken()` reads `localStorage`) so signed-out visitors do not trigger a failing `/users/me` request on every page load.
- If you expose `forgotPassword()`, you **must** also build the code-entry stage or page calling `resetPassword(phone, otp, newPassword)`. Never tell visitors to visit a reset page that does not exist.

## 3b. Tailwind theme tokens (do not invent classes!)

Tailwind v4 silently ignores unknown utility classes with zero build warning. Use **only** tokens defined in `src/styles/tokens.css` and `src/styles/components.css`:

- Surfaces / backgrounds: `bg-background`, `bg-card`, `bg-subtle`, `bg-brand-50`, `bg-brand-100`, `bg-brand-900`, `bg-brand-950`, `bg-primary`
- Radii: `rounded-control`, `rounded-surface`, `rounded-pill`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full`
- State text inks (WCAG AA-safe): `text-state-error-ink`, `text-state-warning-ink`, `text-state-success-ink`, `text-state-info-ink`
- **Do NOT use** invented classes such as `bg-surface-2` or `rounded-card` — they are not defined and emit zero CSS.

## 4. Images and static assets

`public/images/x.webp` + `joorchin/assets.json` `{ "x": { "file": "public/images/x.webp" } }` +
`image("x", { width: 960, format: "webp" })`. No direct `/images/...` paths, no hotlinked URLs for
declared content, no image bytes in JS.

## 5. Errors, empty states and honesty

- A failed read shows `error.message` and a retry. A failed write shows the error; success appears only
  after the SDK call resolves.
- No fixtures after failure, no `localStorage` or in-memory arrays as the database, no optimistic
  "saved" for a record the server did not accept. `localStorage` is only for UI preferences.
- Standalone `pnpm dev` has no app id, so calls fail by design; the page must still render its
  loading/empty/error state. Real data is verified on the Joorchin preview after import.

## 5b. Owner dashboard

Plugins bring their own admin. For custom models follow `examples/dashboard/`: staff sign in through the `auth` plugin's
`/admin/login`, then the same hooks read and write. Never build a login or call back-office modules outside the dashboard.

## 6. Self-check before you deliver

Search your own code. Every hit needs a reason (`localStorage` only for UI preferences such as theme):

```sh
rg -n "fetch\(|axios|XMLHttpRequest|/api/v1|VITE_APP_ID|localStorage" src --glob '!src/api/**' --glob '!src/platform/**'
```

Every model in `joorchin/models.json` and every id in `joorchin/plugins.json` must be used by at least
one page. `pnpm build` fails if declared data is never used, if an undeclared plugin is imported, or
if a hand-written client appears in `src/api/`.

## 7. Verify like the platform does

### Read-only live probes (before building or after import)

```sh
BASE=https://api.joorchin.ai/api/v1/apps/<appId>
curl -si "$BASE/site-settings/public"               # 200 {} → server + app ID valid (does NOT prove plugins exist)
curl -si "$BASE/plugins/contact-info"               # 200 bundle → installed | 403 → NOT installed
curl -si "$BASE/plugins/bookings/availability"      # 200 {slots:[]} → installed | 403 → NOT installed
curl -si "$BASE/plugins/forms/schemas/contact"      # 200 → installed | 403 → NOT installed (forms may be unavailable)
```

> **Two common probe traps:**
> - `GET /plugins/<id>/setup/public` can return **`200 {}` even when the plugin is not installed** — never use it alone to verify installation.
> - `GET /entities/<model>` returns **`401` anonymously for both missing models and deny-read models** — confirm custom models in Studio Data after import.
> - `api.joorchin.ai` serves same-origin requests only (no CORS headers for external origins). Use the Vite dev proxy (`JOORCHIN_LOCAL_API_URL`) locally.

After import, on the hosted preview: open a list and follow a link to a detail page, reload it, create
or edit one record as the owner, submit the contact form signed out, and confirm the submission in
the authorized inbox. Record results in `JOORCHIN_INTEGRATION.md`.
