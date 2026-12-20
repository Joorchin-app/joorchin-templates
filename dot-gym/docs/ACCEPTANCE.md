# Acceptance status (2026-11-28)

The root now contains the actual native generated-site scaffold. The previous
BYF starter is isolated under `starters/byf/`; its earlier deployment results do
not certify this native revision.

| Gate | Result | Evidence |
|---|---|---|
| Native scaffold ownership | PASS | 145 protected files match the canonical scaffold, adapters and vendored site-ui hashes |
| Native tests | PASS | 12 tests, including framework substitution, forged hashes, missing code/images and export refusal |
| Typecheck and production build | PASS | `pnpm typecheck`, `pnpm build` |
| Both exporters | PASS | Builds at `/` and `/app/joorchin-compat/` before writing source/full bundles |
| Fresh native source installation | PASS | Extracted current native archive, frozen offline install and production build |
| Rendered standalone routes | PASS | Root and `/app/native-check/` render the native page; image loads; writes disabled without app identity |
| Isolated BYF starter | PASS | Frozen install, 8 tests and full export |
| Trusted local Core admission | PASS | Original coffee Next/Postgres archive rejected before provisioning; forged/missing contract regression cases rejected |
| Local native bundle provisioning | PASS | Actual bundle imported into disposable Mongo: models/records, tenant-scoped asset delivery, repeat-import reuse and cross-app denial |
| Local Joorchin repository checks | PASS | 75 checks, zero failures; existing advisory: missing `coverage:ratchet` script |
| Full Studio/Git OAuth/real VPS import | NOT RUN | Service integration uses an in-process VPS receiver |
| Production import/publish | NOT RUN | Matching Joorchin changes remain local and have not been deployed |

The authoritative revision and per-file hashes are in
`joorchin/contracts/native-scaffold.json`. Public checks and exporters provide
feedback; the local Joorchin importer validates independently using its own
trusted copy. Build and import validation cannot prove every authored user flow
or replace rendered route and persistence testing for each finished app.
