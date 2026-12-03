# Tara Ledger Advisors / مشاوران مالی تارا

Native bilingual EN/FA `accounting-firm` template (professional services — accounting & bookkeeping), based on `Boiler-plate`.

## Features

- Service cards (bookkeeping, tax, advisory) with bilingual search and category filter.
- Sample monthly packages with locale-formatted USD prices, engagement process, sample team profiles and an FAQ.
- Introductory-call request form backed by the private `engagementrequest` model (client type and preferred call date).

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

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. Requests are introductory-call requests, not booked meetings or engagements. Content is general and is not tax or accounting advice; advice is given only under a signed engagement letter. The form asks visitors not to send tax IDs, bank details or documents.

All service cards, team profiles, packages, prices and business details are clearly labeled demo content. Replace them with verified information in `src/site/config.json` before publishing. Illustrations are original procedural geometric artwork, not photos. Images are declared in `joorchin/assets.json` and accessed through `image()`.

EN/FA dictionaries are site-owned, language selection persists per template, and document language/direction plus scoped RTL styles (`src/site/template.css`, `src/site/professional.css`) switch together. Demo amounts and step numbers are localized. Visitor-authored live records are not machine-translated.

## Acceptance checks

- Toggle English/فارسی in both header and footer; reload, and inspect RTL at mobile widths.
- Search and filter services; use "Ask about this" to preselect the service in the form; open each FAQ item.
- Verify that no app identity means no API writes. Use a configured destination to exercise authorized persistence, denied permissions, expired sessions and network failures.
- Verify real records in Joorchin after writes. Never infer successful server integration from a standalone preview.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered SDKs are unchanged.
