# Owner dashboard for a custom model

Use this only for **your own models** (projects, posts, menu items). Shops, bookings, support and
other plugins already get a ready-made admin from the platform when installed: do not rebuild those.

Rules (checked by `pnpm check:joorchin` where marked):
- Declare `{"plugins":["auth"]}`. The auth plugin installs the staff login at `SITE_ADMIN_LOGIN_PATH`
  (`/admin/login`). Never write your own login form, OTP calls or token storage.
- Put every dashboard file under `src/pages/Dashboard/**` or `src/components/dashboard/**`. Importing
  `@/api/backoffice/*` anywhere else fails the lint (marked).
- Staff read and write custom models through the same hooks (`useEntityList`, `useEntityMutation`).
  Authority is the server's: the UI only hides what a customer should not see. Treat 401/403 as "sign in again".
- Declare owner-only permissions in `joorchin/models.json` (`create`, `update`, `delete` as `{}`); do not make
  editorial models publicly writable.
- Keep it lazy: `React.lazy(() => import(...))` for heavy tables or charts so visitors do not download them.
- Cover list, create, edit, delete (with confirmation), publish toggle and order (`sortOrder`) for each model,
  and show loading, empty and error states.

Copy `ProjectsDashboard.jsx` to `src/pages/Dashboard/index.jsx` and adapt the model and fields. Not verified
here: the return-to-dashboard behavior after `/admin/login` (open `/dashboard` again after signing in).
