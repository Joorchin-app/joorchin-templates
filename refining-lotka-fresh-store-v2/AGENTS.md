# AGENTS.md — Lotka Fresh Store v2 (Joorchin BYF)

Target: Joorchin-hosted **"Bring your frontend" (BYF)** — Vite + React +
TypeScript, static `dist/` output. This app is based on the BYF starter in
`Boiler-plate/starters/byf/` of the templates repository; its `AGENTS.md` /
`START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and `docs/FLOW.md` are the
upstream contract. The native-scaffold rules (protected `src/api/*` files,
plugin-installed shop pages, `check:delivery`) do **not** apply to this
BYF app — mode is immutable and external apps are not converted to native.

## Hard rules

1. pnpm only (pinned `pnpm@10.12.1` in `packageManager`); keep
   `pnpm-lock.yaml` committed. No `package-lock.json`/`yarn.lock`.
2. Keep `base: process.env.VITE_BASE || "/"` in `vite.config.ts`. Joorchin
   previews serve under `/app/<id>/`. Never hardcode `/`.
3. Never write root-absolute asset paths. Use `asset("images/x.jpg")` from
   `src/lib/joorchin.ts`; the router basename comes from `BASE_URL`
   (already set in `src/main.tsx`). CSS `url(/fonts/…)` in `globals.css` is
   fine: Vite rewrites public-asset URLs with the base at build time
   (verified in `dist/` output).
4. No `vite-plugin-singlefile`, no SSR/server runtime.
5. All Joorchin config goes through `src/lib/joorchin.ts` — the only place
   that reads `VITE_APP_ID` (legacy `VITE_JOORCHIN_APP_ID` alias kept) or
   creates the `@joorchin/client-sdk` client. Never invent endpoints, token
   storage or response fields; use the SDK's real types.
6. Without `VITE_APP_ID` the storefront runs a read-only local preview over
   the bundled seed catalog, writes are disabled, and a persistent
   «پیش‌نمایش محلی» label in the sticky header says so. Demo data is allowed
   only in that unconfigured state. In connected mode a failed read/write
   shows its error — never fall back to fixtures, never fake success.
7. All `VITE_*` values are public. No secrets in source or env; do not
   commit `.env*` files (`.env.example` is ignored on import).
8. `js-tiktoken` is intentionally **not** a dependency: `@joorchin/client-sdk`
   0.4.2 bundles its tokenizer (`--alias:js-tiktoken/lite=./src/tokenizer-estimate/lite.ts`
   in `dist/sdk.js`). The BYF starter's rule #9 targets SDK 0.3.x. Re-add
   only with contrary build evidence (see `JOORCHIN_INTEGRATION.md`).

## Models, plugins, images

- Declare owner-editable data in `joorchin/models.json` with explicit
  permissions for all four actions, `publicRead.fields` allowlists and
  `published` gating; give every model/field a Persian label + description.
  Current models: `category`, `product`, `site_content`. Writes are
  staff-preset only; generic writes require a staff session.
- Plugins needed: `forms` only (`joorchin/plugins.json`) — guest contact
  messages and phone-callback cart drafts land in the Forms inbox. There is
  no payment/stock reservation (documented product decision).
- Images: bytes in `public/images/`, keys in `joorchin/assets.json`,
  rendered via `image()`/`photo()` from `src/lib/images.ts`. Never edit
  `src/joorchin-assets.generated.json` (Joorchin writes the destination map
  at import; the checked-in map stays empty).
- First staff sign-in seeds empty collections from `joorchin/seed.json`
  (see `JOORCHIN_INTEGRATION.md`); public pages and builds never write.

## Design & quality

- Follow `DESIGN.md` (tokens, type, motion) — evolve the incumbent
  kraft/pine/persimmon identity, don't redesign. Persian RTL (`dir="rtl"`,
  `lang="fa"`), logical spacing classes, 44px targets, AA contrast,
  visible `:focus-visible`, loading/empty/error states on every async
  surface, `prefers-reduced-motion` honored (drawer crossfades).
- Structured data (Store/Product/Breadcrumb/FAQ) is rendered from live
  store data via `useJsonLd` in `src/lib/meta.ts` — single source, no
  static schema in `index.html`.

## Before you finish

```bash
pnpm install --frozen-lockfile
pnpm lint && pnpm typecheck && pnpm test
pnpm check:joorchin
pnpm build
VITE_BASE=/app/test-app/ pnpm build   # asset URLs must start /app/test-app/
pnpm export:joorchin                  # source upload (joorchin-source.tar.gz)
pnpm export:bundle                    # full app bundle (joorchin-app.tar.gz)
```

CI (`.github/workflows/lotka-compat.yml` at the Projects repo root) runs
the same gates. Report hosted verification separately: import provisioning,
permissions and persistence can only be proven on a real Joorchin preview —
record them in `JOORCHIN_INTEGRATION.md`, never claim them from local runs.
