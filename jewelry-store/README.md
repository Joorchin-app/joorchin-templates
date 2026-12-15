# ĀRĀ / آرا

Persian RTL jewelry storefront for Joorchin’s native React/Vite website runtime. The standalone preview shows the design and navigation; merchandise and transactional operations require an imported, configured website app. There is no sample inventory or simulated checkout.

```sh
pnpm install --frozen-lockfile
pnpm dev --host 0.0.0.0
pnpm test
node scripts/check-routes.mjs
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

- [Design system and art direction](DESIGN.md)
- [Joorchin provisioning, architecture, routes and launch checks](JOORCHIN_INTEGRATION.md)
- [Native scaffold contract](docs/REPOSITORY_CONTRACT.md)

Use `joorchin-source.tar.gz` for a native source import, or `joorchin-app.tar.gz` for a full bundle import. Do not import both into the same site as part of one setup.
