# Lotka Fresh Store v2 — Joorchin integration notes

This is a static React/Vite **BYF** application (`joorchin/project.json`:
`{"contractVersion": 1, "runtime": "byf"}`), built on the BYF starter from
`Boiler-plate/starters/byf/`. Its scripts and contracts
(`scripts/check-compat.mjs`, `export-bundle.mjs`, `project-contract.mjs`,
`joorchin/contracts/*.json`) are byte-identical to that starter (verified
with `cmp`); `export-source.mjs` carries three deliberate Lotka
improvements (direct Vite binary instead of `pnpm build`, plus
`.wrangler`/`wrangler.jsonc`/`.dev.vars` exclusions).

| Item | Value |
| --- | --- |
| Joorchin app ID | Injected as `VITE_APP_ID` at preview/publish build (legacy `VITE_JOORCHIN_APP_ID` alias accepted). Never hardcode. No app is mapped to this template yet. |
| API origin | Client-SDK default; override only via `VITE_JOORCHIN_SERVER_URL` (state the environment — dev `joorchin.site` / prod `joorchin.ai` — when used). |
| Plugins required | `forms` (see Plugins). Source import does not install it — the owner installs/verifies it after import. |
| Models / entities used | `category`, `product`, `site_content` (see Models). |
| Customer vs staff auth | Customers: none — guest checkout is a phone-callback form. Staff: `@joorchin/client-sdk` staff helpers (`loginStaffWithPassword`, OTP equivalents) at `/admin/login`; dashboard requires an active site-admin membership (`tokenKind === "site_admin"`), never a customer/preview token. |
| Test data needed | Seed records from `joorchin/seed.json`, created by the first eligible staff sign-in (see Import). Owner must replace sample prices, reviews, contact details and photos before publishing. |
| Managed images | 10 keys declared in `joorchin/assets.json`; ingestion happens at import. Owner uploads become `asset:` permalinks via the staff media API — verify one edit in preview after import (pending). |
| Hosted preview | Pending (no mapped app). Checklist under "Hosted checks after import". |

## Public design preview (unconfigured)

Build without an app ID to browse the bundled catalog and local photos.
A persistent «حالت پیش‌نمایش محلی» label in the sticky header marks this
mode, checkout/contact submissions are disabled with an explanation, and
admin routes redirect home. This is the only state where bundled seed data
is shown; a connected store whose reads fail shows an error, never samples.
Set the app ID when connecting to Joorchin. Connected stores always use
live data.

## Import and first sign-in

1. Import this directory as the source root of a new BYF app. The importer
   provisions the declarations in `joorchin/` and generates
   `src/joorchin-assets.generated.json`. Keep the checked-in map empty.
   Verify the Forms plugin installed and allows guest messages.
2. Open `/admin/login` in the preview and sign in with a Joorchin site
   administrator who has app-wide read, write and bulk data access. There
   is no local administrator or default password.
3. On explicit sign-in, the app checks all seed collections. When all are
   empty it adds 5 categories, 16 products and 9 site content blocks
   including site settings from `joorchin/seed.json`. A failed read stops
   initialization. The importer itself does not restore rows. Public pages
   and builds never write sample data.
4. To resume an interrupted import, open **اطلاعات نمونهٔ لوتکا** on the
   dashboard and choose **افزودن اطلاعات نمونه**. This inserts missing
   slugs and keys, including deliberately deleted samples. It preserves
   rows with matching identities. If you empty every seed collection,
   another eligible sign-in will initialize them again.
5. Check prices, availability, delivery terms, sample reviews, contact
   details and generated photos before publishing. Replace examples with
   the store's own information. (Single source after that: site settings in
   `site_content` drive the header, footer, contact page and the Store
   structured data.)

## Models and initial records

- `category` — slug, name, tagline, description, image, hue, sortOrder
  (indexed), published. Required: slug, name.
- `product` — slug, name, description, categoryId, price, unit, stock,
  origin, tags, image, gallery, featured, rating, reviewCount, sortOrder
  (indexed), published. Required: slug, name, price, categoryId.
- `site_content` — key/value blocks (site settings, hero, pages, FAQ…).
  Required: key, value.

The SDK updates and deletes by record ID. List blocks use `value.items`.
Initial records: the seed flow above (who: first sign-in with
`data:bulk` capability; where: dashboard → اطلاعات نمونهٔ لوتکا).

## Plugins

- `forms` — the only declared plugin. Guest contact messages and
  phone-callback cart drafts are submitted through the documented BYF
  surface (`client.site.plugin("forms").action("messages", …)`) and read
  back by staff through the backoffice inbox. Owner configuration needed:
  install Forms on the app and allow guest messages. **Not yet verified
  against a hosted app** (no mapped app in the build environment).
- No `ecommerce`/`auth`/`contact-info` plugins: this is a BYF app, so the
  native generated-site plugin clients do not apply. Commerce is a
  deliberate phone-callback draft flow (no payment, no stock reservation);
  contact data is single-sourced from `site_content` instead of the
  native-only `contact-info` plugin.

## Permissions

All three models declare explicit permissions: create/update/delete are
staff presets only (`site_admin`, `site_admin_team_manager`,
`shop_manager`); public read is `permissions.read.public` with explicit
`publicRead.fields` allowlists — catalog models additionally filter
`published: true`. Generic writes require a staff session even where a
model would allow public create. The dashboard additionally requires an
active site-admin membership. Hosted permission probing (anonymous write
attempts, cross-role reads) remains pending a mapped app.

## Managed images

Keys: `hero`, `counter`, `shop`, `packing`, `kitchen`, `cat-fish`,
`cat-shrimp`, `cat-salted`, `cat-poultry`, `cat-meat` — all files present
in `public/images/`, all rendered through `image()`/`photo()`. Owner
uploads from the dashboard media picker are stored as `asset:` permalinks
and served app-scoped (a missing/foreign mapping errors rather than
falling back to a local file). Verify after import: replace one category
image in the dashboard and confirm it changes in the preview.

## Dashboard

Custom staff dashboard under `/admin` (overview, categories, products,
content editor, settings, Forms inbox, seed panel), lazy-loaded and only
reachable when configured + signed in as site staff. There is no customer
account area (by design — guest phone checkout).

## Dependency note: `js-tiktoken`

The BYF starter pins `@joorchin/client-sdk@^0.3.2` and carries
`js-tiktoken` because 0.3.x imports it without declaring it (starter
FINDINGS #6). Lotka uses SDK **0.4.2**, whose bundle embeds the tokenizer
(`--alias:js-tiktoken/lite=./src/tokenizer-estimate/lite.ts` in
`dist/sdk.js`; no external import). The dependency was therefore removed
(also clearing the audit findings it and `tar@7` carried). A clean
`pnpm install --frozen-lockfile` + build was re-verified after removal
(see evidence below). Do not re-add it without a reproduced resolution
failure.

## Verification evidence

Local environment: Linux sandbox, Node 22, pnpm 10.12.1, headless Chromium
via Puppeteer (no hosted Joorchin app / `VITE_APP_ID` available).

| Check | Result and evidence |
| --- | --- |
| Boilerplate conformance (BYF contract, rules 1–9) | PASS — see `AUDIT_REPORT.md` Addendum 4. Scripts/contracts byte-identical to `starters/byf`; config seam, basename, base, lockfile all verified. |
| `pnpm install --frozen-lockfile --ignore-scripts` (clean copy) | PASS — fresh-tree install + build, no `js-tiktoken` needed |
| `pnpm lint`, `pnpm typecheck`, `pnpm test` | PASS — lint clean, `tsc` clean, 12/12 tests |
| `pnpm check:joorchin` | PASS — "runtime, source assets and protected scaffold compatibility" |
| `pnpm build` at `/` and `VITE_BASE=/app/test-app/` | PASS — built HTML/CSS use the `/app/test-app/` prefix (fonts included) |
| `pnpm export:joorchin` / `pnpm export:bundle` | PASS — source archive (135 entries) and full bundle produced; re-exported after the final source change |
| Browser: responsive sweep | PASS — 36 route×viewport combos (320–1920px): 0 horizontal overflow, 0 errors, 0 failed requests; only sub-24px target is the visually hidden skip link |
| Browser: interactive journeys | PASS — 28/28 (drawer dialog/focus/scroll-lock/geometry/animation, cart persistence, search, gallery, FAQ, 404, corrupt-cart sanitization) |
| Browser: cart steppers | PASS — 12/12 (add → stepper → stock cap → zero restores +, reload persistence, detail page) |
| Browser: boilerplate/skills checks | PASS — 19/19 (preview label, JSON-LD single-source + cleanup, reduced-motion drawer crossfade, anchor offset under sticky header, press feedback, no page errors) |
| Lighthouse (production build, mobile) | Perf 73 / A11y 100 / SEO 100 / CLS 0 (LCP bound by SDK JS under simulated throttling — known follow-up: async SDK init) |

## Not verified

Everything that needs a mapped Joorchin app — stated plainly:

- Hosted BYF import outcome (models/images provisioning, preview render).
  The upstream starter documents a platform issue (P1, 2026-11-27: customer
  dependencies not installed in dev previews) that must be re-checked on
  the target environment before claiming preview readiness.
- Staff sign-in (OTP/password), membership/capability enforcement, and
  permission boundaries against the real backend.
- Forms guest submission → authorized inbox persistence.
- Managed-image ingestion and owner image replacement in preview.
- Whether the deployed server accepts the `forms` plugin id and the
  contract-v1 declarations as-is.

## Hosted checks to run after import

Follow a product link to its detail page and reload it; confirm the
Product/Breadcrumb JSON-LD in view-source. Edit one product as staff and
see it on the storefront; try an anonymous write and confirm refusal.
Submit the contact form and a phone-callback order signed out, then find
both in the Forms inbox. Replace one category image and confirm the
preview updates. Record results here with the environment and date.
