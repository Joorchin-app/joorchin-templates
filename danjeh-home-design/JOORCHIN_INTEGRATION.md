# Destination setup

No plugin or separate backend required. Records are provisioned from `joorchin/models.json`; no demo records are imported.

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. Consultation and curtain-measurement requests are requests, not confirmed bookings.

Model names: `consult_request`.

Fields submitted by the consultation form and the curtain measurement modal:

- `name` — visitor name (required)
- `phone` — visitor phone (required)
- `kind` — request kind: architecture consultation, interior design, renovation, design & build, bespoke curtains, or the curtain measurement request (required)
- `subject` / `location` / `area` — optional project context
- `message` — visitor description (required for consultations)
- `language` — the selected form language (`fa` | `en`), required
- `consent` — visitor consent, required

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.
