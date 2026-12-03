# Daily Ritual / آیین روزانه

Native bilingual EN/FA `wellness-supplements-store` template, based on `Boiler-plate`.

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

Requires the Joorchin `ecommerce` plugin for live products and server-cart actions. No generic commerce models are declared. Checkout/payment is deliberately unavailable. Product records, variants and authentication require destination configuration.

The demo bag is local to this browser and separate from the server cart. Sample prices use USD. Live product data never falls back to demo products on failure. The server owns commerce prices and totals; the client never submits them.

All editorial cards, staff profiles, prices, dates and business details are clearly labeled demo content. Replace them with verified information in `src/site/config.json` before publishing. Illustrations are original procedural geometric artwork, not photos. Images are declared in `joorchin/assets.json` and accessed through `image()`.

EN/FA dictionaries are site-owned, language selection persists per template, and document language/direction plus scoped RTL styles switch together. Demo amounts, counts and dates are localized. Visitor-authored live records are not machine-translated.

## Acceptance checks

- Toggle English/فارسی in both header and footer; reload, and inspect RTL at mobile widths.
- Search and filter content; open available detail/profile routes directly and from cards.
- Verify that no app identity means no API writes. Use a configured destination to exercise authorized persistence, denied permissions, expired sessions and network failures.
- Verify real records in Joorchin after writes. Never infer successful server integration from a standalone preview.
- Configure an authorized owner session through the destination platform before using private live data; this template does not provide an authentication screen.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered SDKs are unchanged.
