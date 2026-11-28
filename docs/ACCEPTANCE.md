# Acceptance status (2026-11-27)

| Gate | Result | Evidence |
|---|---|---|
| Template clean install | PASS | `pnpm install --frozen-lockfile` |
| Typecheck | PASS | `tsc --noEmit` |
| Build at `/` and `VITE_BASE=/app/x/` | PASS | built html has `/app/x/assets/...` |
| `check:joorchin` on template | PASS (13 gates) | |
| `check:joorchin` on original ZIP | FAIL 7 gates | catches lockfile, singlefile, VITE_BASE, VITE_APP_ID, abs asset paths |
| Exported tarball valid | PASS | 28 entries, 24 KB |
| Template import to dev (BYF) | job `succeeded`, preview `ready` | |
| Rendered route under `/app/<id>/` | **FAIL** | `@joorchin/client-sdk` unresolved by Vite in the preview (platform P1) |
| Fixed coach app import | **FAIL** | `partial`, `@tailwindcss/vite` missing (platform P1) |
| Booking against test backend | NOT RUN | blocked by P1; needs `bookings` plugin + test schedule |
| Second-app isolation | NOT RUN | |
| Publish | NOT RUN | |
| GitHub connect import path | NOT RUN | UI present; OAuth flow not exercised |

Until P1 is fixed, the template is a correct source package but a BYF app with
any npm dependency will not render in the dev preview.

## Repository provisioning revision

This revision adds contract-v1 model/image declarations, SDK image resolution,
full-bundle export, and local contract tests. A fresh local Joorchin integration
test with the actual J-T bundle verified persisted models/records, tenant-scoped
asset delivery, repeated-import reuse and cross-app asset denial. The test uses a
disposable database and an in-process VPS receiver; it does not certify a deployed
Studio import, a real VPS preview container, or production acceptance.
