# Destination setup

No plugin or separate backend required. Records are provisioned from `joorchin/models.json`; no demo records are imported.

The owner can explicitly load live private data, then create, edit and delete records. No access is granted by assignment labels. Demo mode keeps edits in React memory only; live failures never fall back to demo data. Dependent records must be removed or reassigned before deletion. Live views load at most 1000 records per model, and summaries cover that subset. Scheduling validates duplicate loaded requests but is not an atomic booking engine.

Model names: `service`, `slot`, `appointment`.

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.
