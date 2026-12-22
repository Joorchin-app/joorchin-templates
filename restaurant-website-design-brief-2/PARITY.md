# restaurant-website-design-brief-2 — parity

## Ported
- Original pages, components, content, styles and available assets.
- Canonical SDK, build, pnpm lockfile, protected scaffold, source and bundle exporters.

## Changed
- Source document language/direction and head metadata are restored by `src/components/PortSiteMetadata.jsx`, without editing protected `index.html`. Fonts formerly requested from Google CSS in the source head are self-hosted where applicable.
- Moved the source runtime to canonical native React/Vite; see root `PARITY.md`.
- The floating «Template setup / راه‌اندازی قالب» box added during the port is removed, along with any preview warning it carried. The gaps listed below still apply.

## Not ported / setup gaps
- Source schedules/table times are not real plugin slot IDs. Reservation submission is unavailable instead of issuing fake confirmations or generic booking entities. Configure `bookings` resources, services, actual capacity/slots and map the selector to the delivered `bookSlot` API. No email/SMS/calendar invitation is sent.
- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/hearth-chef.jpg`, `/images/hero-feast.jpg`. Replace these with licensed bytes and keep the manifest keys.
- Pre-existing external image/CDN URLs remain external references where present. Their availability and rights must be verified separately; sandbox browser tests block external hosts and do not prove those images load in production.

## Required acceptance
- Import into a confirmed website app; verify real identity and asset provisioning.
- Check every route at mobile/desktop widths, RTL/English switching and browser navigation under the real deployment base.
- With an unconfigured app or denied permissions, ensure no writes occur and no successful submission/charge is claimed.
- In a configured app, submit each supported form, verify the actual saved row and test failed/denied writes.
- Check app-owner/private-read permissions from an anonymous visitor and a different authenticated visitor.
- Set the real `VITE_SITE_URL` before release for sitemap generation.
