# Repository provisioning contract v1

The root project is native (`runtime: "native"`) with a server-verified scaffold
revision. The separate BYF starter declares `runtime: "byf"`. These files are inputs for Joorchin's Git/source and full-bundle importers:

- `joorchin/project.json`: contract version, runtime and native scaffold revision.
- `joorchin/models.json`: an array of canonical `{name, schemaDefinition}` entries.
- `joorchin/assets.json`: a map from stable keys to `{file: "public/images/hero.webp"}`.
- `joorchin/plugins.json`: `{"plugins": ["forms"]}`, the catalog plugins the site needs (see below).

The JSON schemas in `joorchin/contracts/` are exported from Joorchin's canonical
contracts. They are bundled here so agents need no private repository access.
The server applies additional semantic, permission, relation, image-content,
quota and existing-data checks. Local checks do not prove server acceptance.

## Plugins

Plugins add backend features (forms, Telegram, ecommerce, bookings and more). The
available ids, names and descriptions are in `joorchin/contracts/plugin-catalog.json`
(a snapshot; the server is authoritative). Declare only what the brief needs in
`joorchin/plugins.json`. On import Joorchin rejects unknown or duplicate ids before
writing source, then installs each declared plugin on the app: it writes the client
under `src/api/plugins/`, records the install and updates `src/config/plugins.js`.
Local checks require the plugins file, even for an empty list. They validate its schema, catalog IDs, duplicates, direct plugin imports and literal plugin hook IDs. Declare each directly used plugin even when the SDK client ships with the starter. Check dynamic selections manually. Dependencies install automatically. A failed install is reported as a warning on the
import result and does not undo the import. Removing an id never uninstalls a plugin.
Credentials and owner setup (bot tokens, tax ids) happen in Joorchin after import;
record them in `JOORCHIN_INTEGRATION.md`.

### Contact and social links (`contact-info`)

Every site shows contact data somewhere: social buttons in the footer or header,
phone and email on the contact page, address and postal code on the about page.
All of it comes from one source, the `contact-info` plugin. Declare it whenever
the site shows any of these, and never hard-code a social URL, phone number,
email, address, postal code or opening hours in JSX (a placeholder such as
`instagram.com/yourbrand` is a defect, not a stub).

```json
{"plugins": ["contact-info"]}
```

Read it through the bundled client at `src/api/plugins/contact-info.js` (the platform re-syncs it on install):

```js
import { useContactInfo, getContactChannel } from "@/api/plugins/contact-info";

const { byPlacement, byKind, loading } = useContactInfo();
// byPlacement.footer, byPlacement.contact, byKind.instagram[0] ...
// each channel: { kind, label, value, href, icon, placements, data }
```

- Use `href` for the link (already built and safe: `https`, `tel`, `sms`, `mailto`,
  `geo` only) and `value` for display. Render nothing for a kind that is absent.
- Placements are `header`, `footer`, `contact`, `about`, `floating`; the owner
  chooses where each channel shows, so render each place from `byPlacement[...]`.
- Kinds include `instagram`, `telegram`, `whatsapp`, `sms`, `phone`, `email`,
  `address`, `postal_code`, `map`, `hours`, `website`, plus Iranian messengers
  (`eitaa`, `bale`, `rubika`, `aparat`) and `custom`. An address keeps its
  coordinates and postal code in `data`.
- The bundle is cached for a week on the server and purged the moment the owner
  edits, so do not add your own long-lived cache or copy values into the repo.
- The owner enters the channels in Joorchin after import (the plugin starts
  empty). Record that step in `JOORCHIN_INTEGRATION.md`, and show an empty state
  or nothing while no channel exists. Do not invent starter values.
- Do not model contact details in `joorchin/models.json`; that would fork the
  single source this plugin exists to provide.

## Models

Declare the models your app actually uses in `joorchin/models.json`. The starter
has no model by default; `examples/projects/models.json` is a complete one. A declared
model must be used by a page through `@/api/hooks` or `@/api/joorchin`. Put fields under `schemaDefinition.properties` and name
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

### Owner-managed display order

When editors control the order of a custom model such as `project`, add
`"sortOrder": { "type": "number", "index": true }` under
`schemaDefinition.properties` in `joorchin/models.json`. Store a numeric rank
on each ordered record and include `sortOrder` in `publicRead.fields` for
public lists. Document the initial ranks and any backfill of existing records
in `JOORCHIN_INTEGRATION.md`.

```jsx
import { useEntityList } from "@/api/hooks";

// Inside the listing component.
const { data: projects } = useEntityList("project", { sort: "sortOrder", limit: 20 });
```

Outside React, call `listEntities("project", { sort: "sortOrder", limit: 20 })`
from `@/api/joorchin`. These calls send `sort=sortOrder`, which puts lower
ranks first on the server before pagination. Keep the sort on every page
request. Use `-sortOrder` for descending order or `sortOrder,-created_at` to
order equal ranks by newest first. For a paginated list, verify the order
across two pages with ranks assigned out of creation order.

## Public forms

For a contact form that accepts signed-out visitors, install Forms on the target
app and use the delivered `@/api/plugins/forms` module. Use
`submitContactMessage` with the fields accepted by the contact endpoint, for
example `{ name, email, body }`. For another declared public form, configure its
form key and fields in Forms and use `submitForm(formKey, values)` where
`values` uses that form's field keys. Show success after the SDK confirms
submission. Show a setup or retry message on failure. Never treat a browser-only
write as a delivered message. Check the stored submission from the app's
authorized inbox after submitting from a signed-out preview.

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
The standalone `pnpm dev` entry resolves bundled images without an app ID.
An app-bound run uses the matching destination asset map from import. A missing
or foreign map is an error. Because URL resolution happens during render,
an image element's `onError` handler cannot catch this exception.
Do not import those files into JS or reference `/images/` directly. Vite's base URL
is respected locally. Supported managed inputs: PNG, JPEG, WebP, GIF, AVIF; at most
500 declared images, 50 MiB per image, within the archive's overall limits.
Ordinary favicon/font assets can remain static.

Platform-owned list URL names use `snake_case`. For ecommerce orders,
`listOrders({ sort: '-created_at', fulfillment_status: 'shipped' })`
uses the same field names as the wire contract. Model-defined fields retain
their exact schema names. Staff exports use the back-office SDK with an
authenticated site manager holding `data:export`.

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

`pnpm check:joorchin` also checks authored React Router `Link` and `NavLink`
destinations when it can resolve the absolute path from source. Keep list and
detail paths consistent. For example, `src/pages/Projects/[slug].jsx` mounts
`/projects/:slug`. Open a real detail link in hosted preview to verify routing
and data together, including after a direct reload.
For routes supplied by a plugin at install time, use the plugin’s route constant
where available and verify the link after the plugin is installed.
