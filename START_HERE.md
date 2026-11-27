# START HERE (AI builders: read this before changing anything)

Target: Joorchin-hosted "Bring your frontend" (BYF). Vite + React + TypeScript,
static `dist/` output. You own the design, content and motion. The rules below
are the integration contract.

## Hard rules
1. Package manager is pnpm (pinned in `package.json`). Keep `pnpm-lock.yaml`
   committed and current. Do not add `package-lock.json` or `yarn.lock`.
2. Keep `base: process.env.VITE_BASE || "/"` in `vite.config.ts`. Joorchin
   serves previews under `/app/<id>/`. Never hardcode `/`.
3. Never write root-absolute asset paths (`src="/images/x.jpg"`, `url(/x)`).
   Use `asset("images/x.jpg")` from `src/lib/joorchin.ts` (wraps `BASE_URL`).
   If you add a client router, set its basename from `import.meta.env.BASE_URL`.
4. Do not use `vite-plugin-singlefile`, SSR, or a server runtime.
5. Joorchin config goes only through `src/lib/joorchin.ts`. The app ID is
   `VITE_APP_ID` (injected by Joorchin). Never invent endpoints, token storage
   or response fields. Use `@joorchin/client-sdk` types.
6. Missing config must disable writes and show a setup message. Never show
   fabricated success and never fall back to fixtures after an API error.
7. All `VITE_*` values are public. No secrets in source or env.
8. Do not commit `.env*` files (except `.env.example`, which is ignored on import).
9. Keep `js-tiktoken` in dependencies (the published client-sdk 0.3.x imports
   it without declaring it).

## Before you finish
```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm build
VITE_BASE=/app/test-app/ pnpm build   # then check asset URLs begin with /app/test-app/
pnpm check:joorchin
pnpm export:joorchin                  # writes joorchin-source.tar.gz
```
Report real results and any failure. A green build is not "production ready":
plugins, backend data and preview acceptance are set up in Joorchin itself.

See `JOORCHIN_INTEGRATION.md` for what to record, `examples/` for API usage.
