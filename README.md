# Generated site scaffold

React, Vite and Tailwind v4 template, copied into each new generated app. `src/App.jsx` finds pages in `src/pages/**/*.jsx`. Until a page exists for `/`, it shows the "Your site is being built" placeholder.

Architecture, ownership layers and the scaffold standard live in [`docs/GENERATED_SITE_ARCHITECTURE.md`](../../../docs/GENERATED_SITE_ARCHITECTURE.md). Which files the platform owns is defined in [`sdks/contracts/schemas/platform-files.ts`](../../../sdks/contracts/schemas/platform-files.ts); it is not listed here. This file is copied into every app workspace, so keep it short and factual.

## Structure

```
src/
├── App.jsx, main.jsx     # Platform entries (page discovery, providers, attribution)
├── api/                  # Data seam (joorchin.js), auth, upload, plugin APIs
├── lib/                  # money, cart, i18n, page routes, cn() helper
├── platform/             # Providers and runtime-identity.json
├── components/           # Platform UI: placeholder, skeleton, error boundary, theme toggle, attribution
│   └── ui/               # Seeded shadcn-style primitives (Radix) and UploadProgressButton
├── sections/booking/     # Booking flow: state machine plus replaceable views
├── styles/               # tokens.css (@theme), base, components (shadcn bridge), utilities, site, miniapp
├── config/               # plugins, pwa, site
├── locales/              # en.json, fa.json
├── seo/, pwa/            # Head/SEO components, PWA install
├── miniapp/              # Telegram Mini App entry (second Vite entry)
└── index.css             # Website stylesheet entry: imports + @source
```

## Rules of thumb

- `@/api/joorchin` is the only data seam.
- Theme tokens in `styles/tokens.css` change only through the design tools (`update_design_decisions`, which calls `set_theme`). Site-only CSS goes to `styles/site.css`.
- Pages, layout and visual composition are authored per site. The scaffold ships behavior and primitives, not page designs.
- The auth plugin provides app-scoped OTP and password login plus OTP password recovery in `src/api/plugins/auth.js`. The generated visitor login page should offer both methods and recovery; the plugin owns the `/admin/login` page.
- Upload flows use `components/ui/UploadProgressButton.jsx` with real transport progress from `api/upload.js`. Keep it at `100` while the API processes the file. Do not replace measurable progress with a spinner or a simulated timer.

## Dev

```bash
pnpm install
pnpm dev
```

After changing `package.json`, template files that must be baked into the preview image, or `IMAGE_VERSION`, rebuild with `bun run build:generated-site:local` (from `be/vps`). Bump `IMAGE_VERSION` to force a new tag when the lockfile did not change.

See [`docs/GENERATED_APP_DEPENDENCIES.md`](../../../docs/GENERATED_APP_DEPENDENCIES.md) for the dependency model: agent installs, plugins, validation auto-fix and production publish.

Staff reports use `@/api/backoffice/data-export` (install `data-export`). Never
implement CSV, Excel or PDF writers in app pages. `listSources`, `previewExport`,
`downloadExport` and `createExportJob` share the platform export engine; visitor
pages cannot import this staff client. Sensitive values are excluded by default.
