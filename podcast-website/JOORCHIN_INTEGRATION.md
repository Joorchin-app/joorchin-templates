# Destination setup

No plugin or separate backend required. Records are provisioned from `joorchin/models.json`; no demo records are imported.

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. Dates and packages are requests, not confirmed bookings. Newsletter preference storage is not email delivery.

Model names: `contact`.

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.

Publisher setup: populate `subscribeLinks[].url` and `cards[].audioUrl` in `src/site/config.json` with verified HTTPS URLs. Configured audio renders a native accessible player; unconfigured links remain disabled.
