# Destination setup

No plugin or separate backend required. Records are provisioned from `joorchin/models.json`; no demo records are imported.

Public forms are disabled without app identity, require consent, record the selected language and acknowledge only SDK-persisted rows. Contact details are create-only for visitors; reads, updates and deletes are denied. A coverage-review request is not a quote, binder, application or policy change, and never starts, changes or cancels coverage. No premiums are shown. The form asks visitors not to send policy numbers, ID numbers, licence numbers, payment or medical information; claims go to the carrier first. Replace sample content with verified licence numbers, carrier appointments and required disclosures before publishing.

Model names: `coveragerequest`.

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.
