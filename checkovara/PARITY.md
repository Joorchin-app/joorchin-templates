# checkovara — parity

## Ported
- Original pages, components, content, styles and available assets.
- Canonical SDK, build, pnpm lockfile, protected scaffold, source and bundle exporters.
- Cheque CRUD/summary/calendar UI using private `cheque` records via the delivered SDK.

## Changed
- Source document language/direction and head metadata are restored by `src/components/PortSiteMetadata.jsx`, without editing protected `index.html`. Fonts formerly requested from Google CSS in the source head are self-hosted where applicable.
- Moved the source runtime to canonical native React/Vite; see root `PARITY.md`.

## Not ported / setup gaps
- Local financial fallback/seed persistence is removed. The model is private to the app owner, not a verified multi-user sharing policy. The original staging export app ID in the registry is provenance only, not an injected destination identity.
- The old visitor route importing backoffice commerce/team APIs is replaced by guidance to the platform dashboard; inbox endpoints absent from the canonical SDK are not ported. `/admin`, `/admin/login` and `/notifications/inbox` remain explicit routes, but not a replacement staff console/inbox. Configure auth and push on Joorchin; validate real permissions and notification delivery.

## Required acceptance
- Import into a confirmed website app; verify real identity and asset provisioning.
- Check every route at mobile/desktop widths, RTL/English switching and browser navigation under the real deployment base.
- With an unconfigured app or denied permissions, ensure no writes occur and no successful submission/charge is claimed.
- In a configured app, submit each supported form, verify the actual saved row and test failed/denied writes.
- Check app-owner/private-read permissions from an anonymous visitor and a different authenticated visitor.
- Set the real `VITE_SITE_URL` before release for sitemap generation.
