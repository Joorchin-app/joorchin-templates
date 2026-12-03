# restaurant-website-design-brief — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `restaurant-website-design-brief/index.html`: /src/main.tsx

- `restaurant-website-design-brief/src/App.tsx`: /, /menu, /reservations

- `restaurant-website-design-brief/src/pages/Home.tsx`

- `restaurant-website-design-brief/src/pages/Menu.tsx`: /, /#reserve

- `restaurant-website-design-brief/src/pages/Reservations.tsx`: /, /#reserve

### Data, persistence and services

- `restaurant-website-design-brief/src/components/ReservationForm.tsx`: ReservationForm; 

- `restaurant-website-design-brief/src/config/images.ts`: ImageEntry, IMAGE_MANIFEST, ImageKey; 

- `restaurant-website-design-brief/src/lib/api.ts`: createReservation, listReservations, getLocale; localStorage.getItem; localStorage.setItem

- `restaurant-website-design-brief/src/lib/data.ts`: Review, Reservation, NewReservation, getMenu, getReviews; 

- `restaurant-website-design-brief/src/lib/hours.ts`: MINUTES, hoursForDate, slotsForDate, toISODate, todayISO, addDays, nextOpenDate, isValidISODate; 

- `restaurant-website-design-brief/src/lib/images.ts`: ImageOptions, image, imageAlt; 

- `restaurant-website-design-brief/src/lib/router.tsx`: Route, parseHash, navigate, scrollToId, useRoute, Link, RouterProvider, useCurrentPath; 

### Assets, content and environment

- src/locales: `src/locales/en.json`, `src/locales/fa.json`

- src/i18n: `src/i18n/I18nProvider.tsx`, `src/i18n/config.ts`, `src/i18n/dictionaries.ts`, `src/i18n/format.ts`, `src/i18n/translate.ts`

- src/data: `src/data/menu.ts`, `src/data/restaurant.ts`

- joorchin: `joorchin/assets.json`, `joorchin/models.json`, `joorchin/project.json`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/LanguageSwitcher.tsx`: `Props`: `tone: "light" | "dark"`, `className: string`, `variant: "pill" | "inline"`
- `src/components/MenuPreview.tsx`: `Props`: `menu: MenuBundle`, `compact: boolean`, `showFilters: boolean`, `searchable: boolean`, `stacked: boolean`, `id: string`
- `src/components/ReservationForm.tsx`: `Fields`: `date: string`, `time: string`, `partySize: string`, `name: string`, `email: string`, `phone: string`, `occasion: string`, `notes: string`
- `src/components/Reveal.tsx`: `Props`: `children: ReactNode`, `className: string`, `delay: number`, `as: "div" | "section" | "article" | "li" | "figure" | "header"`
- `src/config/images.ts`: `ImageEntry`: `file: string`, `src: string`, `alt: string`, `credit: string`
- `src/data/menu.ts`: `MenuItem`: `id: number`, `slug: string`, `sectionSlug: string`, `name: string`, `description: string`, `priceCents: number`, `tags: string[]`, `signature: boolean`, `available: boolean`, `sortOrder: number`; `MenuSection`: `slug: string`, `title: string`, `blurb: string`, `sortOrder: number`, `items: MenuItem[]`; `SeedItem`: `slug: string`, `section: string`, `name: string`, `nameFa: string`, `description: string`, `descriptionFa: string`, `priceCents: number`, `tags: string[]`, `signature: boolean`
- `src/data/restaurant.ts`: `DayHours`: `index: number`, `closed: boolean`, `segments: Array<{ open: string`
- `src/i18n/translate.ts`: `I18nValue`: `locale: Locale`, `dir: "ltr" | "rtl"`, `t: Translator["t"]`, `list: Translator["list"]`, `items: Translator["items"]`, `setLocale: (locale: Locale) => void`
- `src/lib/data.ts`: `Review`: `id: number`, `author: string`, `meta: string`, `rating: number`, `body: string`, `source: string`, `sortOrder: number`; `Reservation`: `id: number`, `code: string`, `name: string`, `email: string`, `phone: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `locale: string`, `status: string`, `createdAt: string`; `NewReservation`: `name: string`, `email: string`, `phone: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `locale: Locale`
