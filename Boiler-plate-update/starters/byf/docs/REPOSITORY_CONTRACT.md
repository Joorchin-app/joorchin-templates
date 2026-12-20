# Repository provisioning contract v1

These files are inputs for Joorchin's Git/source and full-bundle importers:

- `joorchin/project.json`: `{ "contractVersion": 1 }`.
- `joorchin/models.json`: an array of canonical `{name, schemaDefinition}` entries.
- `joorchin/assets.json`: a map from stable keys to `{file: "public/images/hero.webp"}`.

The JSON schemas in `joorchin/contracts/` are exported from Joorchin's canonical
contracts. They are bundled here so agents need no private repository access.
The server applies additional semantic, permission, relation, image-content,
quota and existing-data checks. Local checks do not prove server acceptance.

## Models

Declare the models your app actually uses in `joorchin/models.json`. The starter
has no model by default. Put fields under `schemaDefinition.properties` and name
required fields in `required`. Give each model and field an owner-facing label
and description in the site's language. Names start with a letter and contain
only letters, numbers and underscores. Use lowercase model names in SDK calls.
At most 25 models can exist in the app. Relations reference declared models.

If the owner needs to edit content such as portfolio projects, declare a model
such as `project` with a stable slug, title, description and managed image fields.
Read the model in both the listing and the detail page. For public content, use
`permissions.read.public` with an explicit `publicRead.fields` allowlist. If the
model has drafts, declare a boolean `published` field and set
`publicRead.where` to `{ "published": true }` so only published rows are public. Public visitors should
have no create, update or delete permission on editorial content. Use explicit
permission objects for all four actions. Generic model writes require a signed-in
session even if a model declares `permissions.create.public`.

The app owner can manage model records in Studio Data. Add site sign-in only
when the brief needs visitor accounts or a site staff back office. On native apps,
install the Auth plugin for those flows. Grant invited staff the required model
actions through the site's role and data policy and test with a real staff
session. A model declaration cannot grant staff or platform authority. Keep
plugin-managed data on the plugin API.

Import creates missing models and updates compatible existing definitions. Existing
records are preserved; incompatible changes to populated models fail before source
is applied. Removing a model declaration never deletes the existing model or its rows.
Imported models start empty on a fresh app. `exampleRecord` only documents a
record shape. Record any required initial data and the owner or authorized setup
step that creates it. Show an empty state while there are no real records.

## Public forms

For signed-out contact or signup forms, install and configure a Joorchin plugin
that explicitly supports guest submissions. For contact, this is Forms. Use a
public submission API documented for your runtime. Native generated-site
`@/api/plugins/*` modules are unavailable in BYF. Verify SDK/API support in the
BYF environment before offering a working public form. Report any missing
integration and keep the form unavailable until it can persist. Confirm a
signed-out submission appears in the authorized inbox. Show a real error on
failure and never replace persistence with a browser-only write.

## Images

```json
{ "hero": { "file": "public/images/hero.webp" } }
```

```tsx
import { image } from "@/lib/images";
<img src={image("hero", { width: 960, format: "webp" })} alt="Description" />
<div style={{ backgroundImage: `url("${image("hero")}")` }} />
```

Use `image()` for every declared image, including CSS backgrounds and `srcSet`.
Do not import those files into JS or reference `/images/` directly. Vite's base URL
is respected locally. Supported managed inputs: PNG, JPEG, WebP, GIF, AVIF; at most
500 declared images, 50 MiB per image, within the archive's overall limits.
Ordinary favicon/font assets can remain static.

On import, Joorchin validates image bytes, uploads through the asset service,
bills the app owner's storage, and writes `src/joorchin-assets.generated.json`.
The helper uses the client SDK's app-scoped asset endpoint when an app ID exists.
A missing or foreign-app mapping is an error, never a local-image fallback.
Never author or commit destination asset IDs. The checked-in empty mapping exists
only to let the project build before import; Joorchin always replaces it.

Original image files remain in source for Git merges and portable exports. Hosted
UI reads the managed copies. Unchanged key/content pairs reuse managed images in
that app; changed content gets a new permalink. Old managed assets are retained
because existing records or previous published versions may still reference them.
A failed source/preview stage can leave already-ingested assets available for retry;
imports do not imply atomic rollback or automatic publication.

## Delivery

`pnpm export:joorchin` produces a source archive. `pnpm export:bundle` produces the
full outer bundle with `manifest.json`, `app.json`, `entities.json`, and nested
`source.tar.gz`. Models come from the same checked declarations; local images travel
inside source and are ingested at the destination. The exporter never fabricates
Joorchin storage records. Full bundles preserve BYF mode on supported servers.

Source archives: 64 MiB compressed, 256 MiB unpacked, 20,000 files. Full bundles:
256 MiB overall. Neither package includes credentials, dependencies, build output,
customer records, users or merchant settings. Required plugins and external
credentials must be configured separately in Joorchin.
