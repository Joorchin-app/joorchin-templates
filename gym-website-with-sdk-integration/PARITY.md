# gym-website-with-sdk-integration — parity

## Ported
- Original pages, components, content, styles and available assets.
- Canonical SDK, build, pnpm lockfile, protected scaffold, source and bundle exporters.
- Lead form uses a real private inquiry model via `src/site/lib/backend.js`.

## Changed
- Source document language/direction and head metadata are restored by `src/components/PortSiteMetadata.jsx`, without editing protected `index.html`. Fonts formerly requested from Google CSS in the source head are self-hosted where applicable.
- Moved the source runtime to canonical native React/Vite; see root `PARITY.md`.
- The floating «Template setup / راه‌اندازی قالب» box added during the port is removed, along with any preview warning it carried. The gaps listed below still apply.

## Not ported / setup gaps
- Source fictitious gym/content SDK functions and silent local lead queue are removed. Membership prices and training plans remain marketing copy, not paid entitlements. No gym billing plugin or server-side queue/automation is supplied.

## Required acceptance
- Import into a confirmed website app; verify real identity and asset provisioning.
- Check every route at mobile/desktop widths, RTL/English switching and browser navigation under the real deployment base.
- With an unconfigured app or denied permissions, ensure no writes occur and no successful submission/charge is claimed.
- In a configured app, submit each supported form, verify the actual saved row and test failed/denied writes.
- Check app-owner/private-read permissions from an anonymous visitor and a different authenticated visitor.
- Set the real `VITE_SITE_URL` before release for sitemap generation.
