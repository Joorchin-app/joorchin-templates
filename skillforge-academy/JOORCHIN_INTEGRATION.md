# skillforge-academy — Joorchin integration

Native website app. Use injected `VITE_APP_ID`; do not reuse a source/staging identity or store credentials in Vite values. `VITE_BASE` controls the deployment base. `JOORCHIN_LOCAL_API_URL` optionally proxies `/api/v1` through the standalone adapter; browser code never contacts localhost directly.

## Provisioning
Import creates declared models and ingests declared images, not seed rows, plugins or credentials. Empty `src/joorchin-assets.generated.json` is intentional and must be replaced by the importer. Once identity exists, missing/foreign asset mappings are errors (not local-image fallbacks).

## Models
- `inquiry`: `name`, `email`, `phone`, `message`, `details`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `enrollment`: `student_name`, `course_slug`, `progress`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `course_review`: `student_name`, `course_slug`, `rating`, `comment`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `newsletter_subscriber`: `email`, `locale`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `subscriber`: `email`, `source`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.

## Plugins and feature gaps
- Course/path browsing is preserved. Enrollment, paid access, lesson playback/progress and certificates have no delivered course-plugin equivalent here and are not enabled. Local enrollment persistence and automatic seeded enrollments were removed. Build a real access/payment integration before enabling enrollment; course marketing data remains in `src/site/data`.

## Acceptance
Follow `PARITY.md`. Builds and exports do not establish persistence, permissions, plugin setup, transactionality, email delivery or rendered hosted acceptance. No destination app was used in this migration.
