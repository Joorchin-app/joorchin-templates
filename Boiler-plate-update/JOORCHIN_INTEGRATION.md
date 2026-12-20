# App integration report

TODO(agent): fill in every section below, then delete each TODO(agent) marker. `pnpm check:delivery` requires these headings and fails on remaining markers.

Default: native website app; author pages in `src/pages/**/*.jsx` and use the delivered SDK (`docs/SDK_GUIDE.md`).

## Models and initial records
TODO(agent): each model, its public fields, who creates/edits records, the initial records the owner must add and where.

## Plugins
TODO(agent): each declared plugin id, what needs owner configuration, and whether it was verified on a real preview.

## Permissions
TODO(agent): visitor, owner and staff access. Which actors can write, and how you confirmed a visitor cannot change editorial content or read private submissions.

## Managed images
TODO(agent): declared keys, and which ones the owner can replace in the Asset Library.

## Dashboard
TODO(agent): which screens exist (or "none: plugin-installed admin only"), who signs in and how.

## Verification evidence
TODO(agent): replace each pending entry with a result or the reason it is pending. Include the environment and date. Never paste secrets or customer data.

| Check | Result and evidence |
| --- | --- |
| Local declarations, tests and build | Pending |
| Scaffold revision and independent target or repository baseline | Pending |
| Source and full bundle exports, root and preview paths | Pending |
| Hosted import, model and plugin provisioning | Pending |
| Rendered routes, permission checks and persistence after reload | Pending |

## Not verified
TODO(agent): everything you could not check (hosted preview, persistence, plugin setup). Say so plainly.

## Hosted checks to run after import
Follow a listing link to a detail page and reload it. Create or edit one record with the intended role and check the public page. Submit any signed-out form and find it in the authorized inbox.

Local development: `node scripts/dev-mock.mjs` serves an in-memory mock of the model and forms APIs (staff sign-in code 123456). It does not prove real persistence. `JOORCHIN_LOCAL_API_URL` points `pnpm dev` at a real local Core instead; it is never a credential.
