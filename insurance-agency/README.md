# Harbor Lane Insurance / کارگزاری بیمه لنگرگاه

Native bilingual EN/FA `insurance-agency` template (professional services — independent insurance agency), based on `Boiler-plate`.

## Features

- Coverage cards (home & renters, auto, small business) with bilingual search and category filter.
- Question-to-policy process, sample agent profiles and an FAQ covering quotes, sensitive data and claims.
- Coverage-review request form backed by the private `coveragerequest` model (city/region and ideal coverage start date).

## Run and validate

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

## Integration and data boundaries

No plugin or separate backend required. Records are provisioned from `joorchin/models.json`; no demo records are imported.

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. A coverage-review request is not a quote, binder, application or policy change, and never starts, changes or cancels coverage. No premiums are shown. The form asks visitors not to send policy numbers, ID numbers, licence numbers, payment or medical information; claims go to the carrier first. Replace sample content with verified licence numbers, carrier appointments and required disclosures before publishing.

All service cards, team profiles, packages, prices and business details are clearly labeled demo content. Replace them with verified information in `src/site/config.json` before publishing. Illustrations are original procedural geometric artwork, not photos. Images are declared in `joorchin/assets.json` and accessed through `image()`.

EN/FA dictionaries are site-owned, language selection persists per template, and document language/direction plus scoped RTL styles (`src/site/template.css`, `src/site/professional.css`) switch together. Demo amounts and step numbers are localized. Visitor-authored live records are not machine-translated.

## Acceptance checks

- Toggle English/فارسی in both header and footer; reload, and inspect RTL at mobile widths.
- Search and filter services; use "Ask about this" to preselect the service in the form; open each FAQ item.
- Verify that no app identity means no API writes. Use a configured destination to exercise authorized persistence, denied permissions, expired sessions and network failures.
- Verify real records in Joorchin after writes. Never infer successful server integration from a standalone preview.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered SDKs are unchanged.
