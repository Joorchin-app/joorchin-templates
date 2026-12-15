# Native catalog verification — 15 December 2026

All 69 registered applications passed against the reviewed native starter. The 70th registry entry is the starter itself. It serves as the reference and was excluded from the application migration. The platform validator and the project, model, asset and plugin schemas accepted all 70 entries. A repeat dry run proposed zero edits.

- The reference is platform commit `6958642ce`, scaffold `fc9394d982e27b8c85be70519ef2f0ad2708d804fefeff7b93fbd0ed86adb0ab`.
- Linux ran a frozen install with install scripts disabled, preflight, application tests and the bundle exporter. The bundle exporter runs the source exporter, which type-checks and builds for both the site root and preview prefix. Each bundle declared Website mode and contained the source archive with its expected checksum and project declaration.
- 2264 application tests passed, plus 51 repository tests. The table shows the final successful run per application. The hosted release, live data, plugin provisioning and browser behavior remain unverified.
- The three BYF restorations matched every prior protected hash. Petshop had a partial SDK upgrade. Its SDK files were reconciled after review, its newsletter now uses the SDK identity, and its unused sample inquiry declaration was removed. Monograph uses the same CSS type pin as the other motion templates.
- The last column lists newly declared dependencies on plugins already referenced in application code. The platform can install these on the next import. Review owner configuration before publishing.

| Template | Prior runtime | Prior revision | Tests passed | Both builds and exports | Added plugin |
| --- | --- | --- | ---: | --- | --- |
| [auto-service-garage](./auto-service-garage/) | Native | `13446e7c` | 33 | Pass | — |
| [aurora-beauty-lounge](./aurora-beauty-lounge/) | Native | `13446e7c` | 27 | Pass | — |
| [beauty-salon](./beauty-salon/) | Native | `13446e7c` | 27 | Pass | — |
| [car-parts-e-commerce-website](./car-parts-e-commerce-website/) | Native | `13446e7c` | 27 | Pass | — |
| [checkovara](./checkovara/) | Native | `13446e7c` | 27 | Pass | auth |
| [clinic-website](./clinic-website/) | Native | `13446e7c` | 27 | Pass | — |
| [clothing-ecommerce-with-marketing-psychology](./clothing-ecommerce-with-marketing-psychology/) | Native | `13446e7c` | 27 | Pass | — |
| [coffee-with-kian-website](./coffee-with-kian-website/) | Native | `13446e7c` | 27 | Pass | — |
| [danjeh-home-design](./danjeh-home-design/) | Native | `13446e7c` | 27 | Pass | — |
| [demo-repository](./demo-repository/) | Native | `13446e7c` | 27 | Pass | — |
| [fitness-coach-website-development](./fitness-coach-website-development/) | Native | `13446e7c` | 27 | Pass | bookings |
| [gym-website-with-sdk-integration](./gym-website-with-sdk-integration/) | Native | `13446e7c` | 27 | Pass | — |
| [haven-realty](./haven-realty/) | Native | `13446e7c` | 27 | Pass | — |
| [hotel-boutique-stay](./hotel-boutique-stay/) | Native | `13446e7c` | 27 | Pass | — |
| [juno-park](./juno-park/) | Native | `13446e7c` | 27 | Pass | — |
| [law-firm-website](./law-firm-website/) | Native | `13446e7c` | 27 | Pass | — |
| [lotka](./lotka/) | BYF | `13446e7c` | 27 | Pass | — |
| [lotka-fresh-food-store](./lotka-fresh-food-store/) | BYF | `13446e7c` | 27 | Pass | auth |
| [maya-torres](./maya-torres/) | Native | `13446e7c` | 27 | Pass | — |
| [Monograph-Atelier](./Monograph-Atelier/) | BYF | `13446e7c` | 37 | Pass | — |
| [morrow-and-moss](./morrow-and-moss/) | Native | `13446e7c` | 27 | Pass | — |
| [Petshop-store](./Petshop-store/) | Native | `3a3552ba` | 27 | Pass | ecommerce |
| [pulsefit-studio-website-design](./pulsefit-studio-website-design/) | Native | `13446e7c` | 27 | Pass | — |
| [pulsefit-studio-website-design-2](./pulsefit-studio-website-design-2/) | Native | `13446e7c` | 27 | Pass | — |
| [pulsefit-studio-website-design-3](./pulsefit-studio-website-design-3/) | Native | `13446e7c` | 27 | Pass | — |
| [restaurant-website-design-brief](./restaurant-website-design-brief/) | Native | `13446e7c` | 27 | Pass | — |
| [restaurant-website-design-brief-2](./restaurant-website-design-brief-2/) | Native | `13446e7c` | 27 | Pass | — |
| [skillforge-academy](./skillforge-academy/) | Native | `13446e7c` | 27 | Pass | — |
| [terra-and-thread](./terra-and-thread/) | Native | `13446e7c` | 27 | Pass | — |
| [travel-tour-operator](./travel-tour-operator/) | Native | `13446e7c` | 27 | Pass | — |
| [versatile-project-management-app](./versatile-project-management-app/) | Native | `13446e7c` | 27 | Pass | — |
| [wedding-event-planner](./wedding-event-planner/) | Native | `13446e7c` | 38 | Pass | — |
| [news-magazine](./news-magazine/) | Native | `13446e7c` | 37 | Pass | — |
| [podcast-website](./podcast-website/) | Native | `13446e7c` | 38 | Pass | — |
| [nonprofit-charity](./nonprofit-charity/) | Native | `13446e7c` | 37 | Pass | — |
| [coworking-space](./coworking-space/) | Native | `13446e7c` | 37 | Pass | — |
| [home-services-cleaning](./home-services-cleaning/) | Native | `13446e7c` | 37 | Pass | — |
| [vet-clinic](./vet-clinic/) | Native | `13446e7c` | 37 | Pass | — |
| [music-dance-school](./music-dance-school/) | Native | `13446e7c` | 37 | Pass | — |
| [photo-studio-booking](./photo-studio-booking/) | Native | `13446e7c` | 37 | Pass | — |
| [job-board](./job-board/) | Native | `13446e7c` | 37 | Pass | — |
| [kindergarten-website](./kindergarten-website/) | Native | `13446e7c` | 37 | Pass | — |
| [sports-club](./sports-club/) | Native | `13446e7c` | 37 | Pass | — |
| [yoga-studio](./yoga-studio/) | Native | `13446e7c` | 37 | Pass | — |
| [furniture-decor-store](./furniture-decor-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [jewelry-store](./jewelry-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [ecommerce-store](./ecommerce-store/) | Native | `13446e7c` | 39 | Pass | ecommerce |
| [electronics-store](./electronics-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [book-store](./book-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [toys-store](./toys-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [invoice-expense-app](./invoice-expense-app/) | Native | `13446e7c` | 37 | Pass | — |
| [kanban-app](./kanban-app/) | Native | `13446e7c` | 37 | Pass | — |
| [scheduling-app](./scheduling-app/) | Native | `13446e7c` | 37 | Pass | — |
| [inventory-app](./inventory-app/) | Native | `13446e7c` | 37 | Pass | — |
| [habit-tracker-app](./habit-tracker-app/) | Native | `13446e7c` | 37 | Pass | — |
| [notes-app](./notes-app/) | Native | `13446e7c` | 37 | Pass | — |
| [accounting-firm](./accounting-firm/) | Native | `13446e7c` | 38 | Pass | — |
| [insurance-agency](./insurance-agency/) | Native | `13446e7c` | 38 | Pass | — |
| [outdoor-gear-store](./outdoor-gear-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [sneaker-store](./sneaker-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [cosmetics-store](./cosmetics-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [plant-nursery-store](./plant-nursery-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [kitchenware-store](./kitchenware-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [art-supplies-store](./art-supplies-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [music-instrument-store](./music-instrument-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [wellness-supplements-store](./wellness-supplements-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [coffee-roastery-store](./coffee-roastery-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [eyewear-store](./eyewear-store/) | Native | `13446e7c` | 37 | Pass | ecommerce |
| [maison-corbeau](./maison-corbeau/) | Native | `13446e7c` | 36 | Pass | ecommerce |
