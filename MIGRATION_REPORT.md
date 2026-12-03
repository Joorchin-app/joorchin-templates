# Native React + Vite migration report

> Historical migration report. For the subsequent 24-template delivery and the current 55-entry registry, see [TEMPLATE_DELIVERY.md](TEMPLATE_DELIVERY.md).

## Result

**Framework migration complete; business-flow integration gaps remain open.**

- Ported 16 non-canonical apps to the native `Boiler-plate` runtime.
- Promoted Juno Park’s existing native `joorchin-site` into `juno-park`, removed its competing preview runtime, and restored missing canonical fonts.
- Corrected stale registry paths/framework labels. All **27 registered app roots** now validate as native React/Vite projects.
- Left `Boiler-plate` itself and the other 9 already-native apps unchanged.

Every changed app uses the canonical React/Vite entry points, JSX page discovery, visitor SDK, protected hash manifest, pnpm lockfile, standalone adapter, checks and exporters. Source UI/content/styles/dictionaries remain in site-owned files; source document metadata and direction are restored without modifying protected HTML. Fonts formerly loaded from source Google CSS links are self-hosted in the affected apps.

See [PORT_INVENTORY.md](PORT_INVENTORY.md) for source routes/data/assets and [PARITY.md](PARITY.md) for the full changed/not-ported lists. Each changed app also includes its own inventory, parity report, README and integration notes.

## Verification actually run

| Check | Result |
| --- | --- |
| `node scripts/check-templates.mjs` | 27/27 pass: registry, canonical protected hashes, runtime, models and local assets |
| `node --test tests/template-migrations.test.mjs` | 8/8 pass, including missing-identity and rejected-write regressions |
| `pnpm install --frozen-lockfile --ignore-scripts` | Pass in all 17 changed roots |
| `pnpm test` | 12/12 unchanged scaffold tests per changed root: 204 tests pass |
| `VITE_BASE=/app/test-app/ pnpm build` | Pass in all 17 roots, including canonical compatibility and type checks |
| `pnpm export:joorchin <output>` | 17/17 pass; exporters independently build at `/` and `/app/joorchin-compat/` |
| `pnpm export:bundle <output>` | 17/17 pass; independently rebuild/validate source and produce website bundles |
| Chromium desktop/mobile smoke | 74 discovered routes at each viewport; awaited non-empty renders, no uncaught JS/render errors |
| Home-page local image checks | No broken local image references in the 17 changed apps |
| Negative newsletter interaction | Missing identity displays setup error, not a successful subscription |
| Archive inspection | Website mode, source checksums, lockfiles, no dependencies/credentials/records included |
| `git diff --check` | Pass |

Browser viewports: 1440×1000 and 390×844; reduced-motion enabled. Tests ran without a destination identity. Dynamic parameter routes were smoke-tested with an example value (often a legitimate not-found state), not with provisioned production records. External hosts were blocked during browser checks; remote image availability is **not** established. Private workspace screens correctly need app setup and authorization. These are structural/render checks, not hosted business-flow acceptance.

Builds warn that `VITE_SITE_URL` is unset, so a sitemap is not emitted. Configure the real public origin before release.

## Important remaining gaps

- **Commerce:** seed catalogs and browser-local draft carts are previews. Checkout, real orders/payment confirmation/tracking and reviews remain unavailable until ecommerce products/variants, plugin cart operations, catalog ID mapping, payment/delivery/tax/legal settings are integrated. No local order/payment simulator is treated as success.
- **Reservations:** restaurant and PulseFit source schedules are not real plugin slots. Submissions are unavailable until resources/services/slots/capacity are provisioned and mapped. The coach app has delivered bookings SDK adapters but still needs destination setup and live acceptance.
- **Learning:** course/path browsing is ported; enrollment, paid access, lesson progress and certificates need a real access integration. Local simulated enrollments were removed.
- **Project management:** Next/PostgreSQL/Drizzle are removed; browser loaders and private app-owner models support common workspace CRUD. Shared team authority, identity switching, automatic activity logging, sample seeding, atomic cascade deletion/reset and transactional multi-record writes are not implemented. Unsupported actions reject explicitly. Lists currently request up to 1000 rows/model.
- **Checkovara:** real SDK cheque CRUD replaces local financial fallback. The old visitor backoffice console and unavailable notifications-inbox API are not carried over as staff authority. Its registry app ID remains provenance for a staging export, not a new destination identity.
- **Images:** 42 referenced image files were absent in the source checkout across six apps. They use labeled neutral placeholders; exact filenames are listed in `PARITY.md`. Existing external image references still need availability/licensing review.
- **Hosted acceptance:** no app was imported/deployed and no real rows, charges, OTP messages, invitations or notifications were created/tested. Verify destination asset ingestion, plugin settings, permissions, valid-record routes, RTL, mobile navigation and each supported form against a confirmed app before publishing.

## Source and website-bundle artifacts

The following are actual exported `.tar.gz` files, not raw ZIPs. Generated archives/screenshots are under gitignored `artifacts/` to keep them out of the code patch. They can be regenerated using each app’s unchanged exporters. [Artifact index](artifacts/INDEX.md), [SHA-256 checksums](artifacts/exports.json), [verification results](artifacts/verification.json), [browser results](artifacts/browser-results.json).

| Changed app | Source archive | Website bundle |
| --- | --- | --- |
| [car-parts-e-commerce-website](car-parts-e-commerce-website/) | [Source](artifacts/car-parts-e-commerce-website/joorchin-source.tar.gz) | [Bundle](artifacts/car-parts-e-commerce-website/joorchin-app.tar.gz) |
| [checkovara](checkovara/) | [Source](artifacts/checkovara/joorchin-source.tar.gz) | [Bundle](artifacts/checkovara/joorchin-app.tar.gz) |
| [clothing-ecommerce-with-marketing-psychology](clothing-ecommerce-with-marketing-psychology/) | [Source](artifacts/clothing-ecommerce-with-marketing-psychology/joorchin-source.tar.gz) | [Bundle](artifacts/clothing-ecommerce-with-marketing-psychology/joorchin-app.tar.gz) |
| [coffee-with-kian-website](coffee-with-kian-website/) | [Source](artifacts/coffee-with-kian-website/joorchin-source.tar.gz) | [Bundle](artifacts/coffee-with-kian-website/joorchin-app.tar.gz) |
| [demo-repository](demo-repository/) | [Source](artifacts/demo-repository/joorchin-source.tar.gz) | [Bundle](artifacts/demo-repository/joorchin-app.tar.gz) |
| [fitness-coach-website-development](fitness-coach-website-development/) | [Source](artifacts/fitness-coach-website-development/joorchin-source.tar.gz) | [Bundle](artifacts/fitness-coach-website-development/joorchin-app.tar.gz) |
| [gym-website-with-sdk-integration](gym-website-with-sdk-integration/) | [Source](artifacts/gym-website-with-sdk-integration/joorchin-source.tar.gz) | [Bundle](artifacts/gym-website-with-sdk-integration/joorchin-app.tar.gz) |
| [lotka-fresh-food-store](lotka-fresh-food-store/) | [Source](artifacts/lotka-fresh-food-store/joorchin-source.tar.gz) | [Bundle](artifacts/lotka-fresh-food-store/joorchin-app.tar.gz) |
| [morrow-and-moss](morrow-and-moss/) | [Source](artifacts/morrow-and-moss/joorchin-source.tar.gz) | [Bundle](artifacts/morrow-and-moss/joorchin-app.tar.gz) |
| [pulsefit-studio-website-design](pulsefit-studio-website-design/) | [Source](artifacts/pulsefit-studio-website-design/joorchin-source.tar.gz) | [Bundle](artifacts/pulsefit-studio-website-design/joorchin-app.tar.gz) |
| [pulsefit-studio-website-design-2](pulsefit-studio-website-design-2/) | [Source](artifacts/pulsefit-studio-website-design-2/joorchin-source.tar.gz) | [Bundle](artifacts/pulsefit-studio-website-design-2/joorchin-app.tar.gz) |
| [pulsefit-studio-website-design-3](pulsefit-studio-website-design-3/) | [Source](artifacts/pulsefit-studio-website-design-3/joorchin-source.tar.gz) | [Bundle](artifacts/pulsefit-studio-website-design-3/joorchin-app.tar.gz) |
| [restaurant-website-design-brief](restaurant-website-design-brief/) | [Source](artifacts/restaurant-website-design-brief/joorchin-source.tar.gz) | [Bundle](artifacts/restaurant-website-design-brief/joorchin-app.tar.gz) |
| [restaurant-website-design-brief-2](restaurant-website-design-brief-2/) | [Source](artifacts/restaurant-website-design-brief-2/joorchin-source.tar.gz) | [Bundle](artifacts/restaurant-website-design-brief-2/joorchin-app.tar.gz) |
| [skillforge-academy](skillforge-academy/) | [Source](artifacts/skillforge-academy/joorchin-source.tar.gz) | [Bundle](artifacts/skillforge-academy/joorchin-app.tar.gz) |
| [versatile-project-management-app](versatile-project-management-app/) | [Source](artifacts/versatile-project-management-app/joorchin-source.tar.gz) | [Bundle](artifacts/versatile-project-management-app/joorchin-app.tar.gz) |
| [juno-park](juno-park/) | [Source](artifacts/juno-park/joorchin-source.tar.gz) | [Bundle](artifacts/juno-park/joorchin-app.tar.gz) |

## Run an app

```sh
cd <template>
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
```

All `VITE_*` values are public. Use only a confirmed destination identity; do not insert service tokens. The unchanged standalone adapter can proxy `/api/v1` with `JOORCHIN_LOCAL_API_URL` during local development. Import/export success does not provision plugins, seed rows or credentials.
