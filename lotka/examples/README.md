# Examples

Copy-ready patterns that use only the delivered SDK. They are typechecked by `pnpm test`.

| Folder | Pattern | Needs |
| --- | --- | --- |
| `projects/` | Owner-editable list -> detail by slug, plus a signed-out contact form | `project` model (`models.json`), `forms` plugin |
| `dashboard/` | Owner dashboard for a custom model (staff login is the auth plugin's) | `auth` plugin, `project` model |
| `bookings.md` | Public booking flow with the bookings plugin | `bookings` plugin |

Examples are not part of the app: copy a file into `src/pages/`, merge the model into
`joorchin/models.json`, and declare the plugin in `joorchin/plugins.json`.
