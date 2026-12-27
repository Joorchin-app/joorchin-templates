# J-T: Joorchin external-agent starter

Give this repository to an agent without access to Joorchin's private repository.
It can build a Vite/React site, declare its data models, and add local images.
Joorchin provisions the declared models and ingests images during import.

**Requires the repository-contract importer in Joorchin.** This feature is being
validated locally; older deployed servers do not provision these declarations.

1. Use this template and ask the agent to read `AGENTS.md` and `docs/REPOSITORY_CONTRACT.md`.
2. Build the site. Define models in `joorchin/models.json`; put raster images in
   `public/images/`, name them in `joorchin/assets.json`, and use `image(key)`.
3. Run `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm typecheck`,
   `pnpm build`, and `pnpm check:joorchin`.
4. Import using either route:
   - Create a BYF app in Studio and connect this Git repository, or upload
     `joorchin-source.tar.gz` from `pnpm export:joorchin`.
   - Run `pnpm export:bundle` and import `joorchin-app.tar.gz` using Joorchin's
     full-app bundle importer (platform-admin operation).
5. Verify the import reports ready, open the preview, and exercise real writes.

Both routes consume the same model/image declarations. Publish is a separate action.
See [the contract](docs/REPOSITORY_CONTRACT.md), [agent prompt](docs/ARENA_PROMPT.md),
and [integration checklist](JOORCHIN_INTEGRATION.md).
