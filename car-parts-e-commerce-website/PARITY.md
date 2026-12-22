# car-parts-e-commerce-website — parity

## Ported
- Original pages, components, content, styles and available assets.
- Canonical SDK, build, pnpm lockfile, protected scaffold, source and bundle exporters.
- Supported contact/newsletter forms use private-read `inquiry` / `subscriber` models. Lotka customer OTP uses the delivered auth plugin instead of local codes.

## Changed
- Source document language/direction and head metadata are restored by `src/components/PortSiteMetadata.jsx`, without editing protected `index.html`. Fonts formerly requested from Google CSS in the source head are self-hosted where applicable.
- Moved the source runtime to canonical native React/Vite; see root `PARITY.md`.
- The floating «Template setup / راه‌اندازی قالب» box added during the port is removed, along with any preview warning it carried. The gaps listed below still apply.

## Not ported / setup gaps
- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.
- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.
- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/cat-brakes.jpg`, `/images/cat-cooling.jpg`, `/images/cat-electrical.jpg`, `/images/cat-engine.jpg`, `/images/cat-filters.jpg`, `/images/cat-ignition.jpg`, `/images/cat-jacks.jpg`, `/images/cat-lighting.jpg`, `/images/cat-suspension.jpg`, `/images/facility.jpg`, `/images/hero.jpg`, `/images/jacks-shop.jpg`. Replace these with licensed bytes and keep the manifest keys.

## Required acceptance
- Import into a confirmed website app; verify real identity and asset provisioning.
- Check every route at mobile/desktop widths, RTL/English switching and browser navigation under the real deployment base.
- With an unconfigured app or denied permissions, ensure no writes occur and no successful submission/charge is claimed.
- In a configured app, submit each supported form, verify the actual saved row and test failed/denied writes.
- Check app-owner/private-read permissions from an anonymous visitor and a different authenticated visitor.
- Set the real `VITE_SITE_URL` before release for sitemap generation.
