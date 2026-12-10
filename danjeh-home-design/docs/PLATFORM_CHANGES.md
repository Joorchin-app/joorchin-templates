# Platform changes generated sites should know about

This repository builds sites **outside** Joorchin that are then deployed **on**
Joorchin. The hosted platform keeps moving, so a site built from a stale copy of
this scaffold can pass every local check and still behave differently once
imported. Read this file before starting a site, and again before delivering one.

Each entry says what changed on the platform, what a generated site should do
about it, and which files here are affected. Newest first.

## How to stay current

1. Compare `joorchin/contracts/native-scaffold.json` (`sourceCommit`,
   `generatedSiteVersion`) with the platform you deploy to. A mismatch means the
   scaffold is behind.
2. Read the entries below dated after your scaffold's refresh.
3. Maintainers refresh the scaffold with
   `bun scripts/export-native-starter.ts /path/to/Boiler-plate` from the Joorchin monorepo,
   regenerate the public schemas, then install, test, build and export. The
   plugin snapshot in `joorchin/contracts/plugin-catalog.json` is updated in the
   same pass; the server stays authoritative.
4. When a Joorchin change affects generated sites (new or changed plugin, SDK
   surface, route, contract or required step), add an entry here in the same
   change, so this repository does not drift.

## 2026-12: Local tooling and stricter site checks

- `node scripts/dev-mock.mjs`: in-memory mock of the model and forms APIs behind `pnpm dev` (staff code 123456). Not a substitute for a Joorchin preview.
- `pnpm test` renders every authored page's first frame (`scripts/check-routes.mjs`) and typechecks `examples/`.
- `pnpm build` also fails on hard-coded contact data, undefined CSS variables, unknown or unused models, back-office imports outside the dashboard, unindexed `sortOrder`, and unfilled `TODO(agent)` markers in `JOORCHIN_INTEGRATION.md` and `DESIGN.md` (`scripts/site-lint.mjs`, local only; Joorchin's importer does not run it).
- New guides: `docs/BRIEF_TYPES.md`, `docs/QUALITY.md`, `examples/dashboard/`, `DESIGN.md`.

## 2026-12: SDK wiring enforced; every plugin client ships here

External builders were producing sites that were not connected to the SDK: hand-written
`src/api/*` clients, raw `/api/v1` calls, `@joorchin/client-sdk` mixed into native sites,
data kept in `localStorage`, and plugin imports that could not resolve before import.

- **Every catalog plugin client** (`src/api/plugins/*.js` + `.d.ts`) is now shipped and typechecked
  here. Declare only what the brief needs in `joorchin/plugins.json`; importing an undeclared plugin fails.
- **Validator (local and server):** rejects new files under `src/api/`, `/api/v1` literals and
  `VITE_APP_ID` reads in authored code, `@joorchin/client-sdk` in native sites, and declared
  models/plugins that no authored page imports through `@/api/*`.
- **Docs:** `AGENTS.md` is the single contract; `docs/SDK_GUIDE.md` has the patterns; `examples/` is typechecked by `pnpm test`.

## 2026-12: Contact info plugin (`contact-info`)

Joorchin issue 879. Before this, every page repeated its own social links,
phone, email and address, so a footer, a contact page and an about page could
disagree and the owner had to edit code to fix them.

- **New plugin id:** `contact-info`. Declare it in `joorchin/plugins.json` when the
  site shows any contact or social datum.
- **Model shape (joorchin issue 880):** each channel is one flat record: `kind`,
  `value`, optional `label`, `lat`/`lng`/`postalCode` (address), `url` (custom),
  and a boolean per place (`inHeader`, `inFooter`, `inContact`, `inAbout`,
  `floating`; footer and contact default on). The bundle still returns
  `placements` and `data` per channel.
- **Auto-installed:** every site created on Joorchin now gets `contact-info`, and
  channels found in the brief text (social profile URLs, emails, Iranian phone
  numbers) are seeded on install. Imported sites still declare it in
  `joorchin/plugins.json`.
- **Component:** install writes `src/components/ContactLinks.jsx`
  (`<ContactLinks placement="footer" showLabels />`). Use and restyle it instead
  of writing per-page link lists.
- **One source:** a single model holds every channel (Instagram, Telegram,
  WhatsApp, SMS, phone, email, address, postal code, map, hours, website, custom).
  All pages read it through `@/api/plugins/contact-info`
  (`useContactInfo`, `getContactInfo`, `getContactChannels`, `getContactChannel`).
- **Do not hard-code** contact data or fabricate placeholders. Owners enter the
  values in Joorchin after import; the plugin starts empty.
- **Caching:** the server keeps the bundle for a week and purges it on every
  owner edit; the browser revalidates by ETag after 60 seconds. Sites must not
  layer their own cache on top.
- **Safe links:** `href` is built server-side from an allowlist of schemes. Use
  it as given; do not rebuild links from `value`.
- **Docs:** see "Contact and social links" in `docs/REPOSITORY_CONTRACT.md`.
- **Standalone dev:** the client file is written on plugin install, so it is not
  in this scaffold. For local work, guard the import or stub the data; do not
  commit a copy of the client.
- **Availability:** this ships with the Joorchin platform change for issue 879.
  Until that is deployed to your target, the id is unknown to import and is
  rejected, so confirm the target first.
