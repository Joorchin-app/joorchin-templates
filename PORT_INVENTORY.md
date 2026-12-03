# Port inventory

Source: commit `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Target: the unchanged native React/Vite scaffold in `Boiler-plate`.

All source runtime files are inspected before replacement. Original versions remain in Git history. Assets retain their source licensing; no new rights are implied. No destination app identity is assigned by this migration.

## car-parts-e-commerce-website

### Routes and UI

- `car-parts-e-commerce-website/index.html`: /src/main.tsx

- `car-parts-e-commerce-website/src/App.tsx`: /, /about, /brands, /cart, /catalog, /checkout, /deals, /garage, /jacks, /jacks/anatomy, /orders/, /parts/, /support, /track

- `car-parts-e-commerce-website/src/pages/About.tsx`: /catalog, /images/cat-brakes.jpg, /images/facility.jpg, /support#contact, /support#trade

- `car-parts-e-commerce-website/src/pages/Brands.tsx`

- `car-parts-e-commerce-website/src/pages/Cart.tsx`

- `car-parts-e-commerce-website/src/pages/Catalog.tsx`: /, /catalog

- `car-parts-e-commerce-website/src/pages/Checkout.tsx`

- `car-parts-e-commerce-website/src/pages/Deals.tsx`: /catalog?sort=price-asc

- `car-parts-e-commerce-website/src/pages/Garage.tsx`: /support#contact

- `car-parts-e-commerce-website/src/pages/Home.tsx`: /about, /catalog, /catalog?sort=rating, /deals, /garage, /images/facility.jpg, /images/hero.jpg, /jacks, /support#trade

- `car-parts-e-commerce-website/src/pages/JackAnatomy.tsx`: /, /catalog?category=jacks, /catalog?category=jacks&q=کیت, /jacks

- `car-parts-e-commerce-website/src/pages/Jacks.tsx`: /catalog?category=jacks, /images/jacks-shop.jpg, /jacks/anatomy

- `car-parts-e-commerce-website/src/pages/OrderDetail.tsx`: /, /catalog, /track

- `car-parts-e-commerce-website/src/pages/PartDetail.tsx`: /, /catalog, /garage, /jacks/anatomy, /support

- `car-parts-e-commerce-website/src/pages/Support.tsx`: /brands

- `car-parts-e-commerce-website/src/pages/Track.tsx`

### Data, persistence and services

- `car-parts-e-commerce-website/src/lib/api.ts`: cartGet, cartAdd, cartPatch, cartDelete, searchGet, newsletterPost, OrderInput, ordersPost, ordersGet, orderNumber, reviewsPost, supportPost; fetch() calls to /api/{cart,search,newsletter,orders,reviews,support}

- `car-parts-e-commerce-website/src/lib/catalog-params.ts`: ParsedParams, parseCatalogParams, QueryPatch, buildQuery, PRICE_BANDS, CONDITION_OPTIONS, SORT_OPTIONS; 

- `car-parts-e-commerce-website/src/lib/data.ts`: CatalogPart, SortKey, CatalogFilters, listParts, getFeaturedParts, getDeals, getTopRated, getPartsByCategory, getPartBySlug, getRelatedParts, searchSuggestions, getCategories, getBrands, getCategory, getBrandBySlug, getCategoryCounts, getBrandCounts, getPriceBounds, getVehicleCatalog, findVehicleById, findVehicle, getFitmentForPart, getPartsForVehicle, getVehicleCategoryCounts, getFitmentCount, getReviewsForPart, getRecentReviews, CartLine, getCartLines, getCartCount, getOrderByNumber, getRecentOrders, getSiteStats, OrderRecord, addCartLine, updateCartLine, removeCartLine, saveOrder; 

- `car-parts-e-commerce-website/src/lib/format.ts`: CURRENCY_LABEL, TOMAN_PER_CENT, FA_DIGITS, toFa, tomanFromCents, tomanToCents, formatMoney, formatToman, formatAmount, formatNumber, formatDate, formatDateTime, formatPercent, discountPercent, conditionLabel, STOCK_LABELS, stockLabel; 

- `car-parts-e-commerce-website/src/lib/jack-raw.ts`: JackFamily, JACK_CATEGORY, JACK_BRAND_SLUGS, JACK_FAMILIES, JACK_REVIEW_TITLES, JACK_REVIEW_BODIES; 

- `car-parts-e-commerce-website/src/lib/pricing.ts`: FREE_SHIPPING_THRESHOLD_CENTS, GROUND_SHIPPING_CENTS, EXPRESS_SHIPPING_CENTS, TAX_RATE, TAX_LABEL, ShippingMethod, SHIPPING_LABELS, SHIPPING_HINTS, shippingCentsFor, taxCentsFor, orderNumber; 

- `car-parts-e-commerce-website/src/lib/router.tsx`: parseHash, navigate, useRoute, useCurrentPath, usePathname, useSearchParams, useRouter, Link, RouterProvider, useRouteValue; 

- `car-parts-e-commerce-website/src/lib/seed.ts`: Variant, Family, Category, Brand, Vehicle, Part, Fitment, Review, CATEGORIES, BRANDS, VEHICLES, PARTS, FITMENTS, REVIEWS; 

- `car-parts-e-commerce-website/src/lib/session.ts`: CART_COOKIE, getSessionId; localStorage.getItem; localStorage.setItem

- `car-parts-e-commerce-website/src/lib/use-async.ts`: useAsync; 

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## checkovara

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

## clothing-ecommerce-with-marketing-psychology

### Routes and UI

- `clothing-ecommerce-with-marketing-psychology/index.html`: /src/main.tsx

- `clothing-ecommerce-with-marketing-psychology/src/App.tsx`: /, /cart, /checkout, /men, /order/, /product/, /shop, /wishlist, /women

- `clothing-ecommerce-with-marketing-psychology/src/pages/Cart.tsx`

- `clothing-ecommerce-with-marketing-psychology/src/pages/Checkout.tsx`

- `clothing-ecommerce-with-marketing-psychology/src/pages/Home.tsx`: /images/campaign-hero.jpg, /images/p-overcoat-3.jpg, /images/p-slip-dress.jpg, /men, /shop, /shop?sort=newest, /women

- `clothing-ecommerce-with-marketing-psychology/src/pages/Men.tsx`: /images/p-linen-shirt.jpg, /images/p-merino-crew.jpg, /images/p-overcoat-1.jpg, /images/p-overcoat-3.jpg

- `clothing-ecommerce-with-marketing-psychology/src/pages/NotFound.tsx`: /, /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Order.tsx`: /cart, /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Product.tsx`: /, /men, /shop, /women

- `clothing-ecommerce-with-marketing-psychology/src/pages/Shop.tsx`: /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Wishlist.tsx`: /shop

- `clothing-ecommerce-with-marketing-psychology/src/pages/Women.tsx`: /images/p-cardigan.jpg, /images/p-slip-dress.jpg, /images/p-trouser.jpg

### Data, persistence and services

- `clothing-ecommerce-with-marketing-psychology/src/components/chrome/NewsletterForm.tsx`: ; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/api.ts`: CART_COOKIE, SID_COOKIE, HOLD_SECONDS, delay, readCartId, readSessionId, ensureCart, loadCart, setQty, addMany, clearCart, touchHold, cartGet, cartPost, cartPatch, cartDelete, cartPut, wishlistGet, wishlistPost, newsletterPost, NewReview, reviewPost, getStoredReviews, checkoutPost, orderGet; localStorage.getItem; localStorage.setItem

- `clothing-ecommerce-with-marketing-psychology/src/lib/cart.ts`: CartLine, Cart, CART_COOKIE, SID_COOKIE; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/commerce.ts`: FREE_SHIPPING_THRESHOLD, EXPRESS_SHIPPING, STANDARD_SHIPPING, GIFT_THRESHOLD, BUNDLE_DISCOUNT, HOLD_SECONDS, QUANTITY_TIERS, tierFor, tierQuote, bundleQuote, shippingFor, freeShippingProgress, giftProgress, discountFor, installments, liveViewers, toastBuyer, lowStockTone, stockLine; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/data.ts`: Filters, ProductCardData, ProductFull, ReviewRow, OrderRow, listProducts, getProduct, getProductReviews, listReviews, soldInLast7Days, recentBuyer, relatedFor, recentlyViewed, facets, defaultVariantFor, variantStock, variantById, productById, getOrder, ordersForEmail; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/format.ts`: CURRENCY, money, pct, cn, timeAgo, etaRange; 

- `clothing-ecommerce-with-marketing-psychology/src/lib/router.tsx`: parseHash, navigate, useRoute, useCurrentPath, useSearchParams, usePathname, useRouter, Link, RouterProvider, useRouteValue; 

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## coffee-with-kian-website

### Routes and UI

- `coffee-with-kian-website/index.html`: /src/main.tsx

- `coffee-with-kian-website/src/App.tsx`

### Data, persistence and services

- `coffee-with-kian-website/src/lib/api.ts`: LeadInput, submitLead, submitOrder, subscribe; localStorage.getItem; localStorage.setItem

- `coffee-with-kian-website/src/lib/catalog.ts`: Product, fallbackBeans, fallbackMachines, processSteps, packages, testimonials, faqs, stats, navLinks, money; 

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## demo-repository

### Routes and UI

- `demo-repository/index.html`

### Data, persistence and services

### Assets, content and environment

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## fitness-coach-website-development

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

## gym-website-with-sdk-integration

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

## lotka-fresh-food-store

### Routes and UI

- `lotka-fresh-food-store/index.html`: /src/main.tsx

- `lotka-fresh-food-store/src/App.tsx`: /, /auth, /checkout, /checkout/success, /contact, /faq, /gallery, /products, /services

- `lotka-fresh-food-store/src/pages/Auth.tsx`

- `lotka-fresh-food-store/src/pages/Checkout.tsx`: /checkout/success, /products

- `lotka-fresh-food-store/src/pages/Contact.tsx`: /services#b2b

- `lotka-fresh-food-store/src/pages/Faq.tsx`: /contact, /products

- `lotka-fresh-food-store/src/pages/Gallery.tsx`: /products

- `lotka-fresh-food-store/src/pages/Home.tsx`: /contact, /gallery, /products, /services

- `lotka-fresh-food-store/src/pages/Products.tsx`

- `lotka-fresh-food-store/src/pages/Services.tsx`: /contact

- `lotka-fresh-food-store/src/pages/Success.tsx`: /auth, /products

### Data, persistence and services

- `lotka-fresh-food-store/src/components/AuthForm.tsx`: ; 

- `lotka-fresh-food-store/src/components/ContactForm.tsx`: ; 

- `lotka-fresh-food-store/src/lib/api.ts`: User, OrderItem, Order, delay, joorchinStatusGet, authRequestOtp, authVerifyOtp, authMe, authLogout, ordersList, ordersCreate, ordersConfirm, orderGet, contactPost; localStorage.getItem; localStorage.removeItem; localStorage.setItem

- `lotka-fresh-food-store/src/lib/data.ts`: Category, Variant, Product, Testimonial, CATEGORIES, TESTIMONIALS, getCategories, getProducts, getProduct, getTestimonials; 

- `lotka-fresh-food-store/src/lib/format.ts`: fa, faNum, toman, priceTag, faRating, clamp, img; 

- `lotka-fresh-food-store/src/lib/joorchin.ts`: BASE, asset, APP_ID, SERVER_URL, SETUP_MESSAGE, JoOrchinStatus, joorchinStatus; import.meta.env.JOORCHIN_SERVER_URL; import.meta.env.VITE_APP_ID; import.meta.env.VITE_BASE; import.meta.env.VITE_JOORCHIN_APP_ID; import.meta.env.VITE_JOORCHIN_SERVER_URL

- `lotka-fresh-food-store/src/lib/router.tsx`: parseHash, navigate, useRoute, useCurrentPath, usePathname, useSearchParams, useRouter, Link, RouterProvider, useRouteValue; 

### Assets, content and environment

- public: `public/manifest.json`, `public/sw.js`

- Environment references: VITE_APP_ID, VITE_BASE, VITE_JOORCHIN_APP_ID, VITE_JOORCHIN_SERVER_URL. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## morrow-and-moss

### Routes and UI

- `morrow-and-moss/index.html`: /src/main.tsx

- `morrow-and-moss/src/App.tsx`

- `morrow-and-moss/src/pages/Checkout.tsx`: /, /shop

- `morrow-and-moss/src/pages/Home.tsx`: /shop

- `morrow-and-moss/src/pages/Info.tsx`

- `morrow-and-moss/src/pages/NotFound.tsx`: /

- `morrow-and-moss/src/pages/Product.tsx`: /, /shop

- `morrow-and-moss/src/pages/Shop.tsx`

### Data, persistence and services

- `morrow-and-moss/src/components/storefront.tsx`: useCart, StoreProvider, ProductCard; localStorage.getItem; localStorage.setItem

- `morrow-and-moss/src/lib/catalog-fa.ts`: persianProducts; 

- `morrow-and-moss/src/lib/catalog.ts`: Product, categories, products, collections, formatPrice, getProduct; 

- `morrow-and-moss/src/lib/info-pages.ts`: infoPages; 

- `morrow-and-moss/src/lib/newsletter.ts`: NewsletterResult, subscribeToNewsletter; localStorage.getItem; localStorage.setItem

- `morrow-and-moss/src/lib/router.tsx`: ParamsProvider, useParams, Route, parseHash, navigate, scrollToId, goToSection, consumePendingSection, useRoute, Link; 

- `morrow-and-moss/src/lib/translations.ts`: Locale, MessageKey, messages, translate, categoryKeys, optionKeys; 

### Assets, content and environment

- public: `public/downloads/SHA256SUMS.txt`, `public/fonts/README.md`, `public/fonts/dm-sans-OFL.txt`, `public/fonts/playfair-display-OFL.txt`, `public/fonts/vazirmatn-OFL.txt`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## pulsefit-studio-website-design

### Routes and UI

- `pulsefit-studio-website-design/index.html`: /%3E%3C/svg%3E, /src/main.tsx

- `pulsefit-studio-website-design/src/App.tsx`

### Data, persistence and services

- `pulsefit-studio-website-design/src/components/BookingForm.tsx`: Prefill, BookingForm; 

- `pulsefit-studio-website-design/src/lib/dom.ts`: scrollToId; 

- `pulsefit-studio-website-design/src/lib/schedule.ts`: formatTime, todayDay, nextOccurrence, Upcoming, getNextSession, slotFromMinutes, relativeDayLabel; 

### Assets, content and environment

- src/assets: `src/assets/img/class-hiit.jpg`, `src/assets/img/class-strength.jpg`, `src/assets/img/class-yoga.jpg`, `src/assets/img/coach-darnell.jpg`, `src/assets/img/coach-lena.jpg`, `src/assets/img/coach-maya.jpg`, `src/assets/img/hero.jpg`, `src/assets/img/story-elena.jpg`, `src/assets/img/story-marcus.jpg`, `src/assets/img/story-priya.jpg`

- src/data: `src/data/content.ts`

- Environment references: none. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## pulsefit-studio-website-design-2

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

## pulsefit-studio-website-design-3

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

## restaurant-website-design-brief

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

## restaurant-website-design-brief-2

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

## skillforge-academy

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

## versatile-project-management-app

### Routes and UI

- `versatile-project-management-app/src/app/(app)/error.tsx`

- `versatile-project-management-app/src/app/(app)/layout.tsx`: /welcome

- `versatile-project-management-app/src/app/(app)/loading.tsx`

- `versatile-project-management-app/src/app/(app)/page.tsx`: /projects, /tasks, /team

- `versatile-project-management-app/src/app/(app)/projects/[id]/board.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/calendar-view.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/list-view.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/new-task-modal.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/not-found.tsx`: /projects

- `versatile-project-management-app/src/app/(app)/projects/[id]/page.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/project-settings.tsx`: /projects

- `versatile-project-management-app/src/app/(app)/projects/[id]/project-view.tsx`: /projects

- `versatile-project-management-app/src/app/(app)/projects/[id]/quick-add.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/task-card.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/task-drawer.tsx`

- `versatile-project-management-app/src/app/(app)/projects/page.tsx`

- `versatile-project-management-app/src/app/(app)/projects/projects-browser.tsx`

- `versatile-project-management-app/src/app/(app)/settings/page.tsx`

- `versatile-project-management-app/src/app/(app)/settings/settings-form.tsx`

- `versatile-project-management-app/src/app/(app)/tasks/page.tsx`

- `versatile-project-management-app/src/app/(app)/tasks/tasks-view.tsx`

- `versatile-project-management-app/src/app/(app)/team/page.tsx`

- `versatile-project-management-app/src/app/(app)/team/team-view.tsx`

- `versatile-project-management-app/src/app/actions.ts`: /, /welcome

- `versatile-project-management-app/src/app/error.tsx`: /

- `versatile-project-management-app/src/app/global-error.tsx`

- `versatile-project-management-app/src/app/globals.css`

- `versatile-project-management-app/src/app/layout.tsx`

- `versatile-project-management-app/src/app/welcome/page.tsx`: /

- `versatile-project-management-app/src/app/welcome/welcome-form.tsx`

### Data, persistence and services

- `versatile-project-management-app/src/app/actions.ts`: completeOnboarding, resetWorkspace, updateWorkspace, createProject, updateProject, deleteProject, addStatus, updateStatus, deleteStatus, reorderStatuses, addLabel, updateLabel, deleteLabel, createTask, updateTask, moveTask, toggleTaskDone, deleteTask, addSubtask, setSubtaskDone, deleteSubtask, loadTaskExtras, addComment, deleteComment, createMember, updateMember, deleteMember, switchMember, searchAll; 

- `versatile-project-management-app/src/db/ensure-schema.ts`: ensureSchema; 

- `versatile-project-management-app/src/db/index.ts`: pool, db; process.env.DATABASE_URL; process.env.NODE_ENV

- `versatile-project-management-app/src/db/schema.ts`: workspace, members, projects, statuses, labels, tasks, taskLabels, subtasks, comments, activity; 

- `versatile-project-management-app/src/lib/colors.ts`: ColorStyle, COLORS, COLOR_KEYS, color, PROJECT_ICONS; 

- `versatile-project-management-app/src/lib/dates.ts`: toISODate, todayISO, parseISODate, addDays, diffDays, isOverdue, formatShort, formatDue, timeAgo, monthLabel; 

- `versatile-project-management-app/src/lib/mock.ts`: isMock, mockWorkspace, mockMembers, mockProjectSummaries, mockProjectData, mockCrossTasks, mockActivity, mockComments, mockTaskActivity, mockMemberStats, mockSearch, mockCompleteOnboarding, mockResetWorkspace, mockUpdateWorkspace, mockCreateProject, mockUpdateProject, mockDeleteProject, mockAddStatus, mockUpdateStatus, mockDeleteStatus, mockReorderStatuses, mockAddLabel, mockUpdateLabel, mockDeleteLabel, mockCreateTask, MockTaskPatch, mockUpdateTask, mockMoveTask, mockToggleTaskDone, mockDeleteTask, mockAddSubtask, mockSetSubtaskDone, mockDeleteSubtask, mockAddComment, mockDeleteComment, mockCreateMember, mockUpdateMember, mockDeleteMember; process.env.DATA_SOURCE

- `versatile-project-management-app/src/lib/queries.ts`: MEMBER_COOKIE, requireWorkspace, getWorkspace, getMembers, getCurrentMember, getProjectSummaries, getProjectData, getCrossTasks, getRecentActivity, getTaskComments, getTaskActivity, getMemberStats, searchEverything; 

- `versatile-project-management-app/src/lib/task-ops.ts`: TaskPatch, Op, applyOp, TaskActions, sortTasks, isDoneCategory, Filters, NO_FILTERS, filtersActive, matchesFilters; 

- `versatile-project-management-app/src/lib/templates.ts`: TemplateStatus, TemplateLabel, TemplateTask, ProjectTemplate, SAMPLE_TEAM, TEMPLATES, getTemplate, Industry, INDUSTRIES, getIndustry; 

- `versatile-project-management-app/src/lib/types.ts`: Priority, Category, ProjectStatus, Terms, WorkspaceT, MemberT, ProjectT, ProjectSummary, StatusT, LabelT, SubtaskT, TaskT, CommentT, ActivityT, CrossTask; 

- `versatile-project-management-app/src/lib/utils.ts`: cn, inputCls, labelCls, initials, plural; 

### Assets, content and environment

- Environment references: DATABASE_URL. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

## juno-park

### Routes and UI

- `juno-park/index.html`: /%3E%3C/svg%3E, /src/main.tsx

- `juno-park/joorchin-site/src/pages/Home.jsx`

- `juno-park/joorchin-site/src/pages/Work/[slug].jsx`: /

- `juno-park/src/App.tsx`: /

- `juno-park/src/pages/Home.jsx`

- `juno-park/src/pages/Work/[slug].jsx`: /

### Data, persistence and services

- `juno-park/joorchin-site/src/components/site/ContactForm.jsx`: ContactForm; import.meta.env.VITE_APP_ID

- `juno-park/joorchin-site/src/config/plugins.js`: platformConfig; 

- `juno-park/joorchin-site/src/config/pwa.js`: pwaConfig; 

- `juno-park/joorchin-site/src/config/site.js`: siteConfig; 

- `juno-park/joorchin-site/src/lib/asset-url.js`: ASSET_IMAGE_MAX_BYTES, permalinkFromHostedName, buildAssetServeQueryString, buildAssetServePath, buildPublicAssetUrl, permalinkFromAssetUrl, normalizeAssetUploadResult, assetUrlFromUploadResponse; 

- `juno-park/joorchin-site/src/lib/cart-context.js`: CartContext, normalizeCartLine, normalizeCartView, cartItemCount, useCart, NullCartProvider, PendingCartProvider; 

- `juno-park/joorchin-site/src/lib/cart-unavailable.js`: CartUnavailableError, createNullCartValue; 

- `juno-park/joorchin-site/src/lib/i18n-context.js`: I18nContext, useI18n, NullI18nProvider, PendingI18nProvider, useControlDirection; 

- `juno-park/joorchin-site/src/lib/i18n-unavailable.js`: I18nUnavailableError, createNullI18nValue; 

- `juno-park/joorchin-site/src/lib/images.js`: image; import.meta.env.BASE_URL; import.meta.env.VITE_APP_ID

- `juno-park/joorchin-site/src/lib/money.js`: DEFAULT_CURRENCY, formatMoney, formatPrice; 

- `juno-park/joorchin-site/src/lib/page-routes.js`: PLUGIN_SCAFFOLD_PAGE_DIRS, normalizePagePath, isPageModule, pageRoutePath, miniAppPageRoutePath, isPluginScaffoldPage, deriveMountedRoutes, AUTH_LOGIN_FILE, AUTH_LOGIN_PATH, legacyPageRoutePath, normalizeGeneratedAppPathname, isTransactionalOrAuthPath; 

- `juno-park/joorchin-site/src/lib/resume.js`: buildResumePdf, downloadResume, useResumeDownload; 

- `juno-park/joorchin-site/src/lib/utils.js`: cn; 

- `juno-park/joorchin-site/src/lib/viewport-recovery.js`: recoverViewport, installViewportRecovery; 

- `juno-park/joorchin-site/src/sections/booking/BookingDetailsForm.jsx`: BookingDetailsForm; 

- `juno-park/joorchin-site/starters/byf/src/lib/images.ts`: image; 

- `juno-park/joorchin-site/starters/byf/src/lib/joorchin.ts`: appId, serverUrl, configured, getClient, asset; import.meta.env.BASE_URL

- `juno-park/src/components/site/ContactForm.jsx`: ContactForm; import.meta.env.VITE_APP_ID

- `juno-park/src/config/pwa.js`: pwaConfig; 

- `juno-park/src/config/site.js`: siteConfig; 

- `juno-park/src/lib/asset-url.js`: ASSET_IMAGE_MAX_BYTES, permalinkFromHostedName, buildAssetServeQueryString, buildAssetServePath, buildPublicAssetUrl, permalinkFromAssetUrl, normalizeAssetUploadResult, assetUrlFromUploadResponse; 

- `juno-park/src/lib/i18n-context.js`: I18nContext, useI18n, NullI18nProvider, PendingI18nProvider, useControlDirection; 

- `juno-park/src/lib/i18n-unavailable.js`: I18nUnavailableError, createNullI18nValue; 

- `juno-park/src/lib/images.js`: image; 

- `juno-park/src/lib/preview-images.generated.js`: ; 

- `juno-park/src/lib/resume.js`: buildResumePdf, downloadResume, useResumeDownload; 

- `juno-park/src/lib/utils.js`: cn; 

### Assets, content and environment

- Environment references: VITE_APP_ID. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.

# Data shape appendix

### car-parts-e-commerce-website

Source record shapes
- `src/components/cart-provider.tsx`: `CartLine`: `id: number`, `partId: number`, `quantity: number`, `slug: string`, `name: string`, `sku: string`, `subtitle: string`, `priceCents: number`, `compareAtCents: number | null`, `stock: number`, `imageUrl: string`, `categoryName: string`, `brandName: string`, `lineTotalCents: number`; `CartResponse`: `items: CartLine[]`, `count: number`, `subtotalCents: number`; `CartContextValue`: `items: CartLine[]`, `count: number`, `subtotalCents: number`, `ready: boolean`, `pending: string | null`, `drawerOpen: boolean`, `toast: string | null`, `openDrawer: () => void`, `closeDrawer: () => void`, `addItem: (partId: number, quantity?: number, label?: string) => Promise<boolean>`, `setQuantity: (partId: number, quantity: number) => Promise<void>`, `removeItem: (partId: number) => Promise<void>`, `clearCart: () => Promise<void>`
- `src/components/checkout-view.tsx`: `FieldDef`: `name: string`, `label: string`, `autoComplete: string`, `type: string`, `required: boolean`, `hint: string`
- `src/components/jack/build-jack.ts`: `JackPart`: `key: string`, `group: THREE.Group`, `home: THREE.Vector3`, `explode: THREE.Vector3`, `spin: THREE.Vector3`, `start: number`, `end: number`, `anchor: THREE.Vector3`, `phase: number`, `t: number`
- `src/components/jack/jack-data.ts`: `JackLabel`: `key: string`, `no: number`, `title: string`, `spec: string`, `sku: string`; `JackStage`: `id: number`, `eyebrow: string`, `title: string`, `body: string`
- `src/components/part-card.tsx`: `PartCardData`: `id: number`, `slug: string`, `name: string`, `subtitle: string`, `priceCents: number`, `compareAtCents: number | null`, `rating: number`, `reviewCount: number`, `stock: number`, `partCondition: string`, `warrantyMonths: number`, `isDeal: boolean`, `isFeatured: boolean`, `categoryName: string`, `categoryIcon: string`, `imageUrl: string`, `brandName: string`
- `src/components/site-header.tsx`: `Suggestion`: `slug: string`, `name: string`, `brandName: string`, `categoryName: string`, `priceCents: number`, `imageUrl: string`
- `src/components/track-order-view.tsx`: `TrackedOrder`: `orderNumber: string`, `status: string`, `createdAt: string`, `totalCents: number`, `customerName: string`, `city: string`, `region: string`, `shippingMethod: string`, `itemCount: number`, `items: { name: string`
- `src/components/vehicle-finder.tsx`: `VehicleOption`: `id: number`, `make: string`, `model: string`, `yearFrom: number`, `yearTo: number`, `engine: string`
- `src/lib/api.ts`: `CartResponse`: `items: CartLine[]`, `count: number`, `subtotalCents: number`; `OrderInput`: `customerName: string`, `email: string`, `phone: string`, `company: string`, `address1: string`, `city: string`, `region: string`, `postalCode: string`, `country: string`, `shippingMethod: string`, `vehicle: string`
- `src/lib/catalog-params.ts`: `ParsedParams`: `q: string`, `category: string | null`, `brandSlugs: string[]`, `condition: string | null`, `minPriceDollars: number | null`, `maxPriceDollars: number | null`, `inStock: boolean`, `deals: boolean`, `sort: SortKey`, `page: number`
- `src/lib/data.ts`: `CatalogPart`: `id: number`, `sku: string`, `slug: string`, `name: string`, `subtitle: string`, `description: string`, `features: string[]`, `specs: Record<string, string>`, `priceCents: number`, `compareAtCents: number | null`, `rating: number`, `reviewCount: number`, `stock: number`, `partCondition: string`, `warrantyMonths: number`, `position: string`, `isFeatured: boolean`, `isDeal: boolean`, `categoryId: number`, `brandId: number`, `categorySlug: string`, `categoryName: string`, `categoryIcon: string`, `imageUrl: string`, `brandName: string`, `brandSlug: string`, `brandTier: string`; `CatalogFilters`: `q: string`, `category: string`, `brand: string[]`, `condition: string`, `minPrice: number`, `maxPrice: number`, `inStock: boolean`, `dealsOnly: boolean`, `vehicleId: number`, `sort: SortKey`, `page: number`, `perPage: number`; `CartLine`: `id: number`, `partId: number`, `quantity: number`, `slug: string`, `name: string`, `sku: string`, `subtitle: string`, `priceCents: number`, `compareAtCents: number | null`, `stock: number`, `imageUrl: string`, `categoryName: string`, `brandName: string`, `lineTotalCents: number`; `CartStoreLine`: `id: number`, `orderNumber: string`, `sessionId: string`, `customerName: string`, `email: string`, `phone: string`, `company: string`, `address1: string`, `city: string`, `region: string`, `postalCode: string`, `country: string`, `shippingMethod: string`, `vehicle: string`, `subtotalCents: number`, `shippingCents: number`, `taxCents: number`, `totalCents: number`, `status: string`, `createdAt: string`, `items: { partId: number`
- `src/lib/router.tsx`: `Route`: `path: string`, `query: URLSearchParams`
- `src/lib/seed.ts`: `Variant`: `name: string`, `slugBase: string`, `base: number`, `step: number`, `position: string`, `specs: Record<string, string>`, `variantSpecs: Record<string, Record<string, string>>`, `features: string[]`, `variants: Variant[]`; `Category`: `id: number`, `slug: string`, `name: string`, `tagline: string`, `description: string`, `icon: string`, `imageUrl: string`, `accent: string`, `sortOrder: number`; `Brand`: `id: number`, `slug: string`, `name: string`, `country: string`, `tier: "performance" | "premium" | "oem" | "value"`, `description: string`, `foundedYear: number`; `Vehicle`: `id: number`, `make: string`, `model: string`, `yearFrom: number`, `yearTo: number`, `engine: string`, `platform: string`; `Part`: `id: number`, `sku: string`, `slug: string`, `name: string`, `subtitle: string`, `description: string`, `categoryId: number`, `brandId: number`, `priceCents: number`, `compareAtCents: number | null`, `rating: number`, `reviewCount: number`, `stock: number`, `partCondition: "new" | "oem" | "refurb"`, `warrantyMonths: number`, `position: string`, `features: string[]`, `specs: Record<string, string>`, `isFeatured: boolean`, `isDeal: boolean`; `Fitment`: `id: number`, `partId: number`, `vehicleId: number`, `notes: string`; `Review`: `id: number`, `partId: number`, `author: string`, `rating: number`, `title: string`, `body: string`, `createdAt: string`

### clothing-ecommerce-with-marketing-psychology

Source record shapes
- `src/components/GenderLanding.tsx`: `Config`: `gender: "men" | "women"`, `index: string`, `eyebrow: string`, `headline: React.ReactNode`, `intro: string`, `hero: string`, `heroPos: string`, `categories: Array<{ label: string`, `quote: string`, `quoteBy: string`, `notes: Array<[string, string]>`
- `src/components/checkout/CheckoutView.tsx`: `Line`: `slug: string`, `name: string`, `size: string`, `price: number`, `qty: number`, `image: string`
- `src/components/product/ReviewSection.tsx`: `Review`: `id: number`, `author: string`, `location: string`, `rating: number`, `title: string`, `body: string`, `fit: string | null`, `verified: boolean`, `helpful: number`, `createdAt: Date | string`
- `src/components/shop/FilterRail.tsx`: `Facets`: `sizes: string[]`, `colors: string[]`, `categories: string[]`, `min: number`, `max: number`, `count: number`
- `src/lib/api.ts`: `NewReview`: `productId: number`, `rating: number`, `author: string`, `title: string`, `body: string`, `location: string`, `fit: string`, `verified: boolean`
- `src/lib/cart.ts`: `CartLine`: `variantId: number`, `productId: number`, `slug: string`, `name: string`, `line: string`, `colorName: string`, `colorHex: string`, `size: string`, `sku: string`, `price: number`, `compareAt: number | null`, `image: string`, `stock: number`, `qty: number`, `total: number`; `Cart`: `id: string`, `lines: CartLine[]`, `count: number`, `subtotal: number`, `savings: number`, `holdSecondsLeft: number`
- `src/lib/data.ts`: `Filters`: `gender: string`, `category: string`, `sizes: string[]`, `colors: string[]`, `min: number`, `max: number`, `q: string`, `sort: string`; `ProductCardData`: `id: number`, `slug: string`, `name: string`, `line: string`, `gender: string`, `category: string`, `colorName: string`, `colorHex: string`, `price: number`, `compareAt: number | null`, `badge: string | null`, `featured: boolean`, `image: string`, `rating: number`, `reviewCount: number`, `sold7: number`, `stock: number`; `ReviewRow`: `id: number`, `productId: number`, `author: string`, `location: string`, `rating: number`, `title: string`, `body: string`, `fit: string | null`, `verified: boolean`, `helpful: number`, `createdAt: Date`; `OrderRow`: `id: string`, `email: string`, `name: string`, `phone: string | null`, `address1: string`, `address2: string | null`, `city: string`, `postcode: string`, `country: string`, `shippingMethod: string`, `shippingCost: number`, `discountCode: string | null`, `discountAmount: number`, `subtotal: number`, `total: number`, `status: string`, `createdAt: Date`, `items: Array<{`; `SeedProduct`: `id: number`, `slug: string`, `name: string`, `line: string`, `gender: string`, `category: string`, `colorName: string`, `colorHex: string`, `price: number`, `compareAt: number | null`, `description: string`, `story: string`, `fit: string`, `fabric: string`, `care: string`, `origin: string`, `badge: string | null`, `featured: boolean`, `image: string`, `images: Array<{ url: string`, `sizes: string[]`, `stockPerSize: number`, `reviews: Array<[string, string, number, string, string]>`
- `src/lib/router.tsx`: `Route`: `path: string`, `query: URLSearchParams`

### coffee-with-kian-website

Source record shapes
- `src/components/cart.tsx`: `CartLine`: `slug: string`, `name: string`, `price: number`, `unit: string | null`, `qty: number`; `CartCtx`: `lines: CartLine[]`, `open: boolean`, `count: number`, `subtotal: number`, `setOpen: (v: boolean) => void`, `add: (l: Omit<CartLine, "qty">) => void`, `setQty: (slug: string, qty: number) => void`, `remove: (slug: string) => void`, `clear: () => void`
- `src/lib/api.ts`: `LeadInput`: `name: string`, `email: string`, `phone: string`, `project: string`, `message: string`, `estimate: string`
- `src/lib/catalog.ts`: `Product`: `slug: string`, `name: string`, `category: "bean" | "machine" | "accessory"`, `origin: string | null`, `process: string | null`, `roast: string | null`, `notes: string | null`, `blurb: string | null`, `price: number`, `unit: string | null`, `score: number | null`, `stock: number | null`, `specs: Array<[string, string]>`

### fitness-coach-website-development

Source record shapes
- `src/data/seed.ts`: `Program`: `id: string`, `lane: string`, `name: string`, `kicker: string`, `blurb: string`, `duration: string`, `cadence: string`, `price: string`, `includes: string[]`, `image: string`
- `src/lib/backend.ts`: `LeadInput`: `kind: "starter" | "call"`, `name: string`, `email: string`, `phone: string`, `goal: string`, `slot: string`, `source: string`; `WriteResult`: `ok: boolean`, `reference: string`, `live: boolean`, `message: string`; `Slot`: `id: string`, `startsAt: string`, `label: string`, `dayLabel: string`, `timeLabel: string`, `durationMinutes: number`, `available: boolean`, `live: boolean`

### gym-website-with-sdk-integration

Source record shapes
- `src/lib/backend.ts`: `RemotePlan`: `id: string`, `name: string`, `price: number`, `interval: "month" | "year"`, `blurb: string`, `features: string[]`; `LeadPayload`: `fullName: string`, `email: string`, `phone: string`, `goal: string`, `level: string`, `startDate: string`, `source: string`
- `src/lib/data.ts`: `Program`: `index: string`, `name: string`, `meta: string`, `detail: string`, `image: string`; `Plan`: `id: string`, `name: string`, `price: number`, `blurb: string`, `features: string[]`, `featured: boolean`

### lotka-fresh-food-store

Source record shapes
- `src/components/AuthForm.tsx`: `User`: `orderNumber: string`, `total: number`, `status: string`, `createdAt: string`
- `src/components/CartProvider.tsx`: `CartLine`: `key: string`, `slug: string`, `nameFa: string`, `variant: string`, `unitPrice: number`, `qty: number`, `image: string | null`, `unit: string`; `CartCtx`: `lines: CartLine[]`, `add: (line: Omit<CartLine, "qty"> & { qty?: number }) => void`, `setQty: (key: string, qty: number) => void`, `remove: (key: string) => void`, `clear: () => void`, `count: number`, `subtotal: number`, `open: boolean`, `setOpen: (v: boolean) => void`, `lastAdded: string | null`
- `src/lib/api.ts`: `User`: `sub: string`, `phone: string`, `fullName: string | null`, `exp: number`; `OrderItem`: `productSlug: string`, `nameFa: string`, `variant: string | null`, `quantity: number`, `unitPrice: number`, `lineTotal: number`; `Order`: `id: string`, `orderNumber: string`, `phone: string`, `fullName: string`, `address: string | null`, `city: string`, `note: string | null`, `deliveryMethod: string`, `paymentMethod: string`, `status: string`, `subtotal: number`, `discount: number`, `deliveryFee: number`, `total: number`, `gatewayRef: string | null`, `gateway: string`, `createdAt: string`, `items: OrderItem[]`
- `src/lib/data.ts`: `Category`: `id: string`, `slug: string`, `nameFa: string`, `tagline: string | null`, `image: string | null`, `hue: string | null`; `Variant`: `id: string`, `slug: string`, `nameFa: string`, `categorySlug: string`, `description: string | null`, `image: string | null`, `priceToman: number`, `unit: string`, `variants: Variant[]`, `stockKg: number`, `origin: string | null`, `tags: string[]`, `rating: number`, `reviewCount: number`, `featured: boolean`, `active: boolean`; `Testimonial`: `id: string`, `nameFa: string`, `role: string | null`, `city: string | null`, `quote: string`, `rating: number`, `source: string`
- `src/lib/joorchin.ts`: `JoOrchinStatus`: `configured: boolean`, `serverUrl: string | null`, `appId: string | null`, `mode: "live" | "local"`, `base: string`, `setup: string | null`
- `src/lib/router.tsx`: `Route`: `path: string`, `query: URLSearchParams`

### morrow-and-moss

Source record shapes
- `src/components/language-provider.tsx`: `LanguageContextValue`: `locale: Locale`, `setLocale: (locale: Locale) => void`, `t: (key: MessageKey, values?: Record<string, string | number>) => string`, `number: (value: number, options?: Intl.NumberFormatOptions) => string`, `price: (value: number) => string`, `categoryName: (value: string) => string`, `optionName: (value: string) => string`, `localizeProduct: (product: Product) => Product`
- `src/components/storefront.tsx`: `CartItem`: `items: CartItem[]`, `addItem: (id: string, option: string, quantity?: number) => void`, `updateQuantity: (id: string, option: string, quantity: number) => void`, `removeItem: (id: string, option: string) => void`, `openCart: () => void`, `count: number`, `subtotal: number`
- `src/lib/catalog.ts`: `Product`: `id: string`, `name: string`, `category: string`, `price: number`, `image: string`, `images: string[]`, `description: string`, `details: string`, `options: string[]`, `badge: string`, `rating: number`, `reviews: number`, `featured: boolean`
- `src/lib/info-pages.ts`: `InfoPage`: `shipping: { eyebrow: "practical", title: "shippingReturns", intro: "shippingIntro", sections: [{ heading: "shipping", body: "shippingPolicy" }, { heading: "returns", body: "returnsPolicy" }, { heading: "orderingNote", body: "orderingBody" }] },`, `contact: { eyebrow: "sayHello", title: "getInTouch", intro: "contactIntro", sections: [{ heading: "hereToHelp", body: "contactBody" }, { heading: "stayInLoop", body: "stayInLoopBody" }] },`, `faq: { eyebrow: "goodToKnow", title: "faqTitle", intro: "faqIntro", sections: [{ heading: "canOrder", body: "canOrderBody" }, { heading: "howMade", body: "howMadeBody" }, { heading: "offerShipping", body: "offerShippingBody" }, { heading: "howCare", body: "howCareBody" }] },`
- `src/lib/router.tsx`: `Route`: `path: string`, `segments: string[]`, `query: URLSearchParams`

### pulsefit-studio-website-design

Source record shapes
- `src/components/BookingForm.tsx`: `Prefill`: `classId: ClassId | null`, `day: Day | null`, `time: number | null`, `sessionId: string | null`, `planId: string | null`, `ts: number`; `FormState`: `name: string`, `email: string`, `phone: string`, `classId: ClassChoice`, `day: Day | ""`, `slot: TimeSlot | ""`, `level: Level`, `goals: string`, `reminders: boolean`
- `src/components/ErrorBoundary.tsx`: `Props`: `children: ReactNode`; `State`: `hasError: boolean`
- `src/components/Hero.tsx`: `HeroProps`: `onBook: () => void`, `onSchedule: () => void`, `onBookSession: (session: Session) => void`
- `src/components/Schedule.tsx`: `ScheduleProps`: `coach: CoachFilter`, `onCoachChange: (coach: CoachFilter) => void`, `onBook: (session: Session) => void`; `SessionItemProps`: `session: Session`, `isToday: boolean`, `onBook: () => void`
- `src/components/ui/Diagonal.tsx`: `DiagonalProps`: `from: string`, `to: string`, `flip: boolean`, `accent: string`, `className: string`
- `src/components/ui/Marquee.tsx`: `MarqueeProps`: `tone: "neon" | "lime"`, `items: string[]`, `className: string`
- `src/components/ui/Reveal.tsx`: `RevealProps`: `children: ReactNode`, `className: string`, `delay: number`
- `src/components/ui/SectionHeading.tsx`: `SectionHeadingProps`: `eyebrow: string`, `title: ReactNode`, `description: string`, `align: "left" | "center"`, `className: string`
- `src/data/content.ts`: `ClassType`: `id: ClassId`, `name: string`, `short: string`, `tagline: string`, `level: number`, `duration: number`, `kcal: number`, `coachId: CoachId`, `description: string`, `tags: string[]`, `image: string`, `dot: string`, `accent: string`, `popular: boolean`; `Coach`: `id: CoachId`, `name: string`, `first: string`, `role: string`, `years: number`, `certs: string[]`, `quote: string`, `favMove: string`, `image: string`, `dot: string`; `Session`: `id: string`, `day: Day`, `time: number`, `classId: ClassId`, `coachId: CoachId`, `capacity: number`, `booked: number`; `Plan`: `id: string`, `name: string`, `price: number`, `period: string`, `blurb: string`, `perClass: string`, `features: string[]`, `cta: string`, `badge: string`, `highlight: boolean`; `Story`: `id: string`, `name: string`, `age: number`, `program: string`, `months: number`, `quote: string`, `stats: { value: string`, `image: string`
- `src/lib/schedule.ts`: `Upcoming`: `session: Session`, `at: Date`

### restaurant-website-design-brief

Source record shapes
- `src/components/LanguageSwitcher.tsx`: `Props`: `tone: "light" | "dark"`, `className: string`, `variant: "pill" | "inline"`
- `src/components/MenuPreview.tsx`: `Props`: `menu: MenuBundle`, `compact: boolean`, `showFilters: boolean`, `searchable: boolean`, `stacked: boolean`, `id: string`
- `src/components/ReservationForm.tsx`: `Fields`: `date: string`, `time: string`, `partySize: string`, `name: string`, `email: string`, `phone: string`, `occasion: string`, `notes: string`
- `src/components/Reveal.tsx`: `Props`: `children: ReactNode`, `className: string`, `delay: number`, `as: "div" | "section" | "article" | "li" | "figure" | "header"`
- `src/config/images.ts`: `ImageEntry`: `file: string`, `src: string`, `alt: string`, `credit: string`
- `src/data/menu.ts`: `MenuItem`: `id: number`, `slug: string`, `sectionSlug: string`, `name: string`, `description: string`, `priceCents: number`, `tags: string[]`, `signature: boolean`, `available: boolean`, `sortOrder: number`; `MenuSection`: `slug: string`, `title: string`, `blurb: string`, `sortOrder: number`, `items: MenuItem[]`; `SeedItem`: `slug: string`, `section: string`, `name: string`, `nameFa: string`, `description: string`, `descriptionFa: string`, `priceCents: number`, `tags: string[]`, `signature: boolean`
- `src/data/restaurant.ts`: `DayHours`: `index: number`, `closed: boolean`, `segments: Array<{ open: string`
- `src/i18n/translate.ts`: `I18nValue`: `locale: Locale`, `dir: "ltr" | "rtl"`, `t: Translator["t"]`, `list: Translator["list"]`, `items: Translator["items"]`, `setLocale: (locale: Locale) => void`
- `src/lib/data.ts`: `Review`: `id: number`, `author: string`, `meta: string`, `rating: number`, `body: string`, `source: string`, `sortOrder: number`; `Reservation`: `id: number`, `code: string`, `name: string`, `email: string`, `phone: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `locale: string`, `status: string`, `createdAt: string`; `NewReservation`: `name: string`, `email: string`, `phone: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `locale: Locale`

### restaurant-website-design-brief-2

Source record shapes
- `src/components/MenuPreview.tsx`: `Props`: `menu: MenuBundle`, `locale: Locale`, `compact: boolean`, `showFilters: boolean`, `searchable: boolean`, `stacked: boolean`, `id: string`
- `src/components/ReservationForm.tsx`: `Fields`: `service: string`, `date: string`, `time: string`, `partySize: string`, `name: string`, `email: string`, `phone: string`, `occasion: string`, `notes: string`
- `src/components/Reveal.tsx`: `Props`: `children: ReactNode`, `className: string`, `delay: number`, `as: "div" | "section" | "article" | "li" | "figure" | "header"`
- `src/data/menu.ts`: `MenuItem`: `id: number`, `slug: string`, `sectionSlug: string`, `name: string`, `description: string`, `nameFa: string`, `descriptionFa: string`, `priceCents: number`, `tags: string[]`, `signature: boolean`, `available: boolean`, `sortOrder: number`; `MenuSection`: `slug: string`, `title: string`, `blurb: string`, `titleFa: string`, `blurbFa: string`, `sortOrder: number`, `items: MenuItem[]`
- `src/data/restaurant.ts`: `DayHours`: `day: string`, `short: string`, `index: number`, `closed: boolean`, `segments: Array<{ open: string`
- `src/lib/data.ts`: `Review`: `id: number`, `author: string`, `meta: string`, `metaFa: string`, `rating: number`, `body: string`, `bodyFa: string`, `source: string`, `sortOrder: number`; `Reservation`: `id: number`, `code: string`, `name: string`, `email: string`, `phone: string`, `service: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `status: string`, `createdAt: string`; `NewReservation`: `name: string`, `email: string`, `phone: string`, `service: string`, `date: string`, `time: string`, `partySize: number`, `occasion: string | null`, `notes: string | null`, `locale: Locale`

### skillforge-academy

Source record shapes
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

### versatile-project-management-app

Source record shapes
- `src/app/actions.ts`: `SeedOptions`: `name: string`, `description: string | null`, `icon: string`, `color: string`, `templateKey: string`, `startDate: string | null`, `dueDate: string | null`, `ownerId: number | null`, `withTasks: boolean`, `teamIds: number[]`
- `src/components/terms.tsx`: `Ctx`: `terms: { project: "Project", projects: "Projects", task: "Task", tasks: "Tasks" },`, `defaultTemplate: "blank",`
- `src/lib/colors.ts`: `ColorStyle`: `dot: string`, `solid: string`, `badge: string`, `soft: string`, `text: string`, `topBorder: string`, `swatch: string`
- `src/lib/mock.ts`: `Store`: `workspace: WorkspaceT | null`, `members: MemberT[]`, `projects: ProjectT[]`, `statuses: StatusT[]`, `labels: LabelT[]`, `tasks: TaskT[]`, `comments: CommentT[]`, `activity: ActivityT[]`, `seq: number`; `ProjectSpec`: `name: string`, `description: string`, `template: string`, `icon: string`, `color: string`, `start: number`, `due: number`, `status: ProjectStatus`
- `src/lib/task-ops.ts`: `TaskActions`: `patch: (id: number, patch: TaskPatch) => void`, `move: (id: number, statusId: number, orderedIds: number[]) => void`, `toggleDone: (id: number) => void`, `create: (statusId: number, title: string, opts?: { dueDate?: string | null`, `remove: (id: number) => void`, `addSubtask: (taskId: number, title: string) => void`, `toggleSubtask: (taskId: number, subId: number, done: boolean) => void`, `removeSubtask: (taskId: number, subId: number) => void`; `Filters`: `q: string`, `assignee: "all" | "none" | number`, `priority: "all" | Priority`, `label: "all" | number`
- `src/lib/templates.ts`: `TemplateStatus`: `title: string`, `status: number`, `priority: Priority`, `label: number`, `due: number`, `subtasks: string[]`, `description: string`, `assignee: number`; `ProjectTemplate`: `key: string`, `name: string`, `description: string`, `icon: string`, `color: string`, `statuses: TemplateStatus[]`, `labels: TemplateLabel[]`, `tasks: TemplateTask[]`; `Industry`: `key: string`, `name: string`, `emoji: string`, `blurb: string`, `terms: Terms`, `template: string`, `sampleProjectName: string`
- `src/lib/types.ts`: `Terms`: `project: string`, `projects: string`, `task: string`, `tasks: string`; `WorkspaceT`: `id: number`, `name: string`, `industry: string`, `terms: Terms`, `ownerId: number | null`; `MemberT`: `id: number`, `name: string`, `email: string | null`, `title: string | null`, `color: string`; `ProjectT`: `id: number`, `name: string`, `description: string | null`, `color: string`, `icon: string`, `status: ProjectStatus`, `template: string`, `startDate: string | null`, `dueDate: string | null`, `ownerId: number | null`; `StatusT`: `id: number`, `projectId: number`, `name: string`, `color: string`, `category: Category`, `position: number`; `LabelT`: `id: number`, `projectId: number`, `name: string`, `color: string`; `SubtaskT`: `id: number`, `taskId: number`, `title: string`, `done: boolean`, `position: number`; `TaskT`: `id: number`, `projectId: number`, `statusId: number`, `title: string`, `description: string | null`, `priority: Priority`, `assigneeId: number | null`, `startDate: string | null`, `dueDate: string | null`, `position: number`, `createdAt: string`, `completedAt: string | null`, `labelIds: number[]`, `subtasks: SubtaskT[]`, `commentCount: number`; `CommentT`: `id: number`, `taskId: number`, `authorId: number | null`, `body: string`, `createdAt: string`; `ActivityT`: `id: number`, `projectId: number`, `projectName: string`, `projectIcon: string`, `taskId: number | null`, `actorId: number | null`, `message: string`, `createdAt: string`; `CrossTask`: `id: number`, `title: string`, `priority: Priority`, `dueDate: string | null`, `assigneeId: number | null`, `projectId: number`, `projectName: string`, `projectColor: string`, `projectIcon: string`, `statusName: string`, `statusColor: string`, `category: Category`, `completedAt: string | null`
- Original SQL relations: projects.ownerId → members; statuses/labels/tasks/activity.projectId → projects; tasks.statusId → statuses; tasks.assigneeId and comments.authorId/activity.actorId → members; subtasks/comments/activity.taskId → tasks; taskLabels joins tasks and labels. In the target, opaque IDs and declared relationTarget fields replace SQL foreign keys, while task label IDs are a serialized string list.
- Source table fields are fully listed in the original `src/db/schema.ts` (retained in Git history). Canonical destination fields and private app-owner permissions are declared in `joorchin/models.json`; there is no database runtime in the port.

### juno-park

Source record shapes
- `src/components/ErrorBoundary.tsx`: `Props`: `children: ReactNode`; `State`: `hasError: boolean`
