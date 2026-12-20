# Joorchin boiler-plate

Starting point for sites that are built outside the Joorchin monorepo (by Arena or any
external builder or developer) and deployed on Joorchin. The root is the native generated-site
scaffold: platform entry points, page discovery, the visitor SDK (`src/api/*`), every plugin client
(`src/api/plugins/*`), Tailwind primitives, fonts, SEO, PWA and the Mini App runtime. Site UI is vendored under
`vendor/site-ui`; no private registry access is needed.

**Start with [START_HERE.md](START_HERE.md).** It covers the target release check, native Website import, verification commands and handoff. [AGENTS.md](AGENTS.md) defines the authoring rules.

> **Important:** Native website apps use the bundled `@/api/*` clients — **do not install `@joorchin/client-sdk`** (that package is for BYF / custom frontends only). All API calls use relative `/api/v1/...` paths (same-origin on Joorchin hosting or proxied via Vite in local dev). Verify which plugins are actually enabled on the target app before picking `forms` vs `bookings`.

Maintainers should follow [the release refresh procedure](docs/PLATFORM_CHANGES.md) and [UPSTREAM_SYNC.md](UPSTREAM_SYNC.md). Keep generated platform files and site-specific changes separate. The platform controls the deployed revision.