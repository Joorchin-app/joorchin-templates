# Working in this repository

Use [Boiler-plate/START_HERE.md](Boiler-plate/START_HERE.md) for native website generation and [Boiler-plate/AGENTS.md](Boiler-plate/AGENTS.md) for the application rules.

- **New template** — Start from a clean copy of `Boiler-plate/` in the requested new folder. Exclude `node_modules`, build output, exports and `starters/`. Register the new path in `templates.json`. Keep the canonical starter free of site-specific content.
- **Existing template** — Match the requested path in `templates.json`, then read its own instructions and package scripts. Work only in that folder. Ask which template to edit if the target is ambiguous. A null app ID is unmapped. Verify the destination environment before using any ID, including Checkovara's staging ID.
- **Starter maintenance** — Work in `Boiler-plate/` and the shared checks and guidance. Follow [the release procedure](Boiler-plate/docs/PLATFORM_CHANGES.md). A starter refresh leaves existing copies on their prior revisions. Migrate those separately with the [native migration guide](NATIVE_MIGRATION.md). Run the dry run first, resolve conflicts explicitly and keep existing runtimes unless a restoration is authorized.

Run application commands from the selected folder. Check the target revision before editing. Report the local checks, target compatibility and hosted verification separately. Never copy customer data, credentials or runtime configuration into a template.
