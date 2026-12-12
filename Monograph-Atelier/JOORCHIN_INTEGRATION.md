# App integration notes — Monograph Atelier

Native **website** app. Pages live in `src/pages/*.jsx` and use the delivered
visitor SDKs (`@/api/joorchin`, `@/api/plugins/auth`). No separate backend,
database, route handler or server action exists in this repository.

| Item | Value |
| --- | --- |
| Studio app ID | `6b13b071bd228a81e55375cd` |
| Studio | <https://studio.joorchin.ai/6b13b071bd228a81e55375cd/> |
| Joorchin API origin | `https://api.joorchin.ai` (local dev only; see below) |
| Runtime | native (`joorchin/project.json` → `runtime: "native"`) |
| Scaffold revision | matches `Boiler-plate` (`joorchin/contracts/native-scaffold.json`) |

## How the app reaches `https://api.joorchin.ai`

Application code never contains an API host. Every request is built from the
injected app identity and a same-origin path:

```
/api/v1/apps/<VITE_APP_ID>/entities/<model>
```

| Environment | Who serves `/api/v1` | Identity |
| --- | --- | --- |
| Hosted preview / published site | the Joorchin platform, same origin | `VITE_APP_ID` injected by the platform |
| Local `pnpm dev:local` | `vite.dev.config.js` proxy → `VITE_JOORCHIN_SERVER_URL` | `VITE_APP_ID` from `.env.local` |
| Local `pnpm dev` (adapter only) | no proxy; `/api/v1` needs a co-located Core | `VITE_APP_ID` from shell |
| Local + Core on this machine | adapter proxy → `JOORCHIN_LOCAL_API_URL` | same |

`vite.config.js` and `vite.standalone.config.js` are hash-pinned scaffold files
and stay unchanged. The two dev-only concerns (preview-host allowlist, API
proxy) live in the site-owned `vite.dev.config.js` + `scripts/dev.mjs`, used by
`pnpm dev:local`; they play no part in builds, exports or hosted previews.

Copy `.env.example` to `.env.local` (git-ignored) for local runs:

```dotenv
VITE_APP_ID=6b13b071bd228a81e55375cd
VITE_JOORCHIN_SERVER_URL=https://api.joorchin.ai
```

Both values are **public** — they ship inside the browser bundle. Never put a
token, password or service secret there. Requests are authorized by the
Studio preview token or a site session, exactly as in a hosted preview.

`scripts/seed-studio.mjs` (sample records → Studio entities) uses the same
origin, overridable with `--server=` or `VITE_JOORCHIN_SERVER_URL`, and reads
`.env.local` first.

## Models (`joorchin/models.json`)

Import provisions these; records are not imported. The public site reads them,
the owner writes them from the Studio admin page (`/admin`).

| Model | Read | Write | Purpose |
| --- | --- | --- | --- |
| `inquiry` | denied | public `create` | Commission / print / booking requests from the public form. Contact details stay private. |
| `artwork` | public | owner | Portfolio plates: frame, title, category, EXIF, note, managed image. |
| `print_edition` | public | owner | Limited-edition prints with price and edition size. |
| `service` | public | owner | Commission ledger rows (scope, turnaround, price, booking type). |
| `series` | public | owner | Editorial series index entries. |
| `hero_frame` | public | owner | Hero contact-sheet frames and telemetry. |
| `darkroom_plate` | public | owner | RAW ⇄ grade comparison plates. |
| `exhibition` | public | owner | Selected exhibitions and awards. |
| `collaboration` | public | owner | Selected collaborators. |

Visitors can never create, update or delete editorial rows; a signed-out
visitor only sees the read-only catalogue.

## Screens and data source

- `/` — full atelier page (hero contact sheet, portfolio wall, series index,
  darkroom, prints, services, artist statement, booking form).
- `/portfolio-wall`, `/series-index`, `/darkroom`, `/prints-wall`,
  `/services-ledger`, `/booking-section` — dedicated routes.
- `/admin`, `/admin/login` — owner device panel: CRUD over every model above,
  plus a live API status strip (origin, app ID, session, endpoint shape).

`src/data/artworks.js` is the static catalogue used for a standalone preview and
as the empty-state fallback before the owner adds records. It is not a database:
once `VITE_APP_ID` is set and rows exist, the server rows are what render.

## Studio admin sign-in

`/admin` requires a Joorchin **site-staff** session (`loginAdminWithPassword` /
`requestAdminOtp` from `@/api/plugins/auth`). A Studio preview token works
inside the Studio iframe. If the Auth plugin is not installed for this app,
sign-in reports the server error instead of pretending to succeed.

## Images

The static bundled plate images were removed in favor of Studio-hosted `imageUrl`
assets; `joorchin/assets.json` retains `sample` (`public/images/sample.png`).
`artUtils.js` resolves `imageUrl` first (prefixing relative `/assets/...` paths
with the dev API origin during `pnpm dev:local`) and falls back to `FALLBACK_IMAGE`
when a declared `imageKey` has not been mapped in `src/joorchin-assets.generated.json`.

## Verification performed in this checkout

| Check | Result |
| --- | --- |
| `pnpm check:joorchin` | PASS — runtime, assets, protected scaffold, internal links |
| `pnpm test` | 23/23 PASS (scaffold contract, model permissions, image keys, API origin, dev proxy round-trip) |
| `pnpm typecheck` | PASS |
| `pnpm build` | PASS |
| `VITE_BASE=/app/test-app/ pnpm build` | PASS — asset URLs carry the preview prefix |
| Root audit `node scripts/check-templates.mjs` | PASS — 68/68 templates, protected hashes match `Boiler-plate` |
| `node scripts/seed-studio.mjs --dry-run` | PASS — 8 collections, payloads conform to `models.json` |
| `pnpm export:joorchin` / `pnpm export:bundle` | PASS — source 405 entries; bundle `appMode: website`, 9 entities, no data/env/secrets |
| Running `pnpm dev:local` | PASS — all 9 routes and the touched modules return 200; `/api/v1` proxies to `api.joorchin.ai` (upstream TLS blocked only by this sandbox's egress) |
| Rendered browser smoke | NOT RUN — no Chromium runtime in this sandbox; run `pnpm smoke:browser` against a dev server where one exists |

Not run here: hosted import, live persistence, owner sign-in, image ingestion.
Those require the destination app and are listed as pending acceptance below.

## Pending destination acceptance

1. Import/re-import this repository into Studio app `6b13b071bd228a81e55375cd`
   and confirm `src/joorchin-assets.generated.json` maps all 18 image keys.
2. Sign in at `/admin/login` as the owner; create one artwork and reload the
   public wall to confirm it renders from the server.
3. Submit one booking inquiry signed-out and confirm the row in Studio Data
   with read access denied to visitors.
4. Optional: run `node scripts/seed-studio.mjs` with an owner token to load the
   sample catalogue into empty models.
