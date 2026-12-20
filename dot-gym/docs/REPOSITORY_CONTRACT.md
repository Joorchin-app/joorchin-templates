# Repository provisioning contract v1

The root project is native (`runtime: "native"`) with a server-verified scaffold
revision. The separate BYF starter declares `runtime: "byf"`. These files are inputs for Joorchin's Git/source and full-bundle importers:

- `joorchin/project.json`: contract version, runtime and native scaffold revision.
- `joorchin/models.json`: an array of canonical `{name, schemaDefinition}` entries.
- `joorchin/assets.json`: a map from stable keys to `{file: "public/images/hero.webp"}`.

The JSON schemas in `joorchin/contracts/` are exported from Joorchin's canonical
contracts. They are bundled here so agents need no private repository access.
The server applies additional semantic, permission, relation, image-content,
quota and existing-data checks. Local checks do not prove server acceptance.

## Models

Inspect the working inquiry model in `joorchin/models.json`. Replace it with the
models your app uses. Fields live in `schemaDefinition.properties`; the schema's
`required` array names required fields. Each model and field needs a label and
description for the site's owner. Use Persian labels/descriptions for Persian sites.
Names start with a letter and contain only letters, numbers and underscores.
Use lowercase model names in SDK calls. At most 25 models can exist in the app.
Relations reference another model declared in this file.

Declare permissions explicitly for read/create/update/delete. An empty audience
object denies that action; `{ "public": true }` permits anonymous callers under
the platform's effective data policy. Do not make contact details publicly readable.
Schemas cannot grant platform or staff authority. Plugins retain ownership of their
managed data; do not recreate commerce/payment models as custom generic records.

```ts
await getClient().entities.inquiry.create({ name: "Example", message: "Hello" });
```

Import creates missing models and updates compatible existing definitions. Existing
records are preserved; incompatible changes to populated models fail before source
is applied. Removing a model declaration never deletes the existing model or its rows.
No seed records are imported. `exampleRecord` is documentation, not persisted data.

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
The helper uses the app-scoped asset endpoint when an app ID exists.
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
Joorchin storage records. Full bundles preserve their declared website/BYF mode. Native source goes into website apps.

Source archives: 64 MiB compressed, 256 MiB unpacked, 20,000 files. Full bundles:
256 MiB overall. Neither package includes credentials, dependencies, build output,
customer records, users or merchant settings. Required plugins and external
credentials must be configured separately in Joorchin.

## Mandatory compatibility

Source/Git imports require a contract and a compatible Vite/React project. Native
imports verify protected bytes against the server's canonical manifest, not a
manifest supplied by the repository. A runtime/destination mismatch is rejected.
Next.js/SQL server dependencies, API route trees, missing entries/lockfiles, changed
native scripts, missing/undeclared images and direct image paths fail validation.
Full-bundle validation runs before app creation. Legacy full bundles without a
repository contract still undergo frontend runtime validation. These structural
checks supplement the real build and rendered/business-flow acceptance checks.
