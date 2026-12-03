# clothing-ecommerce-with-marketing-psychology

Native React 19 + Vite template based on the unchanged `Boiler-plate` scaffold. Read `AGENTS.md`, `START_HERE.md`, `PARITY.md` and `JOORCHIN_INTEGRATION.md` before making changes.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
VITE_BASE=/app/test-app/ pnpm build
pnpm export:joorchin
pnpm export:bundle
```

Pages are discovered from `src/pages/**/*.jsx`. Authored UI/content lives in `src/site` or site-owned components/styles; platform files are protected. `pnpm preview --host 0.0.0.0` serves the most recent build.

The port preserves UI/content, **not simulated backend success**. Some commerce, bookings, learning and transactional workspace features need integration work; see the explicit gap list in `PARITY.md`. Do not enable a submit/payment flow until its real destination setup and acceptance checks pass.

The canonical `inquiry` and `sample` declarations are retained as scaffold test fixtures; no records are seeded.
