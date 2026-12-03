# restaurant-website-design-brief-2 — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `restaurant-website-design-brief-2/index.html`: /src/main.tsx

- `restaurant-website-design-brief-2/src/App.tsx`: /, /menu, /reservations

- `restaurant-website-design-brief-2/src/pages/Home.tsx`

- `restaurant-website-design-brief-2/src/pages/Menu.tsx`

- `restaurant-website-design-brief-2/src/pages/NotFound.tsx`: /en, /fa

- `restaurant-website-design-brief-2/src/pages/Reservations.tsx`

### Data, persistence and services

- `restaurant-website-design-brief-2/src/components/ReservationForm.tsx`: ReservationForm; 

- `restaurant-website-design-brief-2/src/lib/api.ts`: createReservation, listReservations, resolveLocale; localStorage.getItem; localStorage.setItem

- `restaurant-website-design-brief-2/src/lib/data.ts`: Review, Reservation, NewReservation, getMenu, getReviews; 

- `restaurant-website-design-brief-2/src/lib/hours.ts`: formatClock, dayLabel, formatPrice, hoursForDate, slotsForDate, toISODate, todayISO, addDays, prettyDate, nextOpenDate, isValidISODate; 

- `restaurant-website-design-brief-2/src/lib/router.tsx`: Route, parseHash, navigate, scrollToId, useRoute, Link, RouterProvider, useCurrentPath; 

### Assets, content and environment

- src/i18n: `src/i18n/config.ts`, `src/i18n/dictionaries/en.ts`, `src/i18n/dictionaries/fa.ts`

- src/data: `src/data/menu.fa.ts`, `src/data/menu.ts`, `src/data/restaurant.ts`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/MenuPreview.tsx`: `Props`: `menu: MenuBundle`, `locale: Locale`, `compact: boolean`, `showFilters: boolean`, `searchable: boolean`, `stacked: boolean`, `id: string`
- `src/components/ReservationForm.tsx`: `Fields`: `service: string`, `date: string`, `time: string`, `partySize: string`, `name: string`, `email: string`, `phone: string`, `occasion: string`, `notes: string`
- `src/components/Reveal.tsx`: `Props`: `children: ReactNode`, `className: string`, `delay: number`, `as: "div" | "section" | "article" | "li" | "figure" | "header"`
- `src/data/menu.ts`: `MenuItem`: `id: number`, `slug: string`, `sectionSlug: string`, `name: string`, `description: string`, `nameFa: string`, `descriptionFa: string`, `priceCents: number`, `tags: string[]`, `signature: boolean`, `available: boolean`, `sortOrder: number`; `MenuSection`: `slug: string`, `title: string`, `blurb: string`, `titleFa: string`, `blurbFa: string`, `sortOrder: number`, `items: MenuItem[]`
- `src/data/restaurant.ts`: `DayHours`: `day: string`, `short: string`, `index: number`, `closed: boolean`, `segments: Array<{ open: string`
- `src/lib/data.ts`: `Review`: `id: number`, `author: string`, `meta: string`, `metaFa: string`, `rating: number`, `body: string`, `bodyFa: string`, `source: string`, `sortOrder: number`; `Reservation`: `id: number`, `code: string`, `name: string`, `email: string`, `phone: string`, `service: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `status: string`, `createdAt: string`; `NewReservation`: `name: string`, `email: string`, `phone: string`, `service: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `locale: Locale`
