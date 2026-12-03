# pulsefit-studio-website-design-3 — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `pulsefit-studio-website-design-3/index.html`: /%3E%3C/svg%3E, /src/main.tsx

- `pulsefit-studio-website-design-3/src/App.tsx`

- `pulsefit-studio-website-design-3/src/pages/Home.jsx`

### Data, persistence and services

- `pulsefit-studio-website-design-3/src/components/Booking.jsx`: ; import.meta.env.VITE_APP_ID

- `pulsefit-studio-website-design-3/src/config/site.js`: siteConfig; 

- `pulsefit-studio-website-design-3/src/lib/asset-url.js`: ASSET_IMAGE_MAX_BYTES, permalinkFromHostedName, buildAssetServeQueryString, buildAssetServePath, buildPublicAssetUrl, permalinkFromAssetUrl, normalizeAssetUploadResult, assetUrlFromUploadResponse; 

- `pulsefit-studio-website-design-3/src/lib/copy.js`: fillTemplate, localDigits, useCopy; 

- `pulsefit-studio-website-design-3/src/lib/i18n-context.js`: I18nContext, useI18n, NullI18nProvider, PendingI18nProvider, useControlDirection; 

- `pulsefit-studio-website-design-3/src/lib/i18n-unavailable.js`: I18nUnavailableError, createNullI18nValue; 

- `pulsefit-studio-website-design-3/src/lib/images.js`: image; import.meta.env.BASE_URL; import.meta.env.VITE_APP_ID

- `pulsefit-studio-website-design-3/src/lib/locale.js`: LOCALE_STORAGE_KEY, LOCALES, readInitialLocale, saveLocale; localStorage.getItem; localStorage.setItem

- `pulsefit-studio-website-design-3/src/lib/schedule.js`: todayIndex, addMinutes, clockParts, nextOccurrence, isoDate, formatDayLabel, formatCountdown, nextOpenSession, upcomingSessions, firstAvailableSessionId, downloadIcs; 

- `pulsefit-studio-website-design-3/src/lib/utils.js`: cn; 

### Assets, content and environment

- public: `public/fonts/README.md`, `public/fonts/alexandria-OFL.txt`, `public/fonts/almarai-OFL.txt`, `public/fonts/amiri-OFL.txt`, `public/fonts/aref-ruqaa-OFL.txt`, `public/fonts/cairo-OFL.txt`, `public/fonts/catalog.json`, `public/fonts/changa-OFL.txt`, `public/fonts/cormorant-garamond-OFL.txt`, `public/fonts/el-messiri-OFL.txt`, `public/fonts/fraunces-OFL.txt`, `public/fonts/ibm-plex-sans-arabic-OFL.txt`, `public/fonts/lalezar-OFL.txt`, `public/fonts/lateef-OFL.txt`, `public/fonts/latin-catalog.json`, `public/fonts/manrope-OFL.txt`, `public/fonts/markazi-text-OFL.txt`, `public/fonts/mirza-OFL.txt`, `public/fonts/noto-kufi-arabic-OFL.txt`, `public/fonts/noto-naskh-arabic-OFL.txt`, `public/fonts/noto-sans-arabic-OFL.txt`, `public/fonts/outfit-OFL.txt`, `public/fonts/reem-kufi-OFL.txt`, `public/fonts/scheherazade-new-OFL.txt`, `public/fonts/sora-OFL.txt`, `public/images/booking-kettlebell.webp`, `public/images/class-boxburn.webp`, `public/images/class-burn45.webp`, `public/images/class-ironhour.webp`, `public/images/class-liftlab.webp`, `public/images/class-powerflow.webp`, `public/images/class-restore.webp`, `public/images/hero-training.webp`, `public/images/story-daniel-after.webp`, `public/images/story-daniel-before.webp`, `public/images/story-linda-after.webp`, `public/images/story-linda-before.webp`, `public/images/story-sasha-after.webp`, `public/images/story-sasha-before.webp`, `public/images/trainer-jade.webp`, `public/images/trainer-kai.webp`, `public/images/trainer-marcus.webp`, `public/images/trainer-sofia.webp`

- src/locales: `src/locales/en.json`, `src/locales/fa.json`

- joorchin: `joorchin/assets.json`, `joorchin/contracts/LICENSE.md`, `joorchin/contracts/assets.schema.json`, `joorchin/contracts/compatibility.mjs`, `joorchin/contracts/models.schema.json`, `joorchin/contracts/native-scaffold.json`, `joorchin/contracts/project.schema.json`, `joorchin/models.json`, `joorchin/project.json`

- Environment references: VITE_APP_ID. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.
