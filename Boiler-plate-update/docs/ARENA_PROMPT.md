# Prompt for an external builder

Select the new native application folder first. Give the builder this task.

> Build [BRIEF] in this native Joorchin website. Follow START_HERE.md and AGENTS.md from this folder. Run release preflight before editing. Report the expected and actual revisions and stop on a mismatch. If the deployment target is unavailable, state which checks remain unverified.
>
> Plan owner-editable data, permissions, plugins and managed images before building the pages. Complete DESIGN.md. Use the delivered `@/api/*` SDK (do NOT install `@joorchin/client-sdk` on native websites) and existing platform entry points. Never use `permissions.create.public: true` for anonymous writes — verify which plugins (`forms`, `bookings`, `auth`, `contact-info`) are enabled/installed on the target app before choosing one. Probe real plugin endpoints (`/plugins/contact-info`, `/plugins/bookings/availability`), never `/setup/public` alone. Provide an owner dashboard for custom editable models. Follow docs/QUALITY.md and exercise the primary journeys.
>
> Complete JOORCHIN_INTEGRATION.md with actual results and outstanding setup. Run the verification and export steps in START_HERE.md. Report local checks, target compatibility and hosted verification separately. Include failures, pending checks and the paths of successful exports.