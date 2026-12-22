# React/Vite migration parity report

> Historical migration report. For the subsequent 24-template delivery and the current 57-entry registry, see [TEMPLATE_DELIVERY.md](TEMPLATE_DELIVERY.md).

## Scope

16 non-canonical applications were moved onto `Boiler-plate`; Juno Park’s already-native nested site was promoted to its app root and its missing protected fonts restored from the canonical copy. All 27 registry entries now identify real React/Vite app roots. The other 9 already-native apps and `Boiler-plate` itself were not rewritten.

## Ported

- Native JSX page discovery, layouts, React 19, Vite, Tailwind, pnpm and standalone development.
- Protected entries, SDKs, adapter, tooling and hash manifests copied unchanged from the canonical scaffold.
- Original content/components/dictionaries/styles, local fonts and available image bytes. Native case-study pages in Juno remain intact.
- Path-based browser navigation replaces custom hash routers. `VITE_BASE` works at root and a nested deployment path.
- Source and website-bundle exporters are retained without weakened validation.
- Source document language/direction and head metadata are reapplied through site-owned layout components; source Google-font dependencies in four apps are now self-hosted Fontsource packages.

## Changed

- Authored TypeScript UI is now JS/JSX, under `src/site` with route entry components under `src/pages`; framework-owned entries are not wrapped or replaced.
- Draft carts, wishlists and language preferences can remain browser-local **preview state**, not server orders, accounts, paid enrollments or saved leads.
- Supported inquiries/newsletters use the delivered SDK and private-read canonical models. Failures are surfaced; local success fallbacks are removed.
- The scaffold tests assume an `inquiry` model and a `sample` image. These harmless declarations are retained as test fixtures even in apps that do not render them; no test/check/export script was changed.
- `csstype` is pinned to 3.1.3 in migrated apps to avoid upstream Framer Motion CSS typing conflicts without disabling type checks.

## Not ported / needs owner work

These are runtime ports, **not claims that every business flow is production-ready**. Unavailable states are included in affected UIs; the floating setup box added during the port has since been removed. No app has been deployed or assigned a new identity.

### car-parts-e-commerce-website

- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.

- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.

- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/cat-brakes.jpg`, `/images/cat-cooling.jpg`, `/images/cat-electrical.jpg`, `/images/cat-engine.jpg`, `/images/cat-filters.jpg`, `/images/cat-ignition.jpg`, `/images/cat-jacks.jpg`, `/images/cat-lighting.jpg`, `/images/cat-suspension.jpg`, `/images/facility.jpg`, `/images/hero.jpg`, `/images/jacks-shop.jpg`. Replace these with licensed bytes and keep the manifest keys.

### checkovara

- Local financial fallback/seed persistence is removed. The model is private to the app owner, not a verified multi-user sharing policy. The original staging export app ID in the registry is provenance only, not an injected destination identity.

- The old visitor route importing backoffice commerce/team APIs is replaced by guidance to the platform dashboard; inbox endpoints absent from the canonical SDK are not ported. `/admin`, `/admin/login` and `/notifications/inbox` remain explicit routes, but not a replacement staff console/inbox. Configure auth and push on Joorchin; validate real permissions and notification delivery.

### clothing-ecommerce-with-marketing-psychology

- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.

- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.

- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/campaign-hero.jpg`, `/images/p-cardigan.jpg`, `/images/p-linen-shirt.jpg`, `/images/p-merino-crew.jpg`, `/images/p-overcoat-1.jpg`, `/images/p-overcoat-3.jpg`, `/images/p-slip-dress.jpg`, `/images/p-tote.jpg`, `/images/p-trouser.jpg`. Replace these with licensed bytes and keep the manifest keys.

### coffee-with-kian-website

- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.

- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.

- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `images/beans-grid.jpg`, `images/beans.jpg`, `images/cafe.jpg`, `images/design.jpg`, `images/hero.jpg`, `images/machines.jpg`, `images/roastery.jpg`, `images/training.jpg`. Replace these with licensed bytes and keep the manifest keys.

### demo-repository

- The original source contained only a heading and no business features/backend to migrate.

### fitness-coach-website-development

- Configure the bookings plugin with real slots/resources and validate slot payload/timezone against the destination. Static program/result/testimonial copy is marketing content, not a substitute for failed API reads. Email/calendar automation is not implemented.

### gym-website-with-sdk-integration

- Source fictitious gym/content SDK functions and silent local lead queue are removed. Membership prices and training plans remain marketing copy, not paid entitlements. No gym billing plugin or server-side queue/automation is supplied.

### lotka-fresh-food-store

- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.

- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.

- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `images/cat-chicken.jpg`, `images/cat-fish.jpg`, `images/cat-meat.jpg`, `images/cat-salted.jpg`, `images/cat-shrimp.jpg`, `images/gallery-courier.jpg`, `images/gallery-kitchen.jpg`, `images/gallery-shop.jpg`, `images/hero-catch.jpg`. Replace these with licensed bytes and keep the manifest keys.

### morrow-and-moss

- Checkout/order creation/payment confirmation/tracking and product reviews are unavailable. Provision the `ecommerce` plugin, delivery/payment/tax/legal settings and real products/variants; map seed catalog identifiers to real plugin record IDs and replace the preview cart with plugin cart operations before enabling checkout. No seed price, discount, stock count or review is authoritative.

- Source catalog data is retained as marketing/demo content, not imported products or orders. The exact seed fields/content remain in `src/site/lib/{data,seed,catalog}.js` where applicable. Import does not create seed records or plugin settings.

### pulsefit-studio-website-design

- Source schedules/table times are not real plugin slot IDs. Reservation submission is unavailable instead of issuing fake confirmations or generic booking entities. Configure `bookings` resources, services, actual capacity/slots and map the selector to the delivered `bookSlot` API. No email/SMS/calendar invitation is sent.

### pulsefit-studio-website-design-2

- Source schedules/table times are not real plugin slot IDs. Reservation submission is unavailable instead of issuing fake confirmations or generic booking entities. Configure `bookings` resources, services, actual capacity/slots and map the selector to the delivered `bookSlot` API. No email/SMS/calendar invitation is sent.

### pulsefit-studio-website-design-3

- Source schedules/table times are not real plugin slot IDs. Reservation submission is unavailable instead of issuing fake confirmations or generic booking entities. Configure `bookings` resources, services, actual capacity/slots and map the selector to the delivered `bookSlot` API. No email/SMS/calendar invitation is sent.

### restaurant-website-design-brief

- Source schedules/table times are not real plugin slot IDs. Reservation submission is unavailable instead of issuing fake confirmations or generic booking entities. Configure `bookings` resources, services, actual capacity/slots and map the selector to the delivered `bookSlot` API. No email/SMS/calendar invitation is sent.

- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/hearth-chef.jpg`, `/images/hero-feast.jpg`. Replace these with licensed bytes and keep the manifest keys.

- Pre-existing external image/CDN URLs remain external references where present. Their availability and rights must be verified separately; sandbox browser tests block external hosts and do not prove those images load in production.

### restaurant-website-design-brief-2

- Source schedules/table times are not real plugin slot IDs. Reservation submission is unavailable instead of issuing fake confirmations or generic booking entities. Configure `bookings` resources, services, actual capacity/slots and map the selector to the delivered `bookSlot` API. No email/SMS/calendar invitation is sent.

- Missing source image files are represented by a clearly labeled neutral placeholder, not unrelated photos: `/images/hearth-chef.jpg`, `/images/hero-feast.jpg`. Replace these with licensed bytes and keep the manifest keys.

- Pre-existing external image/CDN URLs remain external references where present. Their availability and rights must be verified separately; sandbox browser tests block external hosts and do not prove those images load in production.

### skillforge-academy

- Course/path browsing is preserved. Enrollment, paid access, lesson playback/progress and certificates have no delivered course-plugin equivalent here and are not enabled. Local enrollment persistence and automatic seeded enrollments were removed. Build a real access/payment integration before enabling enrollment; course marketing data remains in `src/site/data`.

### versatile-project-management-app

- Private app-owner workspace only. Team cards are assignment metadata, not authentication or shared-account authority. Shared membership/invitations and identity switching require a designed role policy/auth UX. Sign in via the platform.

- Atomic project/task cascades, member/label cleanup, full reset, automatic activity logging and sample task/team seeding are not implemented. UI actions reject unsupported operations, rather than simulating them. Onboarding creates an empty workspace. Concurrent multi-record operations (column ordering/moves and project workflow creation) are not transactional; partial failures are not rolled back.

- No migration of existing PostgreSQL rows. Provision models through import, then verify all CRUD/relations/permissions against a real app before production use. The list loader requests up to 1000 rows per model; pagination beyond that is not implemented.

### juno-park

- Existing native contact integration still requires a configured app and real persistence/permission checks. Remote references in source content are not new asset licenses.

## Verification

See `MIGRATION_REPORT.md` for actual commands/results, artifact paths and limits. Hosted acceptance remains outstanding.
