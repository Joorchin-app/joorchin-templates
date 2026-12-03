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
      install step is required first.) Last passed 2026-12-03 for 32 entries.
- [x] Current state: all 32 entries in [templates.json](templates.json) are `framework: "react-vite"`
      and [PARITY.md](PARITY.md) reports the 16 non-native apps migrated onto the scaffold.
      No app is currently *not* based on `Boiler-plate`.
- [ ] Keep it that way: if a template drifts (missing `joorchin/project.json`, edited protected
      scaffold files, hash mismatch), it fails the audit above — fix or revert it before adding
      anything new. `Boiler-plate` itself and `Joorchin-Template` (second copy of the canonical
      starter) are references, not user-facing templates.

---

## 1. Apps that can be useful — new templates to build

Each idea fills an uncovered category (see §2), is a fresh directory based on `Boiler-plate`,
and gets a `templates.json` entry. Priority: **P1** = highest demand / best platform showcase.

### Site templates

- [x] **P1 — Hotel / boutique stay** — ✅ **done:** [hotel-boutique-stay](hotel-boutique-stay/) (2026-12-03) — bilingual EN/FA, stay requests via `stayrequest` model.
- [x] **P1 — Medical / dental clinic** — ✅ **done:** [clinic-website](clinic-website/) (2026-12-03) — bilingual EN/FA, visit requests via `visitrequest` model.
- [x] **P1 — Travel agency / tour operator** — ✅ **done:** [travel-tour-operator](travel-tour-operator/) (2026-12-03) — bilingual EN/FA, tour booking requests via `bookingrequest` model.
- [x] **P1 — Law firm / professional practice** — ✅ **done:** [law-firm-website](law-firm-website/) (2026-12-03) — bilingual EN/FA, consultation requests via `consultationrequest` model.
- [x] **P1 — Auto repair garage / service center** — ✅ **done:** [auto-service-garage](auto-service-garage/) (2026-12-03) — bilingual EN/FA, sample service pricing, preferred arrival windows via private `servicerequest` inquiries, explanatory repair journey (not live status).
- [ ] **P2 — Wedding & event planner** (`wedding-event-planner`): services, portfolio gallery, package inquiry. Fills events.
- [ ] **P2 — News / magazine** (`news-magazine`): articles, categories, author pages, newsletter via the delivered SDK. Fills media & publishing.
- [ ] **P2 — Podcast site** (`podcast-website`): episodes, shows, subscribe links, contact. Fills media & publishing.
- [ ] **P2 — Nonprofit / NGO** (`nonprofit-charity`): mission, programs, volunteer sign-up (inquiry), donation drives as demo content. Fills nonprofit.
- [ ] **P2 — Coworking space** (`coworking-space`): memberships, spaces, tour booking request. Fills workspace.
- [ ] **P2 — Home services business** (`home-services-cleaning`): service catalog, quote request, service areas. Fills trades & home services.
- [ ] **P2 — Veterinary clinic** (`vet-clinic`): services, team, appointment requests, pet-care guides. Fills health (pets) — complements `Petshop-store`.
- [ ] **P3 — Music / dance school** (`music-dance-school`): classes, teachers, trial-lesson requests, recital calendar. Fills arts education.
- [ ] **P3 — Photography studio with session booking** (`photo-studio-booking`): portfolio, packages, session-request flow. Fills creative services with real booking UX.
- [ ] **P3 — Job board** (`job-board`): postings, filters, application form (inquiry model), employer pages. Fills jobs & recruitment.
- [ ] **P3 — Kids / daycare / kindergarten** (`kindergarten-website`): programs, staff, enrollment inquiry. Fills kids & family.
- [ ] **P3 — Sports club** (`sports-club`): teams, fixtures, membership, news. Fills sports & leisure.
- [ ] **P3 — Yoga / pilates studio** (`yoga-studio`): schedule, class passes intro, instructor bios. Fills wellness (distinct tone from gym/fitness).

### Shop / e-commerce templates (exercise the `ecommerce` plugin pattern)

- [ ] **P2 — Furniture & interior decor store** (`furniture-decor-store`): collections, room sets, lookbook.
- [ ] **P2 — Jewelry store** (`jewelry-store`): collections, materials/care guides, product variants.
- [ ] **P3 — Electronics store** (`electronics-store`): spec-driven product pages, comparisons.
- [ ] **P3 — Book store / stationery** (`book-store`): genres, staff picks, events.
- [ ] **P3 — Toys & kids store** (`toys-store`): age filters, gift guides.

### App-style templates (productivity, no separate backend — canonical models only)

- [ ] **P1 — Invoicing / expense tracker** (`invoice-expense-app`): clients, invoices, expenses; mirrors `checkovara`'s private-model pattern.
- [ ] **P2 — Kanban board** (`kanban-app`): boards, columns, cards, team assignment; complements `versatile-project-management-app`.
- [ ] **P2 — Appointment scheduling app** (`scheduling-app`): services, availability, booked slots; reusable booking UX for clinic/salon variants.
- [ ] **P2 — Inventory / stock manager** (`inventory-app`): items, stock counts, low-stock alerts as demo state.
- [ ] **P3 — Habit tracker** (`habit-tracker-app`): habits, streaks, daily check-in views.
- [ ] **P3 — Notes app** (`notes-app`): notebooks, tags, search.

---

## 2. Categories of sites not covered yet

What the 32 current entries already cover (do **not** duplicate — we already have 3× pulsefit
and 2× restaurant variants):

| Covered category | Existing templates |
| --- | --- |
| Beauty & spa | `aurora-beauty-lounge`, `beauty-salon` |
| Fitness & gym (5) | `fitness-coach-website-development`, `gym-website-with-sdk-integration`, `pulsefit-studio-website-design` ×3 |
| Food & drink (4) | `coffee-with-kian-website`, `restaurant-website-design-brief` ×2, `lotka-fresh-food-store` |
| Retail e-commerce (5) | `car-parts-e-commerce-website`, `clothing-ecommerce-with-marketing-psychology`, `morrow-and-moss`, `terra-and-thread`, `Petshop-store` |
| Health & medical | `clinic-website` |
| Travel & hospitality | `hotel-boutique-stay`, `travel-tour-operator` |
| Professional services | `law-firm-website` |
| Automotive services | `auto-service-garage` |
| Real estate | `haven-realty` |
| Education (courses) | `skillforge-academy` |
| Portfolio / studio (5) | `juno-park`, `maya-torres`, `lotka`, `Monograph-Atelier`, `demo-repository` |
| Business apps | `versatile-project-management-app`, `checkovara` |
| Canonical scaffolds | `Boiler-plate`, `Joorchin-Template` |

Not covered — fill these before adding more variants of covered categories:

| Missing category | Status | First template idea (from §1) | Joorchin features to showcase |
| --- | --- | --- | --- |
| Health & medical | ✅ [clinic-website](clinic-website/) | — | visit requests, doctor/team pages |
| Travel & hospitality | ✅ [hotel-boutique-stay](hotel-boutique-stay/) (hotel), [travel-tour-operator](travel-tour-operator/) (tours) | — | booking requests, rich galleries |
| Professional services (legal, accounting, insurance) | ✅ [law-firm-website](law-firm-website/) (legal) | next: accounting/insurance | consultation inquiries, team pages |
| Automotive **services** (garage/repair) | ✅ [auto-service-garage](auto-service-garage/) | — | appointment requests, repair-process explainer |
| Media & publishing (news, blog, podcast) | ❌ none | News / magazine | newsletter SDK, article models |
| Events & weddings | ❌ none | Wedding planner | portfolio + package inquiries |
| Nonprofit & community | ❌ none | NGO / charity | volunteer sign-ups, campaigns |
| Workspace (coworking) | ❌ none | Coworking space | membership + tour requests |
| Trades & home services | ❌ none | Cleaning / plumbing | quote requests, service areas |
| Arts education (music, dance) | ❌ none | Music/dance school | trial-lesson requests |
| Jobs & recruitment | ❌ none | Job board | application inquiries |
| Kids & family | ❌ none | Kindergarten | enrollment inquiries |
| Sports & leisure clubs | ❌ none | Sports club | membership, fixtures |
| Wellness (yoga/pilates) | ⚠️ only gym-style fitness | Yoga studio | class schedule UX |
| Niche retail (furniture, jewelry, electronics, books, toys) | ⚠️ only fashion/parts/pets/food | Furniture store | `ecommerce` plugin variants |
| Productivity apps beyond PM/cheques | ⚠️ only 2 apps | Invoicing, kanban | canonical models, permissions |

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
