# Build a Joorchin site here

This repository is the real Joorchin native scaffold (React 19, Vite, Tailwind, React Router).
Edit this checkout. Do not start a Next.js, server or database project, do not use your own
template, and do not rewrite the entry files. If you cannot edit this checkout, stop and report it.

A site is **connected** when every piece of data it shows or saves goes through the delivered
SDK files in `src/api/`. There is no backend for you to write and no API URL for you to know.
Joorchin provisions the backend from the files you declare, and hosts the build.

## Order of work (do not reorder)

0. **Pick the brief type** in `docs/BRIEF_TYPES.md` and fill in `DESIGN.md` (direction, color, type) before writing pages.
1. **Read the brief and decide the data first.** For each thing the owner must edit or the site must
   store (projects, posts, menu, leads), write a model in `joorchin/models.json`.
   Commerce, bookings, sign-in, push, forms and the other catalog capabilities are **plugins**, not models:
   list the ids you need in `joorchin/plugins.json`.
2. **Build pages against the SDK**, never against fixtures. Copy the matching pattern from
   `docs/SDK_GUIDE.md` and `examples/`. Every list, detail, form and account screen uses an SDK call.
3. **Images**: put bytes in `public/images/`, declare keys in `joorchin/assets.json`, render with `image(key)`.
4. **Owner dashboard**: plugin-backed features (shop, bookings, support, forms inbox) already get an admin on install.
   For your own models, build `src/pages/Dashboard/**` from `examples/dashboard/` (staff sign-in is the plugin's `/admin/login`).
5. **Try it with data**: `node scripts/dev-mock.mjs` serves an in-memory mock of models and forms (staff code 123456; optional
   `joorchin/seed.mock.json`). Click through every list, detail, form and the dashboard. Walk `docs/QUALITY.md` (RTL, SEO, a11y).
6. **Run** `pnpm test` (includes a first-frame render of every page), `pnpm build`, `pnpm export:joorchin`, `pnpm export:bundle`.
   Fix failures; never weaken a check. The build also fails on hard-coded contact data, undefined CSS variables,
   unknown or unused models, back-office imports outside the dashboard, and unfilled `TODO(agent)` markers.
7. **Fill in `JOORCHIN_INTEGRATION.md`** (models, initial records, plugins, permissions, dashboard, what you could not verify).

## The only ways to reach the backend

| Need | Import | Use |
| --- | --- | --- |
| Read your own model | `@/api/hooks` | `useEntityList(model, {sort, limit, filter})`, `useEntity(model, id)` |
| Write your own model | `@/api/hooks` | `useEntityMutation(model).mutate({action:'create'\|'update'\|'delete', ...})` |
| Outside React | `@/api/joorchin` | `listEntities`, `getEntity`, `createEntity`, `updateEntity`, `deleteEntity` |
| Contact / signed-out forms | `@/api/plugins/forms` | `submitContactMessage(data)`, `submitForm(key, data)` |
| Plugin data | `@/api/hooks` | `usePluginList(pluginId, entity)`, `usePluginRecord`, `usePluginMutation` |
| Shop, cart, checkout | `@/api/plugins/ecommerce` | `listProducts`, `getProduct`, `addToCart`, `getCart`, ... |
| Bookings | `@/api/plugins/bookings` | `listServices`, `listAvailability`, `bookSlot`, ... |
| Customer sign-in | `@/api/plugins/auth` | `requestOtp`, `verifyOtp`, `loginWithPassword`, `me`, `logout` |
| Images | `@/lib/images` | `image(key, {width, format})` |
| Analytics events | `@/api/joorchin` | `track(name, props)` |

Every plugin client for the whole catalog is already in `src/api/plugins/` with types
(`*.d.ts`). Read the `.d.ts` for exact signatures; do not guess. Importing a plugin you did not
declare in `joorchin/plugins.json` fails validation. Never invent an id: ids are in
`joorchin/contracts/plugin-catalog.json`.

## Forbidden (each of these is rejected by `pnpm check:joorchin` and by Joorchin's importer)

- `fetch`/`axios` to `/api/...`, building backend URLs, reading `VITE_APP_ID` yourself.
- New files under `src/api/` (hand-written clients such as `src/api/admin.js`). Use the SDK files.
- `@joorchin/client-sdk` (that package is for customer-hosted apps, not this scaffold).
- Editing platform files (`src/App.jsx`, `src/main.jsx`, `src/api/*`, `src/platform/**`, `vendor/**`,
  `vite*.config.js`, `scripts/**`, `vite-plugin/**`) or `joorchin/contracts/native-scaffold.json`. Hashes are enforced.
- Declaring models/plugins and then not using them, or saving data to `localStorage` / in-memory arrays
  instead of the SDK. `localStorage` is for UI preferences only (theme, dismissed banners).
- Showing success after a failed call, or falling back to fixtures when a call fails. Show the error.
- Importing `@/api/backoffice/*` in a visitor page. Staff screens are a separate surface.

## Layout and behavior

- Pages: `src/pages/**/*.jsx` (default export). Dynamic route: `src/pages/Projects/[slug].jsx` -> `/projects/:slug`
  (use `useParams`). Shared chrome: `src/components/**`. Styles: `src/styles/site.css` and Tailwind classes.
- These page folders are written by plugin installs (`src/lib/page-routes.js`): `Account Admin Auth Bookings Cms Forms
  Media Merchants Notifications Plans Shop Support Telegram`. Link to the routes they provide; do not
  build competing copies of storefront, booking, sign-in or admin screens.
- Keep `dir="rtl"` and Persian copy for Persian sites. Links use React Router `Link`; `pnpm check:joorchin` resolves them.
- Without `VITE_APP_ID` (standalone `pnpm dev`) SDK calls cannot reach a backend and writes are disabled. That is expected
  locally: the UI must still render a loading, empty or error state. Real data is verified after import.
- All `VITE_*` values are public. No secrets, tokens or customer data in this repository.

## Reference

- `docs/SDK_GUIDE.md`: patterns for list, detail, create, forms, auth, plugins, errors.
- `docs/BRIEF_TYPES.md`: which plugins, models and pages each kind of site needs.
- `docs/QUALITY.md`: RTL, SEO and accessibility checklist.
- `examples/`: typechecked list/detail, contact form, bookings and owner-dashboard patterns.
- `docs/PLATFORM_CHANGES.md`: platform changes a site should know about.
- `docs/REPOSITORY_CONTRACT.md`: models, permissions, images, plugins, delivery limits.
- `docs/PORTING.md`: moving an existing repository onto this scaffold (skill: `.claude/skills/port-to-joorchin`).
- `docs/ARENA_PROMPT.md`: the task text to start an external builder with.
- `.joorchin/AUTH.md`: sign-in audiences and helpers.
- `starters/byf/`: a separate customer-hosted starter. Not for this project; never mix its files in.
