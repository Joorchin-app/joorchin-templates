# Milemark integration

## Runtime and identity

Native React/Vite website using the canonical scaffold without protected file
changes. The only visitor write is `createEntity('servicerequest', payload)` via
`@/api/joorchin`. No plugins, staff SDKs, custom server or external database.

`VITE_APP_ID` is public platform-injected identity, not a credential. Without a
nonblank identity, the submit button and the underlying write path are disabled.
For local Core integration use `JOORCHIN_LOCAL_API_URL` to proxy relative `/api/v1`
requests; never put a private token or browser-facing localhost URL in source.

## Model and privacy

`joorchin/models.json` provisions `servicerequest`, with bilingual owner labels.
Fields: `name`, `phone`, `vehicle`, `service` (maintenance/brakes/diagnostics/tires),
`preferredDate` (Gregorian YYYY-MM-DD), `preferredTime` (requested window), `note`
(optional), and `language` (en/fa). All except `note` are required.

Public callers may create; read/update/delete audiences are empty. Contact data
must never be publicly listed. Configure authorized staff access in Joorchin's
owner UI. This template has no staff dashboard, public repair lookup, reservation
inventory, notifications or payments. Browser validation is UX, not a substitute
for destination schema validation, abuse controls and staff review.

The form only shows saved status after the SDK resolves. HTTP/network/permission
failures preserve input and show a retry message; there is no local fallback.
Saved does not mean confirmed: a staff member must contact the visitor, check
availability, inspect the vehicle and agree a quote. Requested windows are not
server-enforced appointments.

## Assets and language

`public/images/workshop.webp` is an AI-generated demo image declared as `workshop`
in `joorchin/assets.json` and resolved through `image('workshop')`. Import assigns
real asset mappings; none are fabricated. English/Farsi copy lives in Home.jsx.
Only `milemark-language` is kept in localStorage. Dates use an ISO wire format;
the browser-local date control and localized time-window labels serve the UI.

## Acceptance

- At `/` and `/app/joorchin-compat/`, inspect desktop and narrow mobile layouts.
- Toggle EN/فا in both header and footer; reload to verify persistence, document
  lang/dir, RTL icons, localized sample prices and arrival-window labels.
- Service CTA preselects that service and focuses the request form.
- Unconfigured preview cannot write, including programmatic submit.
- Empty/whitespace fields, invalid phone, impossible/past dates and unknown
  services/windows/languages fail before writing.
- With a real destination app, submit once, verify the record and language in
  the owner UI, and confirm that anonymous users cannot read it.
- Simulate permission/network errors: no saved state, no input loss, retry possible.
- Do not describe repair steps as real status or a saved inquiry as a booked slot.

Run `pnpm test`, `pnpm build`, `pnpm export:joorchin`, `pnpm export:bundle`, then
repository-wide registry and migration checks. Import and real persistence remain
manual destination-environment acceptance steps.
