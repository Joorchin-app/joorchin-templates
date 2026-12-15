# App integration notes

Default: native website app; author pages in src/pages/*.jsx and use delivered SDKs.
The storefront declares `ecommerce`. Check the import result and configure products and checkout in Joorchin. No credentials or customer records ship with this template.

The newsletter submits `contact` and `channel` to `newsletter_subscriber`. Its schema permits public creation and grants no public reads, edits or deletes. The unused starter inquiry declaration was removed. On a hosted preview verify submission with authorized test data, staff visibility and denial of anonymous reads. These checks are pending.
The external Vite adapter leaves the protected platform config unchanged and
removes its test identity for standalone development. Set JOORCHIN_LOCAL_API_URL
to your local Core origin to proxy `/api/v1` during local testing; it is never an
API credential. Hosted previews use the ordinary platform Vite config and identity.
