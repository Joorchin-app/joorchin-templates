# Validation — 2026-12-03

## Automated checks

- `pnpm install --frozen-lockfile --ignore-scripts`: passed.
- `pnpm test`: 18 passed (canonical contract/asset tests plus six garage tests).
- `pnpm build`: passed, including protected-scaffold validation and typecheck.
- `pnpm export:joorchin`: passed, producing `joorchin-source.tar.gz`.
- `pnpm export:bundle`: passed, producing `joorchin-app.tar.gz`.
- Both exporters build at `/` and `/app/joorchin-compat/`.
- Root `node scripts/check-templates.mjs`: all 32 entries passed the canonical
  registry/model/asset/protected-file checks.
- Root `node --test tests/template-migrations.test.mjs`: 8 passed.

Builds warn that `VITE_SITE_URL` is unset; a sitemap is intentionally not emitted
until the destination public origin is configured. No fake URL was supplied.

The original generated PNG exceeded the PWA precache limit. It was converted to
an approximately 118 KiB WebP; protected PWA/build configuration was not changed.

## Browser smoke checks

Executed a Playwright/Chromium smoke script against the native standalone Vite
adapter at both `/` and `/app/joorchin-compat/`:

- English and Persian layouts at widths 320, 390, 768, 1024 and 1440: no horizontal
  document overflow.
- Header/footer language controls, persisted choice after reload, document
  `lang`/`dir` and `is-fa`: passed.
- Persian formatted selected-date output and localized window labels: passed.
- Mobile navigation opens, anchor works and menu closes: passed.
- Service CTA preselects the correct service: passed.
- Unconfigured submit remains disabled: passed.
- Hero image loaded; no uncaught page errors.
- Desktop English and mobile Persian screenshots inspected.

For Arena previews, the running server uses
`__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=.e2b.app pnpm dev --host 0.0.0.0`.
This allows the preview proxy without modifying protected configuration.

## Still requires destination acceptance

No real app identity, production data or credentials were used. Test fixtures
inject a mocked create callback to verify pending behavior, SDK model/payload,
validation and permission-failure propagation. They do not establish server-side
persistence. Import into the confirmed app, verify model/asset provisioning,
exercise a real create/read-denial flow and configure staff access before launch.
There are no live reserved slots, automated confirmations, payments or repair
status updates.
