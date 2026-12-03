# fitness-coach-website-development — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `fitness-coach-website-development/index.html`: /src/main.tsx

- `fitness-coach-website-development/src/App.tsx`

### Data, persistence and services

- `fitness-coach-website-development/src/lib/backend.ts`: BackendStatus, getStatus, onStatus, ReadResult, listRecords, LeadInput, WriteResult, submitLead, subscribe, Slot, getAvailability, bookSlot, backendConfig; import.meta.env.VITE_JOORCHIN_APP_ID; import.meta.env.VITE_JOORCHIN_SERVER_URL

### Assets, content and environment

- src/assets: `src/assets/chalk-detail.jpg`, `src/assets/gym-floor.jpg`, `src/assets/hero-coach.jpg`, `src/assets/platform.jpg`

- src/data: `src/data/seed.ts`

- Environment references: VITE_JOORCHIN_APP_ID, VITE_JOORCHIN_SERVER_URL. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/data/seed.ts`: `Program`: `id: string`, `lane: string`, `name: string`, `kicker: string`, `blurb: string`, `duration: string`, `cadence: string`, `price: string`, `includes: string[]`, `image: string`
- `src/lib/backend.ts`: `LeadInput`: `kind: "starter" | "call"`, `name: string`, `email: string`, `phone: string`, `goal: string`, `slot: string`, `source: string`; `WriteResult`: `ok: boolean`, `reference: string`, `live: boolean`, `message: string`; `Slot`: `id: string`, `startsAt: string`, `label: string`, `dayLabel: string`, `timeLabel: string`, `durationMinutes: number`, `available: boolean`, `live: boolean`
