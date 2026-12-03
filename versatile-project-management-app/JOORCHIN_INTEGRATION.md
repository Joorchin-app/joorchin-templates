# versatile-project-management-app — Joorchin integration

Native website app. Use injected `VITE_APP_ID`; do not reuse a source/staging identity or store credentials in Vite values. `VITE_BASE` controls the deployment base. `JOORCHIN_LOCAL_API_URL` optionally proxies `/api/v1` through the standalone adapter; browser code never contacts localhost directly.

## Provisioning
Import creates declared models and ingests declared images, not seed rows, plugins or credentials. Empty `src/joorchin-assets.generated.json` is intentional and must be replaced by the importer. Once identity exists, missing/foreign asset mappings are errors (not local-image fallbacks).

## Models
- `inquiry`: `name`, `message`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `workspace`: `name`, `industry`, `terms`, `ownerId`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `member`: `name`, `email`, `title`, `color`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `project`: `name`, `description`, `color`, `icon`, `status`, `template`, `startDate`, `dueDate`, `ownerId`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `status`: `projectId`, `name`, `color`, `category`, `position`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `label`: `projectId`, `name`, `color`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `task`: `projectId`, `statusId`, `title`, `description`, `priority`, `assigneeId`, `startDate`, `dueDate`, `position`, `completedAt`, `labelIds`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `subtask`: `taskId`, `title`, `done`, `position`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `comment`: `taskId`, `authorId`, `body`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `activity`: `projectId`, `taskId`, `actorId`, `message`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.

## Plugins and feature gaps
- Private app-owner workspace only. Team cards are assignment metadata, not authentication or shared-account authority. Shared membership/invitations and identity switching require a designed role policy/auth UX. Sign in via the platform.
- Atomic project/task cascades, member/label cleanup, full reset, automatic activity logging and sample task/team seeding are not implemented. UI actions reject unsupported operations, rather than simulating them. Onboarding creates an empty workspace. Concurrent multi-record operations (column ordering/moves and project workflow creation) are not transactional; partial failures are not rolled back.
- No migration of existing PostgreSQL rows. Provision models through import, then verify all CRUD/relations/permissions against a real app before production use. The list loader requests up to 1000 rows per model; pagination beyond that is not implemented.

## Acceptance
Follow `PARITY.md`. Builds and exports do not establish persistence, permissions, plugin setup, transactionality, email delivery or rendered hosted acceptance. No destination app was used in this migration.
