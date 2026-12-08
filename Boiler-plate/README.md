# J-T: native Joorchin site starter

Start from this repository. Its root is the actual generated-site scaffold:
platform entry points, page discovery, visitor/staff SDK files, Tailwind primitives,
fonts, SEO, PWA and Mini App runtime. Site UI is vendored unchanged under
`vendor/site-ui`; installation needs no private repository or registry access.

The default target is a normal Joorchin **website** app. Author `src/pages/**/*.jsx`,
components, content, theme/site styles, `joorchin/models.json`, and named images in
`public/images/` + `joorchin/assets.json`. Do not replace the framework or entry files.
Read `START_HERE.md` and `docs/REPOSITORY_CONTRACT.md` before building.
To port an existing repository (Next.js, Nuxt, any server/database app) onto this
scaffold, follow `docs/PORTING.md`.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

For standalone previews, run `pnpm dev` without `VITE_APP_ID`. This uses
`vite.standalone.config.js` and resolves declared images from bundled files.
For an app-bound preview, import the source into the destination app first so
Joorchin generates the matching asset map. See the [image contract](docs/REPOSITORY_CONTRACT.md#images).

Use the site's staff session with `data:export` when calling
`@/api/backoffice/data-export`. Use `sort: '-created_at'` and
`fulfillment_status` in order-list SDK options.

Both exporters validate compatibility and build at `/` and `/app/joorchin-compat/`
before producing an artifact. CI runs the same checks. Joorchin independently
validates imports with its trusted copy of the validator and scaffold hashes;
editing/removing this repository's checker or hash manifest cannot bypass it.

Import source/Git into a **website** app; full bundles declare `appMode: website`.
The earlier standalone BYF starter is under `starters/byf/`; use it only for an
explicit BYF target. Its checks/exports run from that directory. Root exports omit
all alternative starters.

This needs the matching local Joorchin importer; these backend changes have not
been deployed. Import/build checks do not establish plugin setup, real persistence
or rendered acceptance. Plugins and credentials remain separate setup operations.

## Keeping up with Joorchin

Sites built from this repository are generated outside Joorchin but deployed on
it, so the scaffold, plugin catalog and docs must track the platform. Read
`docs/PLATFORM_CHANGES.md` before building or delivering a site: it lists the
platform changes generated sites should know about (for example the `contact-info`
plugin, which replaces hard-coded social and contact data) and how to check that
your copy is current.

Upstream refresh (Joorchin maintainers only):
`bun scripts/export-native-starter.ts /path/to/J-T`, then regenerate public schemas,
install, test, build and export. `joorchin/contracts/native-scaffold.json` records
per-file hashes and the source commit; hashes also describe uncommitted local
scaffold changes, so the commit alone is not a claim of byte equality.
