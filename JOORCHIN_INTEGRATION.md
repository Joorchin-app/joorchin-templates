# App integration notes

Default: native website app; author pages in src/pages/*.jsx and use delivered SDKs.
Record required plugins, model names/fields, visitor/staff audiences and test flows.
Models/images are provisioned at import. Plugins, records and credentials are not.
The external Vite adapter leaves the protected platform config unchanged and
removes its test identity for standalone development. Set JOORCHIN_LOCAL_API_URL
to your local Core origin to proxy `/api/v1` during local testing; it is never an
API credential. Hosted previews use the ordinary platform Vite config and identity.
