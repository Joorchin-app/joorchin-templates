# coffee-with-kian-website — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `coffee-with-kian-website/index.html`: /src/main.tsx

- `coffee-with-kian-website/src/App.tsx`

### Data, persistence and services

- `coffee-with-kian-website/src/lib/api.ts`: LeadInput, submitLead, submitOrder, subscribe; localStorage.getItem; localStorage.setItem

- `coffee-with-kian-website/src/lib/catalog.ts`: Product, fallbackBeans, fallbackMachines, processSteps, packages, testimonials, faqs, stats, navLinks, money; 

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/cart.tsx`: `CartLine`: `slug: string`, `name: string`, `price: number`, `unit: string | null`, `qty: number`; `CartCtx`: `lines: CartLine[]`, `open: boolean`, `count: number`, `subtotal: number`, `setOpen: (v: boolean) => void`, `add: (l: Omit<CartLine, "qty">) => void`, `setQty: (slug: string, qty: number) => void`, `remove: (slug: string) => void`, `clear: () => void`
- `src/lib/api.ts`: `LeadInput`: `name: string`, `email: string`, `phone: string`, `project: string`, `message: string`, `estimate: string`
- `src/lib/catalog.ts`: `Product`: `slug: string`, `name: string`, `category: "bean" | "machine" | "accessory"`, `origin: string | null`, `process: string | null`, `roast: string | null`, `notes: string | null`, `blurb: string | null`, `price: number`, `unit: string | null`, `score: number | null`, `stock: number | null`, `specs: Array<[string, string]>`
