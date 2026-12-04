# App integration notes

Default: native website app; author pages in src/pages/*.jsx and use delivered SDKs.
Fill this in for each app with the target environment and the setup and test
results. Import provisions declared models and images. Complete required plugin,
record and credential setup on the destination app.

| Record | What to include |
|---|---|
| Editable content | Model names, public fields, who creates/edits records, and where. Include initial records and how they are created. |
| Plugins | Required plugin IDs, what needs configuration, and whether each was verified on the destination. |
| Permissions | Visitor, owner and staff access. Record which legitimate actors can write and verify a visitor cannot change editorial content or read private submissions. |
| Managed images | Confirm that declared keys appear in the app's Asset Library. Where an image is meant to be editable, verify that replacing or reselecting it changes the hosted page. |
| Hosted preview | Follow listing-to-detail links and reload a detail URL. Create or edit one real record with the intended role and check the public display. Submit any guest form while signed out and verify the stored record in the authorized inbox. |

The external Vite adapter leaves the protected platform config unchanged and
removes its test identity for standalone development. Set JOORCHIN_LOCAL_API_URL
to your local Core origin to proxy `/api/v1` during local testing; it is never an
API credential. Hosted previews use the ordinary platform Vite config and identity.
