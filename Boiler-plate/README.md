# Joorchin boiler-plate

Starting point for sites that are built outside the Joorchin monorepo (by Arena or any
external builder or developer) and deployed on Joorchin. The root is the native generated-site
scaffold: platform entry points, page discovery, the visitor SDK (`src/api/*`), every plugin client
(`src/api/plugins/*`), Tailwind primitives, fonts, SEO, PWA and the Mini App runtime. Site UI is vendored under
`vendor/site-ui`; no private registry access is needed.

**Agents and developers: read [AGENTS.md](AGENTS.md), then [docs/SDK_GUIDE.md](docs/SDK_GUIDE.md).**

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev                 # standalone; no backend, SDK calls show empty/error states
pnpm test
pnpm build               # runs check:joorchin (contract + SDK wiring), typecheck, vite build
pnpm export:joorchin     # source archive for Studio source import / Git sync
pnpm export:bundle       # full bundle
```

Import into a **website** app (Studio source upload or Git sync). Joorchin validates with its own trusted
copy of the checks, provisions models, plugins and images, then you preview and publish through the normal flow.
Local checks and a green build do not prove persistence; follow the hosted checks in `JOORCHIN_INTEGRATION.md`.

Maintainers: this directory is generated from the monorepo. Refresh with
`bun scripts/export-native-starter.ts /path/to/Boiler-plate`, then `pnpm install`, `pnpm test`, `pnpm build`.
Platform files and `joorchin/contracts/*` must not be edited by hand.
