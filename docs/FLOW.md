# Flow: building in an external AI builder and importing into Joorchin

## Decision
Use **Bring your frontend** (`appMode: 'byf'`). It preserves the customer's
React/TS source and hosts it with Joorchin's preview/publish runtime. Do not
convert external apps into native generated-site projects just to host them.
See `REPOSITORY_CONTRACT.md` for declared schema/image provisioning and importer requirements.

## Steps
1. Create your repo from this template ("Use this template") or fork it.
2. Connect that repo to the AI builder BEFORE generation (Arena documents GitHub
   connect + branch/PR delivery; other builders: give them the repo archive).
3. Give the prompt in `ARENA_PROMPT.md`.
4. Gate: CI (`.github/workflows/compat.yml`) installs frozen, typechecks, builds
   at `/` and `/app/test-app/`, runs `check:joorchin`, and exports the tarball.
5. In Studio create a BYF app ("Bring my own frontend"; plan limit `byfApps`).
   Mode is immutable: an existing `website` app cannot be converted.
6. Source settings: **Connect with GitHub** (verified present on dev) or upload
   `joorchin-source.tar.gz` (`pnpm export:joorchin`).
7. Wait for the import job to finish. `partial` = source applied, preview not
   working: NOT accepted. Even `succeeded`/`ready` must be followed by opening
   the preview and confirming the app renders (see FINDINGS #6).
8. Import creates declared models and managed images on supported servers.
   Install required plugins / create test data separately. Publish is separate.
9. Later edits: change the branch, merge, then refresh/re-upload in Joorchin.
   Repo pushes do not auto-deploy.

## Import paths (do not mix up)
| Path | Use for |
|---|---|
| Full Joorchin app bundle | Existing Joorchin exports or `pnpm export:bundle`; schemas and images are provisioned on supported servers. |
| **Source upload / Git (BYF)** | External builders. Replaces workspace source; platform only heals `.npmrc` and `Dockerfile.prod`. |
| Native generated-site | Managed runtime (`be/vps/generated-site`); platform owns entry files, pages are `src/pages/**/*.jsx`. Not what an external `App.tsx` app is. A native overlay import does not exist yet. |

## Source upload limits (from `git-source.service.ts` / BYF doc)
`.tar.gz` only (zip unsupported), 64 MiB, <= 20,000 files / 256 MiB unpacked.
Rejected: `.env` files, symlinks, executable source, unsupported binaries.
Dropped: `node_modules`, `dist`, `.git`, `coverage`, `.env.example` variants.

## Config seam
- App ID: `VITE_APP_ID` (Joorchin-injected). `VITE_JOORCHIN_APP_ID` is a legacy alias.
- Base: `VITE_BASE` (`/` on local, `/app/<id>/` on preview). Use `BASE_URL` for assets/router.
- All `VITE_*` are browser-visible. No secrets.
- Missing config disables writes; no fabricated success; no fixtures after API errors.
