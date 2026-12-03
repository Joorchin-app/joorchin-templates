# juno-park — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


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


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/components/ErrorBoundary.tsx`: `Props`: `children: ReactNode`; `State`: `hasError: boolean`
