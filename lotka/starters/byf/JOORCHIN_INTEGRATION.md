# Joorchin integration notes (fill this in per app)

| Item | Value |
|---|---|
| Joorchin app ID | injected as `VITE_APP_ID` at build; do not hardcode |
| API origin | default from client-sdk; override only via `VITE_JOORCHIN_SERVER_URL` and state which environment (dev `joorchin.site` / prod `joorchin.ai`) |
| Plugins required | e.g. `bookings` (list them) |
| Models / entities used | list names and fields |
| Customer vs staff auth | which surface each page uses |
| Test data needed | persisted initial records, who creates or edits them and where |
| Managed images | confirm key ingestion and verify an intended owner image edit appears in preview |
| Hosted preview | follow and reload detail links, exercise intended editor permissions, verify public forms while signed out and confirm persisted submissions in the authorized inbox |

Import provisions models from `joorchin/models.json` and images declared in
`joorchin/assets.json` when `joorchin/project.json` opts into contract v1.
Source import does not install plugins, create seed records, configure merchant
credentials or restore app settings. Those remain separate owner operations.
See `docs/REPOSITORY_CONTRACT.md` for supported importer requirements.
