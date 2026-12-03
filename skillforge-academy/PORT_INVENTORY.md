# skillforge-academy — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `skillforge-academy/index.html`: /%3E%3C/svg%3E, /src/main.tsx

- `skillforge-academy/src/App.tsx`

- `skillforge-academy/src/pages/Dashboard.tsx`: /courses

- `skillforge-academy/src/pages/Home.tsx`: /courses

- `skillforge-academy/src/pages/course/[slug].tsx`: /, /courses, /dashboard

- `skillforge-academy/src/pages/courses/index.tsx`

- `skillforge-academy/src/pages/paths/[slug].tsx`: /, /courses, /dashboard

### Data, persistence and services

- `skillforge-academy/src/lib/i18n.tsx`: Locale, LOCALES, DEFAULT_LOCALE, LOCALE_STORAGE_KEY, I18nValue, I18nUnavailableError, createNullI18nValue, I18nContext, isLocale, useI18n, translate, detectLocale, I18nProvider, L, bi, pick, fmt, formatNumber, fmtMinutes, currentLocale, tl, useT; localStorage.getItem

- `skillforge-academy/src/lib/images.ts`: image; 

- `skillforge-academy/src/lib/money.ts`: CURRENCY, formatMoney; 

- `skillforge-academy/src/lib/page-routes.ts`: PAGES, matchPage; 

- `skillforge-academy/src/lib/router.tsx`: ParamsProvider, useParams, Route, parseHash, navigate, scrollToId, goToSection, consumePendingSection, useRoute, Link; 

- `skillforge-academy/src/lib/store.tsx`: Enrollment, ToastKind, Toast, StoreProvider, useStore; localStorage.getItem; localStorage.setItem

### Assets, content and environment

- public: `public/images/course-figma.jpg`, `public/images/course-html-css.jpg`, `public/images/course-javascript.jpg`, `public/images/course-python.jpg`, `public/images/course-sql.jpg`, `public/images/course-ux.jpg`, `public/images/hero.jpg`, `public/images/path-data.jpg`, `public/images/path-ux.jpg`, `public/images/path-web.jpg`

- src/assets: `src/assets/course-figma.jpg`, `src/assets/course-html-css.jpg`, `src/assets/course-javascript.jpg`, `src/assets/course-python.jpg`, `src/assets/course-sql.jpg`, `src/assets/course-ux.jpg`, `src/assets/hero.jpg`, `src/assets/images.ts`, `src/assets/path-data.jpg`, `src/assets/path-ux.jpg`, `src/assets/path-web.jpg`

- src/fonts: `src/fonts/OFL-Vazirmatn.txt`

- src/locales: `src/locales/en.json`, `src/locales/fa.json`

- src/data: `src/data/builders.ts`, `src/data/courses-data.ts`, `src/data/courses-ux.ts`, `src/data/courses-web.ts`, `src/data/courses.ts`, `src/data/dashboard.ts`, `src/data/instructors.ts`, `src/data/paths.ts`

- joorchin: `joorchin/assets.json`, `joorchin/models.json`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/ErrorBoundary.tsx`: `Props`: `state: State = { error: null }`
- `src/components/ui.tsx`: `AccordionItem`: `id: string`, `title: string`, `meta: ReactNode`, `content: string`
- `src/data/courses.ts`: `Lesson`: `title: L`, `type: LessonType`, `minutes: number`, `free: boolean`; `Module`: `title: L`, `summary: L`, `lessons: Lesson[]`; `Review`: `name: L`, `role: L`, `rating: number`, `date: L`, `text: L`; `Course`: `slug: string`, `title: L`, `tagline: L`, `path: PathId`, `level: Level`, `instructor: Instructor`, `durationLabel: L`, `hours: number`, `rating: number`, `reviewCount: number`, `students: number`, `price: number`, `originalPrice: number`, `thumbnail: string`, `bestseller: boolean`, `updated: L`, `ratingBreakdown: number[]`, `outcomes: L[]`, `audience: L[]`, `includes: L[]`, `syllabus: Module[]`, `reviews: Review[]`
- `src/data/dashboard.ts`: `ScheduledItem`: `id: string`, `courseSlug: string`, `title: L`, `type: LessonType`, `time: L`, `minutes: number`; `DayPlan`: `label: L`, `date: L`, `today: boolean`, `rest: boolean`, `items: ScheduledItem[]`; `GoalDay`: `label: string`, `done: boolean`, `today: boolean`; `Activity`: `text: L`, `meta: L`, `kind: "lesson" | "quiz" | "enroll" | "cert"`
- `src/data/instructors.ts`: `Instructor`: `name: L`, `title: L`, `bio: L`, `highlights: L[]`, `stats: { courses: number`
- `src/data/paths.ts`: `LearningPath`: `id: PathId`, `slug: string`, `name: L`, `tagline: L`, `description: L`, `image: string`, `weeks: number`, `hoursPerWeek: number`, `courses: string[]`, `skills: L[]`, `outcomes: L[]`, `roles: L[]`
- `src/lib/i18n.tsx`: `I18nValue`: `locale: Locale`, `setLocale: (locale: Locale) => void`, `unavailable: boolean`, `t: (key: string) => string`; `L`: `en: string`, `fa: string`
- `src/lib/images.ts`: `DeclaredImage`: `file: string`
- `src/lib/page-routes.ts`: `DiscoveredPage`: `path: string`, `segments: string[]`, `paramCount: number`, `Component: ComponentType`
- `src/lib/router.tsx`: `Route`: `path: string`, `segments: string[]`, `query: URLSearchParams`
- `src/lib/store.tsx`: `Enrollment`: `slug: string`, `enrolledAt: string`, `progress: number`; `Toast`: `id: number`, `message: string`, `kind: ToastKind`; `StoreValue`: `enrollments: Record<string, Enrollment>`, `enroll: (slug: string) => void`, `enrollMany: (slugs: string[]) => void`, `isEnrolled: (slug: string) => boolean`, `toasts: Toast[]`, `notify: (message: string, kind?: ToastKind) => void`, `dismiss: (id: number) => void`
