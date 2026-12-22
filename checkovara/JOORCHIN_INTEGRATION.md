# checkovara — Joorchin integration

Native website app. Use injected `VITE_APP_ID`; do not reuse a source/staging identity or store credentials in Vite values. `VITE_BASE` controls the deployment base. `JOORCHIN_LOCAL_API_URL` optionally proxies `/api/v1` through the standalone adapter; browser code never contacts localhost directly.

## Provisioning
Import creates declared models and ingests declared images, not seed rows, plugins or credentials. Empty `src/joorchin-assets.generated.json` is intentional and must be replaced by the importer. Once identity exists, missing/foreign asset mappings are errors (not local-image fallbacks).

## Models
- `inquiry`: `name`, `message`. Permissions: `{"create": {"public": true}, "read": {}, "update": {}, "delete": {}}`.
- `cheque`: `direction`, `amount`, `status`, `currency`, `bank`, `number`, `counterparty`, `note`, `issueDate`, `dueDate`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`.
- `transaction`: `kind` (income/expense), `amount`, `recurrence` (one-time/weekly/monthly/yearly), `date` (تاریخ تراکنش یک‌باره یا تاریخ شروع دورهٔ تکرار), `note`. Permissions: `{"create": {"owner": true}, "read": {"owner": true}, "update": {"owner": true}, "delete": {"owner": true}}`. چک‌ها دوره‌ای نیستند؛ دوره‌مند فقط برای درآمدها و هزینه‌هاست.

## Plugins and feature gaps
- **auth** — `@/api/plugins/auth`, customer (`site_user`) helpers only. The header's «ورود» button opens `/auth/login` (`src/pages/Auth/Login.jsx`, `AUTH_LOGIN_PATH`): SMS one-time code (the first code for a new number creates the account), password login, a 60-second resend countdown, and uniform password recovery. Success invalidates the query cache and returns to `safeReturnPath(?next, "/")`. The signed-in state on that page offers the dashboard and `logout()`. Staff sign-in stays at `/admin/login` (`SITE_ADMIN_LOGIN_PATH`); customer and staff journeys are never mixed. The header reads the profile with a mount-gated `me()` query, because the plugin's `useCustomerProfile` builds its key from `localStorage`, which does not exist during a first-frame render.
- Local financial fallback/seed persistence is removed. `cheque` permissions are `{owner: true}` per action, and `owner` means *the caller's own rows* (any authenticated caller creates their own), so a signed-in visitor reads and writes only their own cheques — this is a per-caller private ledger, not a shared workspace and not a verified multi-user policy. Confirm on the hosted app that one session cannot read or edit another session's rows. The original staging export app ID in the registry is provenance only, not an injected destination identity.
- The old visitor route importing backoffice commerce/team APIs is replaced by guidance to the platform dashboard; inbox endpoints absent from the canonical SDK are not ported. `/admin`, `/admin/login` and `/notifications/inbox` remain explicit routes, but not a replacement staff console/inbox. Configure auth and push on Joorchin; validate real permissions and notification delivery.

## Acceptance
Follow `PARITY.md`. Builds and exports do not establish persistence, permissions, plugin setup, transactionality, email delivery or rendered hosted acceptance. No destination app was used in this migration.
