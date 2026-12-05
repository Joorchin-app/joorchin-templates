# External-agent contract

The repository root is the actual Joorchin native React/Vite scaffold. Work in
this checkout. Never scaffold a replacement Next.js, PostgreSQL or other server
application. If your builder cannot edit/use this repository, stop and report
that limitation; do not substitute its built-in template.

1. Read `README.md`, `docs/REPOSITORY_CONTRACT.md`, `JOORCHIN_INTEGRATION.md` and
   `docs/PLATFORM_CHANGES.md` (platform changes generated sites should know about).
   If you were given another repository to port or migrate, also follow `docs/PORTING.md`
   (skill: `.claude/skills/port-to-joorchin`).
2. Keep platform files byte-for-byte unchanged. Their generated hashes are in
   `joorchin/contracts/native-scaffold.json`. This includes `src/App.jsx`,
   `src/main.jsx`, Vite/build entries, delivered SDK files, platform components,
   fonts, the standalone adapter and vendored site-ui. Never edit that manifest.
3. Implement pages under `src/pages/**/*.jsx`; the real platform router discovers
   them. Keep styling in site/theme styles and compose existing primitives.
4. Use delivered `@/api/joorchin` / `@/api/plugins/*` visitor APIs. Visitor pages
   never import `@/api/backoffice/*`. Do not add a separate backend or database.
5. Define canonical models/permissions in `joorchin/models.json`. Place image bytes
   under `public/images/`, declare keys in `joorchin/assets.json`, and call
   `image(key)` from `@/lib/images`. Never fabricate asset IDs or successful writes.
   Use actual models for owner-editable content and document initial records,
   editor permissions and required plugin setup in `JOORCHIN_INTEGRATION.md`.
   For editorial order, declare an indexed numeric `sortOrder` field and pass
   `{ sort: "sortOrder" }` to the list SDK. Follow the
   [display-order contract](docs/REPOSITORY_CONTRACT.md#owner-managed-display-order).
   Contact and social data (Instagram, Telegram, WhatsApp, phone, email, address,
   postal code, hours) is never hard-coded: declare `contact-info` and read it with
   `@/api/plugins/contact-info`.
   Use the Forms public SDK for signed-out forms. Generic model writes need a session.
   List every plugin the site needs (ids from `joorchin/contracts/plugin-catalog.json`)
   in `joorchin/plugins.json`, for example `{"plugins":["forms"]}`. You cannot install
   plugins: Joorchin installs the declared ones on import. Never import a plugin client
   you did not declare, and never invent an id.
6. Preserve `VITE_BASE`, injected `VITE_APP_ID`, pnpm, the lockfile and runtime
   scripts. Missing identity disables writes. All VITE values are public.
7. Run `pnpm test`, `pnpm build`, `pnpm export:joorchin`, `pnpm export:bundle`.
   Return the actual exported tarballs and check results. A raw ZIP is not the
   delivery artifact. Exporters must succeed; do not remove or weaken checks.
   Run the hosted checks in `JOORCHIN_INTEGRATION.md` before calling an app ready.
8. Do not place secrets, service tokens or customer data in the repository.

Default delivery is a native **website** app. `starters/byf/` is a separate,
explicit alternative, not the project to use by default. Do not mix its imports,
entry points, instructions or generated files into this native app.
