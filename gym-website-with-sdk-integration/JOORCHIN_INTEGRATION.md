# gym-website-with-sdk-integration — Joorchin integration

Native website app. Use injected `VITE_APP_ID`; do not reuse a source/staging identity or store credentials in Vite values. `VITE_BASE` controls the deployment base. `JOORCHIN_LOCAL_API_URL` optionally proxies `/api/v1` through the standalone adapter; browser code never contacts localhost directly.

## Provisioning
Import creates declared models and ingests declared images, not seed rows, plugins or credentials. Empty `src/joorchin-assets.generated.json` is intentional and must be replaced by the importer. Once identity exists, missing/foreign asset mappings are errors (not local-image fallbacks).

## Models
- `inquiry`: `name`, `email`, `phone`, `message`, `details`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `subscriber`: `email`, `source`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.

## Plugins and feature gaps
- Source fictitious gym/content SDK functions and silent local lead queue are removed. Membership prices and training plans remain marketing copy, not paid entitlements. No gym billing plugin or server-side queue/automation is supplied.

## Acceptance
Follow `PARITY.md`. Builds and exports do not establish persistence, permissions, plugin setup, transactionality, email delivery or rendered hosted acceptance. No destination app was used in this migration.
