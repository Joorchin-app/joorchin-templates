# Danjeh Home / دانژه هوم

Native bilingual EN/FA `danjeh-home-design` template, based on `Boiler-plate`. A Persian-first architecture and interior-design studio site for Lahijan, Gilan: portfolio, architecture services, bespoke curtain boutique, about, contact and a consultation request flow.

## Run and validate

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

In Arena previews, start the dev server with
`__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=.e2b.app` so the proxy host is accepted.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, studio intro, featured portfolio, services, timeline, curtains preview, Instagram, CTA |
| `/projects` | Portfolio with bilingual category filters and search |
| `/projects/[id]` | Project detail — gallery with lightbox, specs, materials, progress stages |
| `/services` | Architecture services catalog with per-service consultation requests |
| `/curtains` | Bespoke curtain boutique — collection filters, fabric samples, measurement path |
| `/curtains/[id]` | Curtain detail — fabric/opacity/color, rough size calculator, order request |
| `/about` | Studio story, philosophy, working method, team |
| `/contact` | Studio contact details and the full consultation form |

## Integration and data boundaries

No plugin or separate backend required. Records are provisioned from `joorchin/models.json` (`consult_request`, public create only); no demo records are imported.

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. Consultation requests are requests, not confirmed bookings.

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.

Project portfolio, fabric details, team profiles and Instagram showcase are clearly labeled sample content that shows the structure; replace them with the studio's verified assets in `src/site/data.js` and `joorchin/assets.json` before publishing. Images are declared in `joorchin/assets.json` and accessed through `image()` — never raw paths.

EN/FA dictionaries are site-owned (`src/locales/en.json` + `fa.json`); the default language is Persian with `dir="rtl"`. Language selection persists per template, and document language/direction switch together. Visitor-authored live records are not machine-translated.

## Acceptance checks

- Toggle English/فارسی in the header; reload, and inspect RTL at mobile widths.
- Open every route, including detail routes directly by URL.
- Verify that no app identity means no API writes. Use a configured destination to exercise authorized persistence, denied permissions, expired sessions and network failures.
- Verify real records in Joorchin after writes. Never infer successful server integration from a standalone preview.
- The original `danjeh-home-design` carried an admin/content-management panel; it is not a portable visitor surface and is intentionally not part of this template.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered SDKs are unchanged.
