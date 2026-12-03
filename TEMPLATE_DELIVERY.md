# Remaining-template delivery

## Update — professional services follow-up and scaffold refresh (2026-12-03)

- **New templates:** [accounting-firm](accounting-firm/) (Tara Ledger Advisors / مشاوران مالی تارا) and [insurance-agency](insurance-agency/) (Harbor Lane Insurance / کارگزاری بیمه لنگرگاه) close the last open TODO item, *Professional services — next: accounting/insurance*. Both are fresh copies of the current `Boiler-plate` (no `starters/`), reuse the shared bilingual site engine (`Chrome`, `Inquiry`, `persistence`, `shared`, `template.css`) and add a config-driven professional-services layout (`src/site/Site.jsx`, `src/site/professional.css`): searchable service cards, sample packages with localized USD prices (accounting only — no premiums are shown for insurance), a four-step process, sample team profiles and an FAQ. Requests use private-read, public-create models `engagementrequest` and `coveragerequest` with consent and submission language. Copy states that requests are not advice, quotes, binders or policy changes, and asks visitors not to send tax IDs, bank, policy, licence, payment or medical details.
- **Scaffold refresh:** `Boiler-plate` had moved to native scaffold revision `031f35a1…` (SDK 4.0.27 / site SDK 0.2.28, ecommerce collections), while all 54 derived templates still declared `3a3552ba…`, so `node scripts/check-templates.mjs` failed for every template. The protected files (`src/api/plugin-models.d.ts`, `src/api/plugin-rules.js`, `src/api/plugins/ecommerce*.{js,d.ts}`, `src/platform/runtime-identity.json`), `joorchin/contracts/native-scaffold.json` and the `scaffoldRevision` in `joorchin/project.json` were copied byte-for-byte from `Boiler-plate`. No validators or hashes were edited.
- **Test fix:** the six app templates' `scripts/project-contract.test.mjs` wrote a fixture into `public/images/`, which Git does not keep for image-less apps, so the test failed on a clean checkout. The fixture now creates the directory first.
- **Validation run:** `node scripts/check-templates.mjs` — 57/57 pass; `node --test tests/*.test.mjs` — 35/35 pass (two new template contracts). All 56 non-reference templates: frozen install + `pnpm test` pass (the two new templates have 23 tests each, including a professional-services section/model test); the 30 older templates pass `pnpm build`; the 26 backlog templates pass `pnpm export:joorchin` + `pnpm export:bundle` (archives regenerated, checksums refreshed in [TEMPLATE_EXPORTS.sha256](TEMPLATE_EXPORTS.sha256)); Chromium smoke `node tests/browser-new-templates.mjs` — 26/26 PASS.

| Template | Implemented features | Source archive | Website bundle |
| --- | --- | --- | --- |
| [accounting-firm](accounting-firm/) | Bookkeeping/tax/advisory services, sample monthly packages, engagement steps, team, FAQ and introductory-call requests. | [source](accounting-firm/joorchin-source.tar.gz) | [bundle](accounting-firm/joorchin-app.tar.gz) |
| [insurance-agency](insurance-agency/) | Home/auto/business coverage cards, question-to-policy steps, agents, FAQ (quotes, sensitive data, claims) and coverage-review requests. | [source](insurance-agency/joorchin-source.tar.gz) | [bundle](insurance-agency/joorchin-app.tar.gz) |

---

## Original 24-template delivery

Implemented on 2026-12-03: **24 independently installable native React/Vite templates** (13 sites, five shops, six apps). All use unchanged protected `Boiler-plate` platform files and the delivered visitor SDK. The registry then contained **55 real directories**: 31 existing entries plus 24 new templates (57 after the professional-services update above). The pre-existing `Joorchin-Template` entry referenced a nonexistent directory and was removed; `Boiler-plate` remains the canonical reference.

## Shared implementation

- Site-owned EN/FA dictionaries; header/footer toggles, persistent per-template language, document `lang`/`dir`, `is-fa` and scoped RTL styles. Prices, dates and counts use locale-aware formatters.
- Responsive layouts and accessible labeled forms, keyboard focus, status regions and disabled setup/pending states. No changes to protected app/router/SDK/build files or hash manifests.
- Sites have private-read, public-create inquiry models with consent and submission language. Only successful SDK persistence acknowledges a saved request; failures never become local success. The event form normalizes numeric guest counts before transport.
- Shops use the delivered `ecommerce` product/cart SDK in explicitly selected live mode. Demo bags stay browser-local and separate from server carts. No custom generic product/order/payment models, computed client order totals or pretend checkout.
- Apps use owner-only canonical models for every CRUD action. Demo records/edits are memory-only; live reads are explicit, require destination identity/owner authentication and never fall back to sample records on failure. Deletion checks dependent records; reference and duplicate checks protect the loaded workspace. Writes record language.
- Original geometric PNG illustrations are declared assets and rendered through `image()`. These are illustrations, not business photographs or verified portfolios.

## Template inventory and exports

Every source archive and full website bundle below was generated by the canonical exporters. Archives are generated delivery outputs, ignored by Git, and can be regenerated inside each template. No destination IDs, credentials or customer records are included. Keep/download the archives separately if the workspace is recreated.

| Template | Implemented features | Source archive | Website bundle |
| --- | --- | --- | --- |
| [wedding-event-planner](wedding-event-planner/) | Service/package filters, illustrated portfolio gallery, guest count and date inquiry. | [source](wedding-event-planner/joorchin-source.tar.gz) | [bundle](wedding-event-planner/joorchin-app.tar.gz) |
| [news-magazine](news-magazine/) | Article categories/search, individual article and author routes, private newsletter preferences through the SDK. | [source](news-magazine/joorchin-source.tar.gz) | [bundle](news-magazine/joorchin-app.tar.gz) |
| [podcast-website](podcast-website/) | Episode/show filtering, duration and episode routes, contact form; configurable HTTPS audio players and subscribe links, explicitly unconfigured by default. | [source](podcast-website/joorchin-source.tar.gz) | [bundle](podcast-website/joorchin-app.tar.gz) |
| [nonprofit-charity](nonprofit-charity/) | Mission/program content, illustrative donation drive, volunteer inquiry. No donation collection. | [source](nonprofit-charity/joorchin-source.tar.gz) | [bundle](nonprofit-charity/joorchin-app.tar.gz) |
| [coworking-space](coworking-space/) | Membership/space options and date-specific tour requests. | [source](coworking-space/joorchin-source.tar.gz) | [bundle](coworking-space/joorchin-app.tar.gz) |
| [home-services-cleaning](home-services-cleaning/) | Service catalog, sample coverage areas and neighborhood-based quote requests. | [source](home-services-cleaning/joorchin-source.tar.gz) | [bundle](home-services-cleaning/joorchin-app.tar.gz) |
| [vet-clinic](vet-clinic/) | Services, sample clinical team, care guide, pet details and appointment requests. | [source](vet-clinic/joorchin-source.tar.gz) | [bundle](vet-clinic/joorchin-app.tar.gz) |
| [music-dance-school](music-dance-school/) | Class and teacher introductions, sample recital date and trial-lesson requests. | [source](music-dance-school/joorchin-source.tar.gz) | [bundle](music-dance-school/joorchin-app.tar.gz) |
| [photo-studio-booking](photo-studio-booking/) | Illustrated portfolio/package filtering and dated session requests. | [source](photo-studio-booking/joorchin-source.tar.gz) | [bundle](photo-studio-booking/joorchin-app.tar.gz) |
| [job-board](job-board/) | Job search/location filters, individual job and employer routes, private application with optional résumé URL. | [source](job-board/joorchin-source.tar.gz) | [bundle](job-board/joorchin-app.tar.gz) |
| [kindergarten-website](kindergarten-website/) | Age-group programs, sample educator profiles and parent enrollment inquiries without sensitive child fields. | [source](kindergarten-website/joorchin-source.tar.gz) | [bundle](kindergarten-website/joorchin-app.tar.gz) |
| [sports-club](sports-club/) | Team introductions, sample dated fixture, club news and membership request. | [source](sports-club/joorchin-source.tar.gz) | [bundle](sports-club/joorchin-app.tar.gz) |
| [yoga-studio](yoga-studio/) | Sample yoga/pilates timetable, instructors, introductory passes and class inquiries. | [source](yoga-studio/joorchin-source.tar.gz) | [bundle](yoga-studio/joorchin-app.tar.gz) |
| [furniture-decor-store](furniture-decor-store/) | Collection filters, room-set lookbook, product detail pages and local demo bag. | [source](furniture-decor-store/joorchin-source.tar.gz) | [bundle](furniture-decor-store/joorchin-app.tar.gz) |
| [jewelry-store](jewelry-store/) | Collection filters, material/size options, care guides, detail pages and variant-aware local bag. | [source](jewelry-store/joorchin-source.tar.gz) | [bundle](jewelry-store/joorchin-app.tar.gz) |
| [electronics-store](electronics-store/) | Specification detail pages, side-by-side comparison table, category search and local bag. | [source](electronics-store/joorchin-source.tar.gz) | [bundle](electronics-store/joorchin-app.tar.gz) |
| [book-store](book-store/) | Genre filters, fictional staff picks, sample reading event, stationery and product pages. | [source](book-store/joorchin-source.tar.gz) | [bundle](book-store/joorchin-app.tar.gz) |
| [toys-store](toys-store/) | Age-band filters, gift guides, safety caveats and product detail pages. | [source](toys-store/joorchin-source.tar.gz) | [bundle](toys-store/joorchin-app.tar.gz) |
| [invoice-expense-app](invoice-expense-app/) | Client/invoice/expense CRUD, client references, due dates, statuses, USD outstanding/expense/overdue summaries, CSV export. | [source](invoice-expense-app/joorchin-source.tar.gz) | [bundle](invoice-expense-app/joorchin-app.tar.gz) |
| [kanban-app](kanban-app/) | Board/column/card CRUD, assignment labels, reference filters and card movement between columns. | [source](kanban-app/joorchin-source.tar.gz) | [bundle](kanban-app/joorchin-app.tar.gz) |
| [scheduling-app](scheduling-app/) | Service/availability/appointment CRUD, slot references, duplicate-request checks and review statuses. Not atomic booking. | [source](scheduling-app/joorchin-source.tar.gz) | [bundle](scheduling-app/joorchin-app.tar.gz) |
| [inventory-app](inventory-app/) | Item/SKU/count/threshold CRUD, low-stock highlights and count summary. | [source](inventory-app/joorchin-source.tar.gz) | [bundle](inventory-app/joorchin-app.tar.gz) |
| [habit-tracker-app](habit-tracker-app/) | Habit/check-in CRUD, one-click daily check-in, duplicate protection and calendar-day streaks. | [source](habit-tracker-app/joorchin-source.tar.gz) | [bundle](habit-tracker-app/joorchin-app.tar.gz) |
| [notes-app](notes-app/) | Notebook/note CRUD, notebook filter, tag/body search and readable note cards. | [source](notes-app/joorchin-source.tar.gz) | [bundle](notes-app/joorchin-app.tar.gz) |

## Validation actually run

| Check | Result |
| --- | --- |
| Frozen pnpm install, scripts ignored | 24/24 passed |
| `pnpm test` | 22 tests per template; event planner and podcast each have one additional payload/URL safety test: **530 passing** |
| `pnpm build` | 24/24 passed, including canonical compatibility and type checks |
| `pnpm export:joorchin` | 24/24 passed; exporters also build at root and `/app/joorchin-compat/` |
| `pnpm export:bundle` | 24/24 passed; website bundles with declared models and nested source |
| `node scripts/check-templates.mjs` | 55/55 registered roots passed trusted scaffold/model/asset checks |
| `node --test tests/*.test.mjs` | 33/33 passed, covering the original migration regressions plus 24 new template contracts and backlog coverage |
| Chromium browser smoke | 24/24 passed desktop loading, EN/FA switching/persistence and 390px RTL overflow checks; no uncaught rendering errors |
| Browser interactions | Site search and disabled unconfigured forms; article/episode/job/product routes and reloads; author/employer routes; persistent demo bags and electronics comparison; demo app creation, kanban movement and duplicate daily check-in prevention |

The copied scaffold tests were made independent of hard-coded starter business declarations: isolated temporary `inquiry`/`sample` fixtures still exercise duplicate models, unknown relations, symlinks, missing assets and protected-byte rejection. Validators, exporters, mandatory checks and native hashes were not weakened or modified.

Optional rendered regression runner: `node tests/browser-new-templates.mjs`, after generating all 24 `dist` outputs. It serves each built template on a temporary HTTP port and shuts it down after its checks. It expects exporter-produced nested-base builds. Install test-only browser tools with:

```sh
npm install --prefix .cache/browser --no-save playwright-core@1.65.2 @sparticuz/chromium@158.0.0
node tests/browser-new-templates.mjs
```

On Linux hosts without NSS/NSPR libraries, install Chromium's OS dependencies or supply `PLAYWRIGHT_MODULE` (an absolute module URL/path) and `CHROMIUM_EXECUTABLE_PATH` for an installed compatible browser. In this sandbox, the browser package's bundled `al2023.tar.br` libraries were extracted under `.cache/browser/libs/` for the test runner. Screenshots and machine-readable smoke results are under `.cache/validation/` and are intentionally not source artifacts.

Preview examples are running for invoicing/expenses (port 5173), wedding/event planning (5174) and electronics (5175). Arena proxy hosts are enabled through the process environment, with no edits to protected Vite configuration. See the root README for the preview launch command.

## Production boundaries — intentionally not claimed complete

These are reusable bilingual templates, not deployed businesses or verified production integrations. Every new registry app ID remains `null`.

- Import to a confirmed Joorchin website destination, verify permission semantics, authenticate the owner through the platform, and exercise actual persistence and denial/error paths. No authorized destination was supplied; server acceptance and real persistence were not end-to-end tested here.
- Editorial stories, listings, fixtures, staff, classes, galleries, products and prices are explicitly sample content. Site editorial content is static in `src/site/config.json`; it is not a CMS or job-feed integration. Replace sample content with verified information before publishing.
- Newsletter saves store preferences only. Email delivery, campaigns and unsubscribe automation are not implemented.
- Podcast audio/RSS/platform links need publisher-provided URLs; placeholders do not pretend to play or subscribe.
- Appointments, tours, enrollment, photography and event dates are requests. There is no atomic capacity lock, calendar sync, booking confirmation, email/SMS delivery or payment engine. Scheduling duplicate validation is scoped to the loaded records, not a concurrency guarantee.
- Private app live views load up to 1000 records per model; summaries and duplicate/reference checks describe that loaded subset. This is an owner workspace, not a multi-user collaboration or invitation system. Authentication UI comes from the platform.
- Store owners must configure the ecommerce plugin, live products/variants, authentication and permissions. This delivery includes live catalog/cart SDK actions, **not checkout, gateway payments, orders, tax/shipping or fulfillment**. Local bags never create orders.
- Donation drives are illustrative content only. No donations are collected. Financial dashboards are not accounting/tax advice, and inventory is not synchronized with commerce.

See each template's README and `JOORCHIN_INTEGRATION.md` for setup and acceptance steps. Archive SHA-256 checksums are in [TEMPLATE_EXPORTS.sha256](TEMPLATE_EXPORTS.sha256).
