# Open Frequency / موج آزاد

Native bilingual EN/FA `podcast-website` template, based on `Boiler-plate`.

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

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. Dates and packages are requests, not confirmed bookings. Newsletter preference storage is not email delivery.

All editorial cards, staff profiles, prices, dates and business details are clearly labeled demo content. Replace them with verified information in `src/site/config.json` before publishing. Illustrations are original procedural geometric artwork, not photos. Images are declared in `joorchin/assets.json` and accessed through `image()`.

EN/FA dictionaries are site-owned, language selection persists per template, and document language/direction plus scoped RTL styles switch together. Demo amounts, counts and dates are localized. Visitor-authored live records are not machine-translated.

## Acceptance checks

- Toggle English/فارسی in both header and footer; reload, and inspect RTL at mobile widths.
- Search and filter content; open available detail/profile routes directly and from cards.
- Verify that no app identity means no API writes. Use a configured destination to exercise authorized persistence, denied permissions, expired sessions and network failures.
- Verify real records in Joorchin after writes. Never infer successful server integration from a standalone preview.
- Configure an authorized owner session through the destination platform before using private live data; this template does not provide an authentication screen.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered SDKs are unchanged.

Publisher setup: populate `subscribeLinks[].url` and `cards[].audioUrl` in `src/site/config.json` with verified HTTPS URLs. Configured audio renders a native accessible player; unconfigured links remain disabled.
