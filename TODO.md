# TODO

Working list for new templates in `Joorchin-app/joorchin-templates`. Tick items off as
they land; keep every idea grounded in the canonical scaffold.

---

## 0. Standing rule — every template must be based on `Boiler-plate`

Per [AGENTS.md](AGENTS.md) (item 4) and [Boiler-plate/AGENTS.md](Boiler-plate/AGENTS.md):
**all apps that are not based on [Boiler-plate](./Boiler-plate/) are out of contract.** Any new
template must start from the native J-T scaffold — platform entry points, page discovery under
`src/pages/`, visitor/staff SDK files, Tailwind primitives, `joorchin/models.json`,
`joorchin/assets.json`, pnpm lockfile and exporters. Never scaffold a replacement Next.js,
server app, or the `starters/byf/` alternative.

### Standing rule — every app is bilingual (English / فارسی)

Every template in this repository ships bilingual English / Farsi content, following the
[beauty-salon](beauty-salon/) reference implementation:

- Site-owned `en` / `fa` copy dictionaries in the page components (never machine-translated keys
  scattered around); Persian copy written properly, not transliterated.
- Persistent EN/فا language toggle in the header and footer, choice kept in `localStorage`.
- Document `lang` and `dir` switched with the language (`dir="rtl"` for Farsi), plus an `is-fa`
  root class and explicit RTL overrides in the site's scoped CSS.
- Localized prices/numbers/dates; form submissions record the visitor's `language`.
- Bilingual `joorchin/models.json` labels (the canonical scaffold is already Persian-first).


### Audit — apps not based on `Boiler-plate`

- [x] Re-run the registry/contract audit and keep it green after every new template:
      `cd Boiler-plate && pnpm install --frozen-lockfile --ignore-scripts`, then
      `node scripts/check-templates.mjs` and `node --test tests/template-migrations.test.mjs`
      from the repo root. (The check imports `ajv` from Boiler-plate's dependencies, so the
      install step is required first.) Last passed 2026-12-05 for 69 entries; see [TEMPLATE_DELIVERY.md](TEMPLATE_DELIVERY.md).
- [x] Current state: all 69 entries in [templates.json](templates.json) are `framework: "react-vite"`
      and [PARITY.md](PARITY.md) reports the 16 non-native apps migrated onto the scaffold.
      No app is currently *not* based on `Boiler-plate`.
- [x] Audit remains green (standing rule): if a template drifts (missing `joorchin/project.json`, edited protected
      scaffold files, hash mismatch), it fails the audit above — fix or revert it before adding
      anything new. `Boiler-plate` is the canonical reference, not a user-facing template. The stale
      `Joorchin-Template` entry was removed because that directory does not exist in this checkout.
- [x] Scaffold refresh (2026-12-03): `Boiler-plate` moved to native scaffold revision `031f35a1…`
      (delivered SDK 4.0.27 / site SDK 0.2.28, ecommerce collections). All 54 derived templates were
      still pinned to `3a3552ba…`, so the audit was red; their protected SDK/runtime files,
      `joorchin/contracts/native-scaffold.json` and `joorchin/project.json` were refreshed byte-for-byte
      from `Boiler-plate`, and every template's `pnpm test` + `pnpm build` was re-run.

---

## 1. New templates — delivered backlog

All 24 previously open ideas below — plus the accounting/insurance follow-up — are now implemented (see [delivery details](TEMPLATE_DELIVERY.md)).
Each fills an uncovered category (see §2), is a fresh directory based on `Boiler-plate`,
and gets a `templates.json` entry. Priority: **P1** = highest demand / best platform showcase.

### Site templates

- [x] **P1 — Hotel / boutique stay** — ✅ **done:** [hotel-boutique-stay](hotel-boutique-stay/) (2026-12-03) — bilingual EN/FA, stay requests via `stayrequest` model.
- [x] **P1 — Medical / dental clinic** — ✅ **done:** [clinic-website](clinic-website/) (2026-12-03) — bilingual EN/FA, visit requests via `visitrequest` model.
- [x] **P1 — Travel agency / tour operator** — ✅ **done:** [travel-tour-operator](travel-tour-operator/) (2026-12-03) — bilingual EN/FA, tour booking requests via `bookingrequest` model.
- [x] **P1 — Law firm / professional practice** — ✅ **done:** [law-firm-website](law-firm-website/) (2026-12-03) — bilingual EN/FA, consultation requests via `consultationrequest` model.
- [x] **P1 — Accounting & insurance (professional services, follow-up)** — ✅ **done:** [accounting-firm](accounting-firm/) and [insurance-agency](insurance-agency/) (2026-12-03) — bilingual EN/FA, introductory-call requests via `engagementrequest` and coverage-review requests via `coveragerequest`; sample packages, process, team and FAQ sections; no quotes, binders or advice claimed.
- [x] **P1 — Auto repair garage / service center** — ✅ **done:** [auto-service-garage](auto-service-garage/) (2026-12-03) — bilingual EN/FA, sample service pricing, preferred arrival windows via private `servicerequest` inquiries, explanatory repair journey (not live status).
- [x] **P2 — Wedding & event planner** (`wedding-event-planner`): services, portfolio gallery, package inquiry. Fills events. — ✅ [implemented](./wedding-event-planner/), 2026-12-03.
- [x] **P2 — News / magazine** (`news-magazine`): articles, categories, author pages, newsletter via the delivered SDK. Fills media & publishing. — ✅ [implemented](./news-magazine/), 2026-12-03.
- [x] **P2 — Podcast site** (`podcast-website`): episodes, shows, subscribe links, contact. Fills media & publishing. — ✅ [implemented](./podcast-website/), 2026-12-03.
- [x] **P2 — Nonprofit / NGO** (`nonprofit-charity`): mission, programs, volunteer sign-up (inquiry), donation drives as demo content. Fills nonprofit. — ✅ [implemented](./nonprofit-charity/), 2026-12-03.
- [x] **P2 — Coworking space** (`coworking-space`): memberships, spaces, tour booking request. Fills workspace. — ✅ [implemented](./coworking-space/), 2026-12-03.
- [x] **P2 — Home services business** (`home-services-cleaning`): service catalog, quote request, service areas. Fills trades & home services. — ✅ [implemented](./home-services-cleaning/), 2026-12-03.
- [x] **P2 — Veterinary clinic** (`vet-clinic`): services, team, appointment requests, pet-care guides. Fills health (pets) — complements `Petshop-store`. — ✅ [implemented](./vet-clinic/), 2026-12-03.
- [x] **P3 — Music / dance school** (`music-dance-school`): classes, teachers, trial-lesson requests, recital calendar. Fills arts education. — ✅ [implemented](./music-dance-school/), 2026-12-03.
- [x] **P3 — Photography studio with session booking** (`photo-studio-booking`): portfolio, packages, session-request flow. Fills creative services with a session-request flow (not confirmed booking). — ✅ [implemented](./photo-studio-booking/), 2026-12-03.
- [x] **P3 — Job board** (`job-board`): postings, filters, application form (inquiry model), employer pages. Fills jobs & recruitment. — ✅ [implemented](./job-board/), 2026-12-03.
- [x] **P3 — Kids / daycare / kindergarten** (`kindergarten-website`): programs, staff, enrollment inquiry. Fills kids & family. — ✅ [implemented](./kindergarten-website/), 2026-12-03.
- [x] **P3 — Sports club** (`sports-club`): teams, fixtures, membership, news. Fills sports & leisure. — ✅ [implemented](./sports-club/), 2026-12-03.
- [x] **P3 — Yoga / pilates studio** (`yoga-studio`): schedule, class passes intro, instructor bios. Fills wellness (distinct tone from gym/fitness). — ✅ [implemented](./yoga-studio/), 2026-12-03.

### Shop / e-commerce templates (exercise the `ecommerce` plugin pattern)

- [x] **P2 — Furniture & interior decor store** (`furniture-decor-store`): collections, room sets, lookbook. — ✅ [implemented](./furniture-decor-store/), 2026-12-03.
- [x] **P2 — Jewelry store** (`jewelry-store`): collections, materials/care guides, product variants. — ✅ [implemented](./jewelry-store/), 2026-12-03.
- [x] **P3 — Electronics store** (`electronics-store`): spec-driven product pages, comparisons. — ✅ [implemented](./electronics-store/), 2026-12-03.
- [x] **P3 — Book store / stationery** (`book-store`): genres, staff picks, events. — ✅ [implemented](./book-store/), 2026-12-03.
- [x] **P3 — Toys & kids store** (`toys-store`): age filters, gift guides. — ✅ [implemented](./toys-store/), 2026-12-03.
- [x] **P3 — Outdoor & camping gear store** (`outdoor-gear-store`): shelter/pack/light catalog, spec comparison. — ✅ [implemented](./outdoor-gear-store/), 2026-12-03.
- [x] **P3 — Sneaker / footwear store** (`sneaker-store`): size-run variants, running/lifestyle/trail categories. — ✅ [implemented](./sneaker-store/), 2026-12-03.
- [x] **P3 — Cosmetics & skincare store** (`cosmetics-store`): shade variants, demo shade/care disclaimers. — ✅ [implemented](./cosmetics-store/), 2026-12-03.
- [x] **P3 — Plant nursery store** (`plant-nursery-store`): foliage/pot categories, pot-size variants, care caveats. — ✅ [implemented](./plant-nursery-store/), 2026-12-03.
- [x] **P3 — Kitchenware store** (`kitchenware-store`): cookware/prep specs with side-by-side comparison. — ✅ [implemented](./kitchenware-store/), 2026-12-03.
- [x] **P3 — Art supplies store** (`art-supplies-store`): color/paper/tools, set-size variants. — ✅ [implemented](./art-supplies-store/), 2026-12-03.
- [x] **P3 — Musical instrument store** (`music-instrument-store`): strings/keys/mics spec comparison. — ✅ [implemented](./music-instrument-store/), 2026-12-03.
- [x] **P3 — Wellness supplements store** (`wellness-supplements-store`): count variants, non-medical disclaimers. — ✅ [implemented](./wellness-supplements-store/), 2026-12-03.
- [x] **P3 — Coffee roastery store** (`coffee-roastery-store`): single-origin beans with roast/origin specs, brew gear. — ✅ [implemented](./coffee-roastery-store/), 2026-12-03.
- [x] **P3 — Eyewear store** (`eyewear-store`): sun/optical/accessories, frame-size specs and comparison. — ✅ [implemented](./eyewear-store/), 2026-12-03.

### App-style templates (productivity, no separate backend — canonical models only)

- [x] **P1 — Invoicing / expense tracker** (`invoice-expense-app`): clients, invoices, expenses; mirrors `checkovara`'s private-model pattern. — ✅ [implemented](./invoice-expense-app/), 2026-12-03.
- [x] **P2 — Kanban board** (`kanban-app`): boards, columns, cards, team assignment; complements `versatile-project-management-app`. — ✅ [implemented](./kanban-app/), 2026-12-03.
- [x] **P2 — Appointment scheduling app** (`scheduling-app`): services, availability, appointment requests with duplicate checks; reusable request UX for clinic/salon variants. — ✅ [implemented](./scheduling-app/), 2026-12-03.
- [x] **P2 — Inventory / stock manager** (`inventory-app`): items, stock counts, low-stock alerts as demo state. — ✅ [implemented](./inventory-app/), 2026-12-03.
- [x] **P3 — Habit tracker** (`habit-tracker-app`): habits, streaks, daily check-in views. — ✅ [implemented](./habit-tracker-app/), 2026-12-03.
- [x] **P3 — Notes app** (`notes-app`): notebooks, tags, search. — ✅ [implemented](./notes-app/), 2026-12-03.

---

## 2. Category coverage

What the 69 current entries already cover (do **not** duplicate — we already have 3× pulsefit
and 2× restaurant variants):

| Covered category | Existing templates |
| --- | --- |
| Beauty & spa | `aurora-beauty-lounge`, `beauty-salon` |
| Fitness & gym (5) | `fitness-coach-website-development`, `gym-website-with-sdk-integration`, `pulsefit-studio-website-design` ×3 |
| Food & drink (4) | `coffee-with-kian-website`, `restaurant-website-design-brief` ×2, `lotka-fresh-food-store` |
| Retail e-commerce (5) | `car-parts-e-commerce-website`, `clothing-ecommerce-with-marketing-psychology`, `morrow-and-moss`, `terra-and-thread`, `Petshop-store` |
| Health & medical | `clinic-website` |
| Travel & hospitality | `hotel-boutique-stay`, `travel-tour-operator` |
| Professional services | `law-firm-website`, `accounting-firm`, `insurance-agency` |
| Automotive services | `auto-service-garage` |
| Real estate | `haven-realty` |
| Education (courses) | `skillforge-academy` |
| Portfolio / studio (5) | `juno-park`, `maya-torres`, `lotka`, `Monograph-Atelier`, `demo-repository` |
| Business apps | `versatile-project-management-app`, `checkovara` |
| Events & weddings | `wedding-event-planner` |
| Media & publishing | `news-magazine`, `podcast-website` |
| Nonprofit & community | `nonprofit-charity` |
| Workspace & coworking | `coworking-space` |
| Home services | `home-services-cleaning` |
| Veterinary care | `vet-clinic` |
| Arts education | `music-dance-school` |
| Photography booking | `photo-studio-booking` |
| Jobs & recruitment | `job-board` |
| Kids & family | `kindergarten-website` |
| Sports & leisure | `sports-club` |
| Yoga & pilates | `yoga-studio` |
| Niche retail | `furniture-decor-store`, `jewelry-store`, `electronics-store`, `book-store`, `toys-store`, `outdoor-gear-store`, `sneaker-store`, `cosmetics-store`, `plant-nursery-store`, `kitchenware-store`, `art-supplies-store`, `music-instrument-store`, `wellness-supplements-store`, `coffee-roastery-store`, `eyewear-store`, `maison-corbeau` |
| Additional productivity apps | `invoice-expense-app`, `kanban-app`, `scheduling-app`, `inventory-app`, `habit-tracker-app`, `notes-app` |
| Canonical scaffold | `Boiler-plate` |

Previously uncovered categories — the remaining templates are now implemented as bilingual, SDK-ready demos.
Destination configuration and real persistence still require owner acceptance; see [TEMPLATE_DELIVERY.md](TEMPLATE_DELIVERY.md).

| Category | Status | Template idea (from §1) | Joorchin features showcased |
| --- | --- | --- | --- |
| Health & medical | ✅ [clinic-website](clinic-website/) | — | visit requests, doctor/team pages |
| Travel & hospitality | ✅ [hotel-boutique-stay](hotel-boutique-stay/) (hotel), [travel-tour-operator](travel-tour-operator/) (tours) | — | booking requests, rich galleries |
| Professional services (legal, accounting, insurance) | ✅ [law-firm-website](law-firm-website/) (legal), [accounting-firm](accounting-firm/) (accounting), [insurance-agency](insurance-agency/) (insurance) | — | consultation / introductory-call / coverage-review inquiries, team pages, FAQ |
| Automotive **services** (garage/repair) | ✅ [auto-service-garage](auto-service-garage/) | — | appointment requests, repair-process explainer |
| Media & publishing (news, blog, podcast) | ✅ [news-magazine](news-magazine/), [podcast-website](podcast-website/) | News / magazine | newsletter SDK, static articles and author routes |
| Events & weddings | ✅ [wedding-event-planner](wedding-event-planner/) | Wedding planner | portfolio + package inquiries |
| Nonprofit & community | ✅ [nonprofit-charity](nonprofit-charity/) | NGO / charity | volunteer sign-ups, campaigns |
| Workspace (coworking) | ✅ [coworking-space](coworking-space/) | Coworking space | membership + tour requests |
| Trades & home services | ✅ [home-services-cleaning](home-services-cleaning/) | Cleaning / plumbing | quote requests, service areas |
| Arts education (music, dance) | ✅ [music-dance-school](music-dance-school/) | Music/dance school | trial-lesson requests |
| Jobs & recruitment | ✅ [job-board](job-board/) | Job board | application inquiries |
| Kids & family | ✅ [kindergarten-website](kindergarten-website/) | Kindergarten | enrollment inquiries |
| Sports & leisure clubs | ✅ [sports-club](sports-club/) | Sports club | membership, fixtures |
| Wellness (yoga/pilates) | ✅ [yoga-studio](yoga-studio/) | Yoga studio | class schedule UX |
| Niche retail — 16 shops (furniture, jewelry, electronics, books, toys, outdoor, sneakers, cosmetics, plants, kitchenware, art supplies, instruments, supplements, coffee, eyewear, fashion atelier) | ✅ [furniture-decor-store](furniture-decor-store/), [jewelry-store](jewelry-store/), [electronics-store](electronics-store/), [book-store](book-store/), [toys-store](toys-store/), plus the ten second-wave shops | Furniture store | `ecommerce` plugin variants |
| Productivity apps beyond PM/cheques | ✅ [invoice-expense-app](invoice-expense-app/), [kanban-app](kanban-app/), [scheduling-app](scheduling-app/), [inventory-app](inventory-app/), [habit-tracker-app](habit-tracker-app/), [notes-app](notes-app/) | Invoicing, kanban | canonical models, permissions |

---

## 3. Checklist for every new template

0. **Bilingual from day one** (§0 standing rule): EN/FA copy dictionaries, language toggle,
   `lang`/`dir` switching, RTL styles, localized prices, `language` captured on writes —
   verify by toggling to فارسی and checking layout, dialogs and forms.
1. Copy `Boiler-plate` into a new root directory; keep platform files byte-for-byte unchanged
   (`joorchin/contracts/native-scaffold.json` hashes must still pass).
2. Implement pages under `src/pages/**/*.jsx`; visitor pages use only
   `@/api/joorchin` / `@/api/plugins/*` — never `@/api/backoffice/*`, never a custom backend.
3. Declare models/permissions in `joorchin/models.json`, images under `public/images/` +
   `joorchin/assets.json` via `image(key)`.
4. Register the directory in [templates.json](templates.json) with `"framework": "react-vite"`
   and add a row to the [README.md](README.md) table.
5. Validate: `pnpm test`, `pnpm build`, `pnpm export:joorchin`, `pnpm export:bundle` inside the
   template, then the repo-wide checks from §0.
6. Ship demo content clearly labeled as preview state (carts/wishlists stay local; no fabricated
   successful writes, prices or orders), per [PARITY.md](PARITY.md).

---

## 4. Boiler-plate refresh 2026-12-10 — update every app to scaffold `13446e7c…`

The HEAD commit refreshed **Boiler-plate** (delivered-SDK refresh plus mock backend, site lint,
first-frame route check, dashboard example, brief types, design and quality guides).
The audit (`node scripts/check-templates.mjs`) is red for **67 native templates** still pinned
to scaffold `031f35a1…`; `Boiler-plate`, `lotka` and `Monograph-Atelier` (byf) already pass.

### Phase A — shared refresh (scripted across all 67)

- [x] A1 Copy the 147 protected scaffold files + `joorchin/contracts/native-scaffold.json` from `Boiler-plate`; bump `joorchin/project.json` `scaffoldRevision` to `13446e7c…`.
- [x] A2 Refresh shared tooling: `scripts/check-compat.mjs` (now runs internal-links + site-lint), `scripts/{site-lint,internal-links,mock-backend,dev-mock,check-routes,examples.test}.mjs` + tests, `joorchin/contracts/compatibility.mjs`.
- [x] A3 Copy new docs/examples: `docs/{SDK_GUIDE,QUALITY,BRIEF_TYPES,PLATFORM_CHANGES,PORTING,REPOSITORY_CONTRACT}.md`, `examples/{README.md,bookings.md,projects/,dashboard/}` (per-app `AGENTS.md`, `README.md`, `JOORCHIN_INTEGRATION.md`, `docs/ARENA_PROMPT.md`, `DESIGN.md` when already filled stay untouched).
- [x] A4 Copy the full delivered plugin-client catalog `src/api/plugins/*`, `joorchin/contracts/{plugin-catalog,plugins.schema}.json`, `joorchin/plugins.json` when missing.
- [x] A5 `package.json`: version `1.0.118`, `react-router-dom ^7.18.5`, drop `@joorchin/client-sdk` (danjeh); keep app-specific deps.
- [x] A6 Authored code: replace every direct `VITE_APP_ID` read with `APP_ID` from `@/api/joorchin` (~110 files across 65 apps), reword comments/messages.
- [x] A7 Special refactors: `danjeh-home-design` (BYF client-sdk → delivered SDK + `/admin/login`), `fitness-coach`/`gym` (`backendConfig.serverUrl`), `demo-repository` (wire the declared `inquiry` model), root `tests/template-migrations.test.mjs` `loadServices` harness (inject `APP_ID`).
- [x] A8 Repo contract green: `node scripts/check-templates.mjs` + `node --test tests/template-migrations.test.mjs` + `node --test tests/new-templates.test.mjs`.

### Phase B — per-app verification, one by one (install → check → test → build → run)

Each app: `pnpm install` → `pnpm check:joorchin` (new site-lint + internal links) → `pnpm test`
(now includes first-frame render of every page) → `pnpm build` → fix fallout → run
`node scripts/dev-mock.mjs` so the pages are live-previewable.

- [x] `auto-service-garage`
- [x] `aurora-beauty-lounge`
- [x] `beauty-salon`
- [x] `car-parts-e-commerce-website`
- [x] `checkovara`
- [x] `clinic-website`
- [x] `clothing-ecommerce-with-marketing-psychology`
- [x] `coffee-with-kian-website`
- [x] `danjeh-home-design`
- [x] `demo-repository`
- [x] `fitness-coach-website-development`
- [x] `gym-website-with-sdk-integration`
- [x] `haven-realty`
- [x] `hotel-boutique-stay`
- [x] `juno-park`
- [x] `law-firm-website`
- [x] `lotka-fresh-food-store`
- [x] `maya-torres`
- [x] `morrow-and-moss`
- [x] `Petshop-store`
- [x] `pulsefit-studio-website-design`
- [x] `pulsefit-studio-website-design-2`
- [x] `pulsefit-studio-website-design-3`
- [x] `restaurant-website-design-brief`
- [x] `restaurant-website-design-brief-2`
- [x] `skillforge-academy`
- [x] `terra-and-thread`
- [x] `travel-tour-operator`
- [x] `versatile-project-management-app`
- [x] `wedding-event-planner`
- [x] `news-magazine`
- [x] `podcast-website`
- [x] `nonprofit-charity`
- [x] `coworking-space`
- [x] `home-services-cleaning`
- [x] `vet-clinic`
- [x] `music-dance-school`
- [x] `photo-studio-booking`
- [x] `job-board`
- [x] `kindergarten-website`
- [x] `sports-club`
- [x] `yoga-studio`
- [x] `furniture-decor-store`
- [x] `jewelry-store`
- [x] `ecommerce-store`
- [x] `electronics-store`
- [x] `book-store`
- [x] `toys-store`
- [x] `invoice-expense-app`
- [x] `kanban-app`
- [x] `scheduling-app`
- [x] `inventory-app`
- [x] `habit-tracker-app`
- [x] `notes-app`
- [x] `accounting-firm`
- [x] `insurance-agency`
- [x] `outdoor-gear-store`
- [x] `sneaker-store`
- [x] `cosmetics-store`
- [x] `plant-nursery-store`
- [x] `kitchenware-store`
- [x] `art-supplies-store`
- [x] `music-instrument-store`
- [x] `wellness-supplements-store`
- [x] `coffee-roastery-store`
- [x] `eyewear-store`
- [x] `maison-corbeau`
- [x] `lotka`
- [x] `Monograph-Atelier`

### Done

- [x] A0 Diagnose: audit lists 1430 errors — 67× (revision + 20 protected files) plus ~110 authored `VITE_APP_ID`/`/api/v1`/`client-sdk` violations; new lint/link checks affect 42 apps (60 unused-model, 24 broken links, 13 hard-coded contact, 9 `sortOrder` index, 1 CSS var).
