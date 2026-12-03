# gym-website-with-sdk-integration — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `gym-website-with-sdk-integration/index.html`: /src/main.tsx

- `gym-website-with-sdk-integration/src/App.tsx`

### Data, persistence and services

- `gym-website-with-sdk-integration/src/lib/backend.ts`: backend, backendConfig, BackendStatus, pingBackend, RemotePlan, fetchPlans, LeadPayload, SubmitOutcome, queuedLeadCount, submitLead, flushLeadQueue; localStorage.getItem; localStorage.setItem

- `gym-website-with-sdk-integration/src/lib/data.ts`: SECTIONS, STATS, PRINCIPLES, Program, PROGRAMS, ClassKey, CLASS_NAMES, CLASS_META, DAYS, TIMETABLE, COACHES, Plan, PLANS, QUOTES, EQUIPMENT, FAQS, HOURS; 

### Assets, content and environment

- public: `public/images/coaches.jpg`, `public/images/entrance.jpg`, `public/images/floor-detail.jpg`, `public/images/hero-floor.jpg`, `public/images/prog-conditioning.jpg`, `public/images/prog-hypertrophy.jpg`, `public/images/prog-olympic.jpg`, `public/images/prog-recovery.jpg`, `public/images/prog-strength.jpg`, `public/images/proof.jpg`

- Environment references: VITE_JOORCHIN_APP_ID, VITE_JOORCHIN_SERVER_URL. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/lib/backend.ts`: `RemotePlan`: `id: string`, `name: string`, `price: number`, `interval: "month" | "year"`, `blurb: string`, `features: string[]`; `LeadPayload`: `fullName: string`, `email: string`, `phone: string`, `goal: string`, `level: string`, `startDate: string`, `source: string`
- `src/lib/data.ts`: `Program`: `index: string`, `name: string`, `meta: string`, `detail: string`, `image: string`; `Plan`: `id: string`, `name: string`, `price: number`, `blurb: string`, `features: string[]`, `featured: boolean`
