# Porting an existing repository onto this scaffold

Run [the release preflight](../START_HERE.md) before porting and again before handoff. Record the target and any missing hosted evidence in JOORCHIN_INTEGRATION.md.

For any agent given a source repository (Next.js, Nuxt, CRA, Vite, Astro, Remix, plain HTML, anything with a server or database) and told to deliver it as a Joorchin site. You are not importing the repository. You are rebuilding its UI, content, routes and data model on this scaffold, then discarding its runtime.

Work in this checkout. Treat the source repository as read-only reference material, in a separate directory. Never copy its `package.json`, config files, lockfile, server code or framework entries into this project.

## Rules that decide everything

1. The root is the native scaffold. Platform files stay byte-for-byte unchanged (hashes in `joorchin/contracts/native-scaffold.json`, which you never edit). If a source feature needs a protected file changed, it does not port. Record it as a gap.
2. Joorchin's server rejects, before any import: `next`, `nuxt`, `pg`, `drizzle-orm`, `prisma`, `@prisma/client`, `express`, `fastify`, `vite-plugin-singlefile`; `next.config.*`, `nuxt.config.*`; `src/app/**`, `src/pages/api/**`; `package-lock.json`, `yarn.lock`. A source dependency on any of these is never carried over.
3. There is no backend you write. Persistence is Joorchin's: app models (`joorchin/models.json`) or plugins (ecommerce, bookings, auth, push, delivery). No SQL, no ORM, no route handlers, no server actions, no cron.
4. No fabricated success. A form that fails to save shows the error. Missing `VITE_APP_ID` disables writes with a setup message. Never fall back to fixtures or `localStorage` after an API error.
5. Visitor pages import only `@/api/joorchin`, `@/api/plugins/*`, `@/api/hooks`. Never `@/api/backoffice/*` (that is the staff surface).
6. Tell the user what did not port. A green build with silently dropped features is a failed port.

## Procedure

### 1. Inventory the source (before writing code)

Produce `PORT_INVENTORY.md` in the repo root listing, with file paths:

- **Routes**: every page and its URL, including dynamic segments.
- **Data**: every table/collection, its fields, relations, who may read and write it.
- **Server logic**: every API route, server action, webhook, cron, background job, middleware, auth flow, email/SMS/payment call.
- **Assets**: images, fonts, icons, with licenses where visible.
- **Content**: copy, languages, direction (RTL/LTR), SEO metadata.
- **Env vars and third-party services**.

Read the raw files, not the README. The README describes intent; the code is what exists.

### 2. Classify every item

| Source item | Target |
| --- | --- |
| Page / route | `src/pages/**/*.jsx` |
| Dynamic route `/product/[id]` | `src/pages/Product/[id].jsx` (path params) |
| Shared layout | `src/components/**/Layout.jsx` (discovered by the platform router) |
| Table of owner-editable content (projects, posts, FAQs) | model in `joorchin/models.json` |
| Products, cart, orders, checkout, tracking, payments | `ecommerce` plugin. Do not model commerce as generic records |
| Appointments, availability | `bookings` plugin |
| Login, signup, sessions | Install Auth when the app needs sign-in and use platform auth (`@/api/auth`, `.joorchin/AUTH.md`) |
| Delivery / pickup | `delivery` plugin |
| Push notifications | `push` plugin |
| Signed-out contact / signup form | Forms public submission API with an authorized inbox. Use the actual provider integration if the brief also requires mailing-list delivery |
| Static catalog or marketing content | keep as data in `src/` (components or a content module) |
| Local images | `public/images/` + `joorchin/assets.json` + `image(key)` |
| Custom server logic with no plugin equivalent | **gap**: stop, report, do not invent an endpoint |

If a plugin is required, declare it in `joorchin/plugins.json` and record any owner setup in `JOORCHIN_INTEGRATION.md`. Import installs declared catalog plugins, while initial records, plugin settings and credentials must be configured separately in Joorchin after import.

### 3. Map the data model

- One entry per table in `joorchin/models.json`: `{name, schemaDefinition}`. Names start with a letter, use letters/digits/underscores, lowercase in SDK calls, max 25 models.
- Every model and field gets a `label` and `description` (Persian for Persian sites).
- Declare `permissions` for read/create/update/delete explicitly. For anonymous reads, use `permissions.read.public` and an explicit `publicRead.fields` allowlist. Generic model writes require a session. Keep contact details and orders private.
- Relations reference another model declared in the same file.
- Drop ORM artefacts: auto-increment ids, `createdAt`/`updatedAt` (the platform provides them), join tables that a relation replaces, password/session/token columns.
- Seed rows are not imported. If a catalog needs to stay editable, record which role loads its initial rows and where. Keep sample content in source only for sections that are intentionally static.
- For authorized writes use `createEntity('model', {...})`, `useEntityMutation('model')`, or the owning plugin API. For guest writes use the plugin’s explicit public submission API. Replace reads with `useEntityList` / `useEntity` / `usePluginList`.

### 4. Rebuild the UI

- Convert each page to a plain React component in `src/pages/`. Next `Link` becomes the router's link; `next/image` becomes `<img src={image("key")}>`; `next/font` becomes self-hosted fonts already in the scaffold or files under `public/fonts`; server components become client components that fetch through hooks.
- Remove `getServerSideProps`, `getStaticProps`, route handlers and `"use server"`. Data is fetched client-side through the SDK. If the page needs data at build time that cannot come from a model, bake it into source.
- Styling: Tailwind is already configured. Port styles into site/theme styles and compose the existing primitives (`@joorchin/site-ui`). Do not add a second styling system or a CDN font.
- Contact and social data in the source (footer social icons, contact-page phone/email, about-page address, postal code, hours) moves to the `contact-info` plugin: declare it in `joorchin/plugins.json`, read it with `@/api/plugins/contact-info`, and list the values for the owner to enter in `JOORCHIN_INTEGRATION.md`. Never copy them into JSX. See `docs/PLATFORM_CHANGES.md`.
- Keep `dir="rtl"` and Persian copy for Persian sites. Check inputs inherit alignment.
- Never write root-absolute asset paths. Use `image(key)` for declared images and respect `VITE_BASE`.
- Do not touch `src/App.jsx`, `src/main.jsx`, `vite*.config.js`, `src/api/**`, `src/platform/**`, `vendor/**`, `scripts/**`.

### 5. Images

Copy the source's images to `public/images/`, declare each key in `joorchin/assets.json` (`{"hero": {"file": "public/images/hero.webp"}}`), and reference only through `image("hero", {width, format})`, including CSS backgrounds and `srcSet`. Supported: PNG, JPEG, WebP, GIF, AVIF; at most 500 files, 50 MiB each. Remove the sample entry from the scaffold if unused. Never author `src/joorchin-assets.generated.json`.

### 6. Verify

Run all of these and report the real output:

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm test
pnpm build
VITE_BASE=/app/test-app/ pnpm build   # asset URLs must start with /app/test-app/
pnpm export:joorchin
pnpm export:bundle
```

A passing build proves structure only. It does not prove persistence, plugin setup or that the pages look right. Run the hosted checks in `JOORCHIN_INTEGRATION.md` and check mobile, desktop and RTL as applicable. Report any destination setup or acceptance check that remains.

### 7. Deliver

Return: the exported `joorchin-source.tar.gz` and bundle, the filled-in `PORT_INVENTORY.md`, and a **Parity report** with three lists:

- **Ported**: source feature, target file.
- **Changed**: source behavior, what it does now, why.
- **Not ported (gaps)**: feature, reason (no plugin equivalent, needs a server, needs a protected-file change, needs credentials), and what the Joorchin side would have to build.

Do not weaken, delete or bypass `scripts/check-compat.mjs`, the contracts directory or the exporters to make a port pass. Joorchin validates with its own trusted copies; tampering only hides the failure until import.

## After import: why a green port can still show a blank preview

A passing `pnpm build` proves structure only. Case study: the Lotka storefront (imported from GitHub, built by Arena) built and exported cleanly, yet the hosted preview rendered only the route error boundary: `Image hero has not been imported for this Joorchin app`.

**Cause.** `image(key)` throws when `src/joorchin-assets.generated.json` does not map the key for the current `VITE_APP_ID`. In the repository that file is `{"appId":null,"assets":{}}` by design; the Joorchin server overwrites it with the destination app ID and key-to-permalink map only when it runs repository provisioning (`joorchin/project.json` present, `joorchin/assets.json` declared). If the Joorchin environment that did the import predates provisioning, or the import ran without it, the images are never ingested, the map stays empty, and every page that calls `image()` at render time fails. The error is by design: no fallback to local `public/images` is allowed once `VITE_APP_ID` is set.

**Diagnose in this order.**

1. Open the preview URL directly (`/app/<appId>/`) and read `#root`. An error boundary with an `Image <key> has not been imported` message is this failure.
2. Fetch `/app/<appId>/src/joorchin-assets.generated.json`. `appId: null` or empty `assets` means provisioning did not run or failed. Confirm the import job result and that the Joorchin deployment includes repository provisioning.
3. Re-run the import (Git refresh or upload) once the environment supports provisioning, then reload the preview. Do not hand-edit the generated file; the server overwrites it.

**What the porting agent must also do and report (not only build):**

- Declare every image the UI renders in `joorchin/assets.json`; call `image()` only for declared keys. Prefer calling it where a missing mapping degrades one section, not a whole page; never wrap it in a `catch` that substitutes `/images/...` paths.
- State in `JOORCHIN_INTEGRATION.md` the plugins that need owner setup (for a shop: `ecommerce` products, payment method, delivery, tax/legal fields). Import installs declared plugins, but does not seed rows, plugin settings or credentials, so a shop preview has an empty catalog until the owner adds products. Record seed products as a manual step with the exact fields.
- Keep `PORT_INVENTORY.md` and `PARITY.md` about the repository being delivered. The Lotka repository's copies still described a different source app ("tazeh": English/Arabic copy, UAE phone format, DM Sans) while the brief was a Persian RTL chicken/meat/fish shop. Re-derive both from the actual brief and code; a stale inventory hides missing Persian copy, phone/address formats and currency.
- Verify what a build cannot: load the hosted preview after import, confirm no error boundary at `/` and at each route, confirm `src/joorchin-assets.generated.json` has the app ID and every declared key, and screenshot at mobile and desktop widths. Report any "needs action" items the Studio shows for the app.

## Common mistakes

| Mistake | Result |
| --- | --- |
| Keeping the framework and wrapping it | Rejected at import (forbidden dependency/files) |
| Porting the ORM schema to a local JSON file or IndexedDB | Data never reaches Joorchin; pages look fine and persist nothing |
| Recreating orders/cart as generic models | Duplicates the ecommerce plugin; money rows are read-only in generic CRUD |
| `import "/images/x.jpg"` or `<img src="/images/x.jpg">` | Fails managed-image validation and breaks under `/app/<id>/` |
| Editing `src/App.jsx` to add routes | Protected file; add a file in `src/pages/` instead |
| `catch { setDone(true) }` | Fabricated success; a lost lead |
| Declaring a model with `read: { public: true }` for inquiries | Leaks customer contact details |
| Reporting "ported" without the gap list | The owner finds missing features after launch |

## Worked example: a Next.js + Postgres storefront

Source: Next 16 app with `src/app/page.tsx`, `src/app/api/{products,orders,orders/track,contact,newsletter}`, a Drizzle schema, local images.

| Source | Target |
| --- | --- |
| `page.tsx` + `components/*` | `src/pages/Home.jsx` plus components, as client components |
| `api/products` + products table | `ecommerce` plugin products; catalog content that is only marketing copy stays in source |
| `api/orders`, `orders/track` | `ecommerce` plugin checkout and order tracking APIs. Pay-on-delivery becomes a plugin payment setting, recorded in `JOORCHIN_INTEGRATION.md` |
| `api/contact` | Forms `submitContactMessage`, then confirm the message in the authorized inbox |
| `api/newsletter` | Configured Forms public submission for capturing interest. Set up and verify the provider separately if subscribers must receive mail |
| `api/health`, `drizzle.config.json`, `src/db/**`, `next.config.ts` | Dropped |
| `public/fonts`, `public/images` | Fonts under `public/fonts`; images declared in `joorchin/assets.json` |

Gaps to report: any server-side validation or pricing logic beyond what the ecommerce plugin enforces, and the plugin setup the owner must complete.
