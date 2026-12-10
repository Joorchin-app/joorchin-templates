---
name: port-to-joorchin
description: Port an existing repository (Next.js, Nuxt, CRA, Vite, Astro, plain HTML, anything with a server or database) onto this Joorchin native scaffold. Use when asked to port, migrate, convert or import another codebase into this project, or to deliver an outside app as a Joorchin site.
---

Read `docs/PORTING.md` in full and follow it. It is the single source for the procedure; do not work from memory of it.

Short form: inventory the source (write `PORT_INVENTORY.md`), classify each route, table and server action as page, model, plugin or gap, rebuild only in `src/pages`, components, `joorchin/models.json` and `joorchin/assets.json`, never carry over the source framework, ORM or API routes, never edit protected platform files, run the verification commands, and deliver the exported archives with a Parity report (ported, changed, not ported).
