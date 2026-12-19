# Joorchin templates

> **📌 Start with [TODO.md](TODO.md)** — useful apps to build next, categories of sites not
> covered yet, and the standing rule that every template must be based on
> [Boiler-plate](./Boiler-plate/).

For new native websites, follow [START_HERE.md](Boiler-plate/START_HERE.md) and [the agent rules](Boiler-plate/AGENTS.md). Use `templates.json` to locate existing applications. See [TEMPLATE_DELIVERY.md](TEMPLATE_DELIVERY.md) for historical delivery results.

Check the selected application's revision against the destination before importing into a Website app. A starter refresh leaves existing copies on their prior revisions. Use the [migration guide](NATIVE_MIGRATION.md) to review drift, update eligible copies and check the per-template results. The [starter workflow](.github/workflows/native-starter.yml) validates only the boilerplate.

## UI/UX agent skills

Design skills live in [`.agents/skills/`](.agents/skills/) (also exposed at `.claude/skills/`). Use them when building or polishing any template; `Boiler-plate/AGENTS.md` conventions still take precedence.

| Skill | Use for |
| --- | --- |
| [impeccable](.agents/skills/impeccable/) | Design, critique, audit, polish, harden and adapt any frontend interface (layout, type, color, motion, UX copy, a11y) |
| [ui-ux-pro-max](.agents/skills/ui-ux-pro-max/) | Searchable UI/UX knowledge base: styles, palettes, font pairings, charts, UX guidelines per product type |
| [design-taste-frontend](.agents/skills/design-taste-frontend/) | Anti-slop direction for landing pages and redesigns |
| [high-end-visual-design](.agents/skills/high-end-visual-design/) | Agency-grade fonts, spacing, shadows, cards and animation |
| [minimalist-ui](.agents/skills/minimalist-ui/) | Clean editorial interfaces, warm monochrome, flat bento grids |
| [apple-design](.agents/skills/apple-design/) | Fluid, physical, gesture-driven interaction and typography |
| [emil-design-eng](.agents/skills/emil-design-eng/) | Interaction polish and the invisible details of great components |
| [animate](.agents/skills/animate/) | Build animation with the right tool, properties, curves and durations |
| [review-animations](.agents/skills/review-animations/) | Review existing motion code against a high craft bar |
| [web-design-guidelines](.agents/skills/web-design-guidelines/) | Audit UI code for Web Interface Guidelines and accessibility |

## Running and validating templates

```sh
cd <template>
node scripts/preflight.mjs
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

For Arena browser previews, allow the proxy host without editing protected Vite files:

```sh
__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=.e2b.app pnpm dev --host 0.0.0.0
```

For a full catalog audit after installing `Boiler-plate` dependencies, use the commands below. The migration command defaults to a dry run. Supply the trusted release revision via `JOORCHIN_NATIVE_REVISION` to check a specific destination.

```sh
node scripts/migrate-templates.mjs --json
node scripts/check-templates.mjs
node --test tests/*.test.mjs
```

See [MIGRATION_REPORT.md](MIGRATION_REPORT.md), [PARITY.md](PARITY.md), and [PORT_INVENTORY.md](PORT_INVENTORY.md). Runtime migration does not mean every business feature is production-ready: unsupported simulated checkout, bookings and enrollments are explicitly unavailable pending real integration. Per-app documents list exact setup gaps.

The source default-branch commits are retained in the history of `main`. Additional source branches are under
`source/<repository>/<branch>` and source tags are under `source/<repository>/<tag>`.

| Project | Original repository | Imported commit |
| --- | --- | --- |
| [wedding-event-planner](./wedding-event-planner/) | new template (this repo) | created 2026-12-03 |
| [news-magazine](./news-magazine/) | new template (this repo) | created 2026-12-03 |
| [podcast-website](./podcast-website/) | new template (this repo) | created 2026-12-03 |
| [nonprofit-charity](./nonprofit-charity/) | new template (this repo) | created 2026-12-03 |
| [coworking-space](./coworking-space/) | new template (this repo) | created 2026-12-03 |
| [home-services-cleaning](./home-services-cleaning/) | new template (this repo) | created 2026-12-03 |
| [vet-clinic](./vet-clinic/) | new template (this repo) | created 2026-12-03 |
| [music-dance-school](./music-dance-school/) | new template (this repo) | created 2026-12-03 |
| [photo-studio-booking](./photo-studio-booking/) | new template (this repo) | created 2026-12-03 |
| [job-board](./job-board/) | new template (this repo) | created 2026-12-03 |
| [kindergarten-website](./kindergarten-website/) | new template (this repo) | created 2026-12-03 |
| [sports-club](./sports-club/) | new template (this repo) | created 2026-12-03 |
| [yalda-game](./yalda-game/) | new template (this repo) | created 2026-12-19 |
| [yoga-studio](./yoga-studio/) | new template (this repo) | created 2026-12-03 |
| [furniture-decor-store](./furniture-decor-store/) | new template (this repo) | created 2026-12-03 |
| [jewelry-store](./jewelry-store/) | new template (this repo) | created 2026-12-03 |
| [electronics-store](./electronics-store/) | new template (this repo) | created 2026-12-03 |
| [book-store](./book-store/) | new template (this repo) | created 2026-12-03 |
| [toys-store](./toys-store/) | new template (this repo) | created 2026-12-03 |
| [invoice-expense-app](./invoice-expense-app/) | new template (this repo) | created 2026-12-03 |
| [kanban-app](./kanban-app/) | new template (this repo) | created 2026-12-03 |
| [scheduling-app](./scheduling-app/) | new template (this repo) | created 2026-12-03 |
| [inventory-app](./inventory-app/) | new template (this repo) | created 2026-12-03 |
| [habit-tracker-app](./habit-tracker-app/) | new template (this repo) | created 2026-12-03 |
| [notes-app](./notes-app/) | new template (this repo) | created 2026-12-03 |
| [auto-service-garage](./auto-service-garage/) | new template (this repo) | created 2026-12-03 |
| [outdoor-gear-store](./outdoor-gear-store/) | new template (this repo) | created 2026-12-03 |
| [sneaker-store](./sneaker-store/) | new template (this repo) | created 2026-12-03 |
| [cosmetics-store](./cosmetics-store/) | new template (this repo) | created 2026-12-03 |
| [plant-nursery-store](./plant-nursery-store/) | new template (this repo) | created 2026-12-03 |
| [kitchenware-store](./kitchenware-store/) | new template (this repo) | created 2026-12-03 |
| [art-supplies-store](./art-supplies-store/) | new template (this repo) | created 2026-12-03 |
| [music-instrument-store](./music-instrument-store/) | new template (this repo) | created 2026-12-03 |
| [wellness-supplements-store](./wellness-supplements-store/) | new template (this repo) | created 2026-12-03 |
| [coffee-roastery-store](./coffee-roastery-store/) | new template (this repo) | created 2026-12-03 |
| [eyewear-store](./eyewear-store/) | new template (this repo) | created 2026-12-03 |
| [ecommerce-store](./ecommerce-store/) | new template (this repo) | created 2026-12-05 |
| [maison-corbeau](./maison-corbeau/) | new template (this repo) | created 2026-12-05 |
| [aurora-beauty-lounge](./aurora-beauty-lounge/) | [aurora-beauty-lounge](https://github.com/Joorchin-app/aurora-beauty-lounge) | [`d394f8e76192`](https://github.com/Joorchin-app/joorchin-templates/commit/d394f8e7619234e41defec8cd9586c487a1e510f) |
| [beauty-salon](./beauty-salon/) | [beauty-salon](https://github.com/Joorchin-app/beauty-salon) | [`d1d4febc8554`](https://github.com/Joorchin-app/joorchin-templates/commit/d1d4febc8554069296def1cb05795c3f95c263fb) |
| [car-parts-e-commerce-website](./car-parts-e-commerce-website/) | [car-parts-e-commerce-website](https://github.com/Joorchin-app/car-parts-e-commerce-website) | [`502affcff036`](https://github.com/Joorchin-app/joorchin-templates/commit/502affcff036aaa619cda6a5ef31e1cd3090a06e) |
| [checkovara](./checkovara/) | [checkovara](https://github.com/Joorchin-app/checkovara) | [`ee43e56e0412`](https://github.com/Joorchin-app/joorchin-templates/commit/ee43e56e041231487e5666a14a03118821b0b19b) |
| [clinic-website](./clinic-website/) | new template (this repo) | created 2026-12-03 |
| [law-firm-website](./law-firm-website/) | new template (this repo) | created 2026-12-03 |
| [accounting-firm](./accounting-firm/) | new template (this repo) | created 2026-12-03 |
| [insurance-agency](./insurance-agency/) | new template (this repo) | created 2026-12-03 |
| [travel-tour-operator](./travel-tour-operator/) | new template (this repo) | created 2026-12-03 |
| [clothing-ecommerce-with-marketing-psychology](./clothing-ecommerce-with-marketing-psychology/) | [clothing-ecommerce-with-marketing-psychology](https://github.com/Joorchin-app/clothing-ecommerce-with-marketing-psychology) | [`9d58d46d04e5`](https://github.com/Joorchin-app/joorchin-templates/commit/9d58d46d04e5f320037d5434247234abbcfef5cf) |
| [coffee-with-kian-website](./coffee-with-kian-website/) | [coffee-with-kian-website](https://github.com/Joorchin-app/coffee-with-kian-website) | [`c2cefa51c0ad`](https://github.com/Joorchin-app/joorchin-templates/commit/c2cefa51c0ad6a1aa074394f101bb9f57c95a5ff) |
| [demo-repository](./demo-repository/) | [demo-repository](https://github.com/Joorchin-app/demo-repository) | [`e90726cbeb27`](https://github.com/Joorchin-app/joorchin-templates/commit/e90726cbeb2730dbee64dc06a144e8ac6a2dc6cf) |
| [fitness-coach-website-development](./fitness-coach-website-development/) | [fitness-coach-website-development](https://github.com/Joorchin-app/fitness-coach-website-development) | [`0b7ec314d688`](https://github.com/Joorchin-app/joorchin-templates/commit/0b7ec314d688d1692f2bfbf294ecf8bf7b0bcc92) |
| [gym-website-with-sdk-integration](./gym-website-with-sdk-integration/) | [gym-website-with-sdk-integration](https://github.com/Joorchin-app/gym-website-with-sdk-integration) | [`41c86f6af6f0`](https://github.com/Joorchin-app/joorchin-templates/commit/41c86f6af6f098e3c2ded2c2fd38fb86e54e6982) |
| [haven-realty](./haven-realty/) | [haven-realty](https://github.com/Joorchin-app/haven-realty) | [`239b88829687`](https://github.com/Joorchin-app/joorchin-templates/commit/239b88829687d87e326933c9978cc2c1edb8c157) |
| [hotel-boutique-stay](./hotel-boutique-stay/) | new template (this repo) | created 2026-12-03 |
| [juno-park](./juno-park/) | [juno-park](https://github.com/Joorchin-app/juno-park) | [`9501b3920547`](https://github.com/Joorchin-app/joorchin-templates/commit/9501b39205478c55265de25348af6b5bf679cf52) |
| [lotka](./lotka/) | [lotka](https://github.com/Joorchin-app/lotka) | [`d2ac1cf67b26`](https://github.com/Joorchin-app/joorchin-templates/commit/d2ac1cf67b2637776b871df25f893f65d288c495) |
| [lotka-fresh-food-store](./lotka-fresh-food-store/) | [lotka-fresh-food-store](https://github.com/Joorchin-app/lotka-fresh-food-store) | [`2c3bb55ea94e`](https://github.com/Joorchin-app/joorchin-templates/commit/2c3bb55ea94e82c32f785dc7a1aa3cebf395413d) |
| [maya-torres](./maya-torres/) | [maya-torres](https://github.com/Joorchin-app/maya-torres) | [`28be0a87cc91`](https://github.com/Joorchin-app/joorchin-templates/commit/28be0a87cc91c6037c1bc6691cfaa44218832c38) |
| [Monograph-Atelier](./Monograph-Atelier/) | [Monograph-Atelier](https://github.com/Joorchin-app/Monograph-Atelier) | [`d9cd50845560`](https://github.com/Joorchin-app/joorchin-templates/commit/d9cd50845560d2a490e99f0077f652f5256c1168) |
| [morrow-and-moss](./morrow-and-moss/) | [morrow-and-moss](https://github.com/Joorchin-app/morrow-and-moss) | [`c9f94e92f8f6`](https://github.com/Joorchin-app/joorchin-templates/commit/c9f94e92f8f6eb736e740e39fba357b1a7451dfe) |
| [Petshop-store](./Petshop-store/) | [Petshop-store](https://github.com/Joorchin-app/Petshop-store) | [`37c125f29aea`](https://github.com/Joorchin-app/joorchin-templates/commit/37c125f29aea566e5d760d3faea56e91380653fe) |
| [pulsefit-studio-website-design](./pulsefit-studio-website-design/) | [pulsefit-studio-website-design](https://github.com/Joorchin-app/pulsefit-studio-website-design) | [`8f6787d39920`](https://github.com/Joorchin-app/joorchin-templates/commit/8f6787d399206f5a8d3b6b28b2fae25342e9669a) |
| [pulsefit-studio-website-design-2](./pulsefit-studio-website-design-2/) | [pulsefit-studio-website-design-2](https://github.com/Joorchin-app/pulsefit-studio-website-design-2) | [`90d59ec9f6e9`](https://github.com/Joorchin-app/joorchin-templates/commit/90d59ec9f6e92b7696065883f8f29782730ce2dd) |
| [pulsefit-studio-website-design-3](./pulsefit-studio-website-design-3/) | [pulsefit-studio-website-design-3](https://github.com/Joorchin-app/pulsefit-studio-website-design-3) | [`919d3b23e278`](https://github.com/Joorchin-app/joorchin-templates/commit/919d3b23e278ad994107a30b7febd27daa9b8b5a) |
| [restaurant-website-design-brief](./restaurant-website-design-brief/) | [restaurant-website-design-brief](https://github.com/Joorchin-app/restaurant-website-design-brief) | [`b4395e8e6c8e`](https://github.com/Joorchin-app/joorchin-templates/commit/b4395e8e6c8e6c4bde59fe4c4b9fd6bd104e482a) |
| [restaurant-website-design-brief-2](./restaurant-website-design-brief-2/) | [restaurant-website-design-brief-2](https://github.com/Joorchin-app/restaurant-website-design-brief-2) | [`43f109b7e6a9`](https://github.com/Joorchin-app/joorchin-templates/commit/43f109b7e6a9463c0f5b4610787f9a944230976a) |
| [skillforge-academy](./skillforge-academy/) | [skillforge-academy](https://github.com/Joorchin-app/skillforge-academy) | [`8e20def28ceb`](https://github.com/Joorchin-app/joorchin-templates/commit/8e20def28cebeccad0c7f6796e635552a8f722e9) |
| [terra-and-thread](./terra-and-thread/) | [terra-and-thread](https://github.com/Joorchin-app/terra-and-thread) | [`c8b5acdfba74`](https://github.com/Joorchin-app/joorchin-templates/commit/c8b5acdfba744fc07b3f4b125b1a307c655b7848) |
| [versatile-project-management-app](./versatile-project-management-app/) | [versatile-project-management-app](https://github.com/Joorchin-app/versatile-project-management-app) | [`184bcf55a2ea`](https://github.com/Joorchin-app/joorchin-templates/commit/184bcf55a2ea801f822328ef10e5c5b28e08db9d) |
