# checkovara — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `checkovara/index.html`: /brand/app-icon.webp, /brand/apple-touch-icon.png, /brand/favicon-48.png, /favicon.svg, /og-image.jpg, /src/main.jsx, /visual-edit.js

- `checkovara/src/App.jsx`: /, //, /about, /article/:slug, /product/:id, /shop, /shop/product-list

- `checkovara/src/pages/Admin/Login.jsx`: /admin

- `checkovara/src/pages/Admin/index.jsx`: /, /admin/login

- `checkovara/src/pages/Calendar.jsx`

- `checkovara/src/pages/Cheques/index.jsx`

- `checkovara/src/pages/Home.jsx`: /admin/login, /calendar, /cheques, /cheques?status=bounced, /cheques?status=cleared, /cheques?status=pending&sort=due-asc

- `checkovara/src/pages/Notifications/Inbox.jsx`

- `checkovara/src/pages/Welcome.jsx`: /, /calendar, /cheques?new=1

### Data, persistence and services

- `checkovara/src/config/plugins.js`: platformConfig; 

- `checkovara/src/config/pwa.js`: pwaConfig; 

- `checkovara/src/config/site.js`: siteConfig; 

- `checkovara/src/lib/brand.js`: BRAND, BRAND_ASSETS, BRAND_PILLARS; 

- `checkovara/src/lib/cart-context.js`: CartContext, normalizeCartLine, normalizeCartView, cartItemCount, useCart, NullCartProvider, PendingCartProvider; 

- `checkovara/src/lib/cart-unavailable.js`: CartUnavailableError, createNullCartValue; 

- `checkovara/src/lib/celebrate.js`: celebrate; 

- `checkovara/src/lib/cheque-hooks.js`: useCheques, useSaveCheque, useSetChequeStatus, useRemoveCheque; 

- `checkovara/src/lib/cheques.js`: CHEQUE_STATUS_KEYS, STATUS_META, DIRECTION_META, BANKS, normalizeCheque, isLocalMode, fetchCheques, saveCheque, removeCheque, summarize, groupPendingByDue; localStorage.getItem; localStorage.setItem

- `checkovara/src/lib/fa-num.js`: faNum, faInt; 

- `checkovara/src/lib/format.js`: formatToman, formatCompact, digitsOnly, amountWords, dueInfo; 

- `checkovara/src/lib/i18n-context.js`: I18nContext, useI18n, NullI18nProvider, PendingI18nProvider, useControlDirection; 

- `checkovara/src/lib/i18n-unavailable.js`: I18nUnavailableError, createNullI18nValue; 

- `checkovara/src/lib/jalali.js`: JALALI_MONTHS, WEEKDAYS_SHORT, WEEKDAYS_LONG, toJalali, toGregorian, jalaliMonthLength, isLeapJalali, persianWeekday, dateKey, parseDateKey, todayKey, todayInfo, addDaysToKey, diffInDays, monthTitle, shiftJalaliMonth, jalaliMonthGrid, formatJalali, engineName; 

- `checkovara/src/lib/money.js`: DEFAULT_CURRENCY, formatMoney, formatPrice; 

- `checkovara/src/lib/page-routes.js`: PLUGIN_SCAFFOLD_PAGE_DIRS, normalizePagePath, isPageModule, pageRoutePath, miniAppPageRoutePath, isPluginScaffoldPage, deriveMountedRoutes, AUTH_LOGIN_FILE, AUTH_LOGIN_PATH, legacyPageRoutePath, normalizeGeneratedAppPathname, isTransactionalOrAuthPath; 

- `checkovara/src/lib/use-page-title.js`: usePageTitle; 

- `checkovara/src/lib/utils.js`: cn; 

- `checkovara/src/lib/viewport-recovery.js`: recoverViewport, installViewportRecovery; 

- `checkovara/src/sections/booking/BookingDetailsForm.jsx`: BookingDetailsForm; 

### Assets, content and environment

- public: `public/brand/app-icon.webp`, `public/brand/apple-touch-icon.png`, `public/brand/favicon-48.png`, `public/brand/feature-security.png`, `public/brand/feature-smart-management.png`, `public/brand/feature-time-saving.png`, `public/brand/feature-trust.png`, `public/brand/logo-horizontal.webp`, `public/brand/logo-vertical-compact.webp`, `public/brand/logo-vertical.webp`, `public/brand/mascot-480.webp`, `public/brand/mascot.webp`, `public/brand/wordmark.webp`, `public/favicon.svg`, `public/fonts/README.md`, `public/fonts/alexandria-400.woff2`, `public/fonts/alexandria-700.woff2`, `public/fonts/alexandria-OFL.txt`, `public/fonts/almarai-400.woff2`, `public/fonts/almarai-OFL.txt`, `public/fonts/amiri-400.woff2`, `public/fonts/amiri-OFL.txt`, `public/fonts/aref-ruqaa-400.woff2`, `public/fonts/aref-ruqaa-OFL.txt`, `public/fonts/cairo-400.woff2`, `public/fonts/cairo-OFL.txt`, `public/fonts/catalog.json`, `public/fonts/changa-400.woff2`, `public/fonts/changa-OFL.txt`, `public/fonts/cormorant-garamond-OFL.txt`, `public/fonts/cormorant-garamond-variable.woff2`, `public/fonts/dm-sans-latin-ext.woff2`, `public/fonts/dm-sans-latin.woff2`, `public/fonts/el-messiri-400.woff2`, `public/fonts/el-messiri-OFL.txt`, `public/fonts/estedad-arabic-400.woff2`, `public/fonts/estedad-arabic-500.woff2`, `public/fonts/estedad-arabic-700.woff2`, `public/fonts/estedad-latin-400.woff2`, `public/fonts/estedad-latin-500.woff2`, `public/fonts/estedad-latin-700.woff2`, `public/fonts/fraunces-OFL.txt`, `public/fonts/fraunces-variable.woff2`, `public/fonts/ibm-plex-sans-arabic-400.woff2`, `public/fonts/ibm-plex-sans-arabic-OFL.txt`, `public/fonts/inter-latin-ext.woff2`, `public/fonts/inter-latin.woff2`, `public/fonts/jetbrains-mono-latin-ext.woff2`, `public/fonts/jetbrains-mono-latin.woff2`, `public/fonts/lalezar-400.woff2`, `public/fonts/lalezar-OFL.txt`, `public/fonts/lateef-400.woff2`, `public/fonts/lateef-OFL.txt`, `public/fonts/latin-catalog.json`, `public/fonts/lato-400.woff2`, `public/fonts/lato-700.woff2`, `public/fonts/lora-latin-ext.woff2`, `public/fonts/lora-latin.woff2`, `public/fonts/manrope-OFL.txt`, `public/fonts/manrope-variable.woff2`, `public/fonts/markazi-text-400.woff2`, `public/fonts/markazi-text-OFL.txt`, `public/fonts/merriweather-latin-ext.woff2`, `public/fonts/merriweather-latin.woff2`, `public/fonts/mirza-400.woff2`, `public/fonts/mirza-OFL.txt`, `public/fonts/montserrat-latin-ext.woff2`, `public/fonts/montserrat-latin.woff2`, `public/fonts/noto-kufi-arabic-400.woff2`, `public/fonts/noto-kufi-arabic-OFL.txt`, `public/fonts/noto-naskh-arabic-400.woff2`, `public/fonts/noto-naskh-arabic-OFL.txt`, `public/fonts/noto-sans-arabic-400.woff2`, `public/fonts/noto-sans-arabic-OFL.txt`, `public/fonts/nunito-latin-ext.woff2`, `public/fonts/nunito-latin.woff2`, `public/fonts/open-sans-latin-ext.woff2`, `public/fonts/open-sans-latin.woff2`, `public/fonts/outfit-OFL.txt`, `public/fonts/outfit-variable.woff2`, `public/fonts/playfair-display-latin-ext.woff2`, `public/fonts/playfair-display-latin.woff2`, `public/fonts/plus-jakarta-sans-latin-ext.woff2`, `public/fonts/plus-jakarta-sans-latin.woff2`, `public/fonts/poppins-400.woff2`, `public/fonts/poppins-500.woff2`, `public/fonts/poppins-600.woff2`, `public/fonts/poppins-700.woff2`, `public/fonts/reem-kufi-400.woff2`, `public/fonts/reem-kufi-OFL.txt`, `public/fonts/roboto-400.woff2`, `public/fonts/roboto-500.woff2`, `public/fonts/roboto-700.woff2`, `public/fonts/sahel-400.woff2`, `public/fonts/sahel-700.woff2`, `public/fonts/scheherazade-new-400.woff2`, `public/fonts/scheherazade-new-OFL.txt`, `public/fonts/sora-OFL.txt`, `public/fonts/sora-variable.woff2`, `public/fonts/space-grotesk-latin-ext.woff2`, `public/fonts/space-grotesk-latin.woff2`, `public/fonts/vazirmatn-arabic.woff2`, `public/fonts/vazirmatn-latin.woff2`, `public/fonts/work-sans-latin-ext.woff2`, `public/fonts/work-sans-latin.woff2`, `public/icons/icon-192.png`, `public/icons/icon-512.png`, `public/joorchin-sdk-license.txt`, `public/loading/joorchin-loading.mp4`, `public/offline.html`, `public/og-image.jpg`, `public/placeholder.svg`, `public/preview-error-observer.js`, `public/preview-route-notifier.js`, `public/push-sw.js`, `public/runtime-telemetry.js`, `public/sandbox-hmr-notifier.js`, `public/sandbox-mount-observer.js`, `public/unhandled-errors-handlers.js`, `public/visual-edit.js`

- src/assets: `src/assets/react.svg`

- src/locales: `src/locales/en.json`, `src/locales/fa.json`

- Environment references: VITE_APP_ID, VITE_BASE. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.
