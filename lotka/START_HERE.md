# Lotka working contract

This is the Lotka / tazeh market app on the native Joorchin React/Vite scaffold. Work in this checkout; do not replace it with a separate server, database or framework template.

1. Read [`AGENTS.md`](AGENTS.md), [`docs/SDK_GUIDE.md`](docs/SDK_GUIDE.md), [`docs/REPOSITORY_CONTRACT.md`](docs/REPOSITORY_CONTRACT.md) and [`JOORCHIN_INTEGRATION.md`](JOORCHIN_INTEGRATION.md). For a repository port, also read [`docs/PORTING.md`](docs/PORTING.md).
2. Keep protected platform files byte-for-byte aligned with `joorchin/contracts/native-scaffold.json`. In particular, do not change entry points, SDK modules, platform providers, Vite/build files or the hash manifest during ordinary site work.
3. Storefront UI belongs in `src/pages/` and `src/components/storefront/`; theme-specific styling belongs in the site styles. Keep the default Persian RTL experience and its English language option.
4. Commerce is handled by the declared `ecommerce` plugin. Signed-out contact and newsletter submissions go through `@/api/plugins/forms`, not generic entity writes. `joorchin/models.json` remains empty unless a genuinely site-owned model is added and used through the SDK.
5. Put local image bytes in `public/images/`, declare stable keys in `joorchin/assets.json`, and render them with `image(key)` from `@/lib/images`.
6. Do not fake successful writes or fall back to fixtures after SDK failures. Without an injected app identity, standalone API calls are expected to show their empty/error states.
7. Run `pnpm test`, `pnpm build`, `pnpm export:joorchin` and `pnpm export:bundle`; do not weaken checks to make them pass.

The separate `starters/byf/` directory is an alternative customer-hosted starter, not the runtime for this native website.
