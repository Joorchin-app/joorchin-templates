# pulsefit-studio-website-design-2 — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `pulsefit-studio-website-design-2/index.html`: /%3E%3C/svg%3E, /src/main.tsx

- `pulsefit-studio-website-design-2/src/App.tsx`

- `pulsefit-studio-website-design-2/src/pages/Home.jsx`: /

### Data, persistence and services

- `pulsefit-studio-website-design-2/src/components/pulsefit/Booking.jsx`: Booking; import.meta.env.VITE_APP_ID

- `pulsefit-studio-website-design-2/src/lib/images.js`: image; 

- `pulsefit-studio-website-design-2/src/lib/pulsefit/booking-context.jsx`: scrollToId, BookingProvider, useBooking; 

- `pulsefit-studio-website-design-2/src/lib/pulsefit/cn.js`: cn; 

- `pulsefit-studio-website-design-2/src/lib/pulsefit/content.en.js`: content; 

- `pulsefit-studio-website-design-2/src/lib/pulsefit/content.fa.js`: content; 

- `pulsefit-studio-website-design-2/src/lib/pulsefit/data.js`: HERO_POSTER, BOOKING_BG, CLASS_IMAGES, COACH_IMAGES, RESULT_IMAGES, MEDIA, CATEGORY_OF, SCHEDULE, useSite; 

- `pulsefit-studio-website-design-2/src/lib/pulsefit/i18n.jsx`: detectLanguage, LanguageProvider, useLang, localizeDigits, fmt, makeFormatters; localStorage.getItem; localStorage.setItem

- `pulsefit-studio-website-design-2/src/lib/pulsefit/time.js`: todayIndex, addMinutes, nextOccurrence, getNextOpenSession, upcomingSessions, firstAvailableSessionId, downloadIcs; 

### Assets, content and environment

- public: `public/images/booking_bg.jpg`, `public/images/class_boxburn.jpg`, `public/images/class_burn45.jpg`, `public/images/class_ironhour.jpg`, `public/images/class_liftlab.jpg`, `public/images/class_powerflow.jpg`, `public/images/class_restore.jpg`, `public/images/coach_jade.jpg`, `public/images/coach_kai.jpg`, `public/images/coach_marcus.jpg`, `public/images/coach_sofia.jpg`, `public/images/hero_poster.jpg`, `public/images/result_daniel_after.jpg`, `public/images/result_daniel_before.jpg`, `public/images/result_linda_after.jpg`, `public/images/result_linda_before.jpg`, `public/images/result_sasha_after.jpg`, `public/images/result_sasha_before.jpg`, `public/images/sample.png`

- src/assets: `src/assets/fonts/lalezar-OFL.txt`

- joorchin: `joorchin/assets.json`, `joorchin/models.json`, `joorchin/project.json`

- Environment references: VITE_APP_ID. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.
