# Findings from the real Arena export (`animated-business-coach-website.zip`)

Date: 2026-11-27. Evidence is from the ZIP, the Joorchin monorepo source, and a
real import into the **dev** tier (`joorchin.site`).

## Defects in the exported app (all fixed in the regression copy; all caught by `pnpm check:joorchin`)
| # | Defect | Effect | Fix |
|---|---|---|---|
| 1 | Reads `VITE_JOORCHIN_APP_ID`; Joorchin injects `VITE_APP_ID` | App stays in demo mode after import | read `VITE_APP_ID` (keep old name as alias) |
| 2 | `vite.config.ts` ignores `VITE_BASE` | Assets/scripts break under `/app/<id>/` | `base: process.env.VITE_BASE \|\| "/"` |
| 3 | Only `package-lock.json` | Platform installs with `pnpm --frozen-lockfile` | commit `pnpm-lock.yaml`, pin `packageManager` |
| 4 | Hardcoded `/images/...` in 5 places | Images 404 under the preview prefix (**found during this work**, not in the first proposal) | `import.meta.env.BASE_URL` |
| 5 | `vite-plugin-singlefile` | Unneeded for hosting | removed |
| 6 | `@joorchin/client-sdk@0.3.2` imports `js-tiktoken/lite` but does not declare it | Clean install then build fails: "Rollup failed to resolve import js-tiktoken/lite" (**reproduced**) | declare `js-tiktoken@1.0.21` (workaround); SDK should declare it |

With 1-5 fixed the app typechecks and builds at `/` and `/app/test-app/`
(`pnpm install` resolved `@joorchin/client-sdk` publicly: registry is reachable
without credentials).

## Platform findings (dev tier, NOT fixed here)
**P1. Customer dependencies are not installed in the BYF preview.**
- Import of the fixed coach app: job `partial`, preview `failed: readiness timed out`.
  Pod `CrashLoopBackOff`; vite container log:
  `Cannot find package '@tailwindcss/vite' imported from /app/vite.config.ts` (a devDependency).
- Import of the clean J-T template (deps: react, @joorchin/client-sdk, js-tiktoken):
  job `succeeded`, preview `ready`, HTTP 200 on `/app/<id>/`, but Vite returns
  500 for `src/lib/joorchin.ts`: `Failed to resolve import "@joorchin/client-sdk"`.
  The page is blank.
- `hydrate-deps` init log shows `key == baked` for both apps although their
  dependency sections and lockfiles differ from the baked generated-site image
  (`vite@7.3.8` in the pod vs `7.3.7` pinned in the template). So the init
  container concluded no install was needed. Source files served are the
  customer's, so only the dependency identity looks wrong. Not diagnosed
  further: pod exec is read-only on the dev cluster.
- Suspects: `reconcileDeps({coldHydrate:true})` result not applied to the
  preview PVC/emptyDir; identity computed over a platform package.json/lockfile;
  `be/vps/src/k8s/manifests.ts` `hydrateDepsScript` / `dependency-identity-script.ts`.
- Reproduction: dev app `6b09646d50256997ca8fc8e3` ("JT BYF import test (coach)"),
  currently holding the J-T template source.

**P2. `ready` is not proof of a rendering app.** The import job reported `ready`
while every module import failed with a 500. Readiness should require the entry
module to transform (or a rendered-route probe), as `docs/GENERATED_SITE`-style
validation already does for native apps.

**P3. Cost of failure is slow.** A broken preview takes ~2m15s to be declared
`partial`, while Studio API calls on dev were intermittently slow during the
import window.

## Confirmed capabilities
- Studio on dev exposes "Bring my own frontend" (button in My Apps) and, on the
  source page, **Connect with GitHub** plus tar.gz upload. Older docs mention
  only GitLab.
- Source upload: `.tar.gz` ok, zip not accepted.
