# Production Readiness Audit — Lotka Fresh Store v2

**Scope:** `refining-lotka-fresh-store-v2` (React 19 + Vite 7 + Tailwind CSS 4, RTL/Persian storefront, BYF runtime).
**Method:** code audit → baseline measurements in a real Chromium (dev server, production build, production preview) → fixes → re-audit. Every claim below is marked with how it was verified; anything that could not be run in this sandbox is listed explicitly in §G.

Baseline tooling note: there was no linter configured at all. One was added (`pnpm lint`, ESLint flat config) and passes clean.

---

## A. Issues discovered (by severity)

### Critical
1. **Vulnerable `vite@7.3.7`** — the dev server in this version permits remote code execution (GHSA advisory, patched in 7.3.8). `pnpm audit` baseline: **23 vulnerabilities (1 critical, 21 high, 1 moderate)** — the other 22 were all in dev-only `tar@7.5.x` used by the export scripts.
2. **Product pages had an empty `<title>`** — a `<title>` element was rendered inside the breadcrumb `<nav>` on the product page. Browsers honoured it by discarding the real document title: verified in Chromium, `document.title === ""` on every product page (SEO, link previews, history all broken). All other pages shared one static title.
3. **Cart drawer & admin dialogs were not real dialogs** — no Escape handling, no focus trap, no focus restore, no scroll lock, no `aria-modal`. Keyboard users could tab behind the drawer; background scrolled on touch devices.
4. **Persian text visibly broken by CSS letter-spacing** — `.eyebrow` applied `letter-spacing: 0.18em` and the header tagline `tracking-[0.3em]` to Persian words. Letter-spacing disconnects Arabic-script joins, so words render as isolated letters (verified in screenshots). This affected most labels on every page.

### High
5. **Touch targets too small** — quantity steppers and icon buttons were 28–36px (`h-7/h-8/h-9 w-7/w-8/w-9`), footer/breadcrumb text links ~17–22px tall. Baseline Chromium audit: 14–19 interactive elements under 24px on every page.
6. **WCAG AA contrast failures** — computed ratios: `ink-faint #7c8983` on paper **3.41**, `sage #8c9a8e` on paper **2.76**, `persimmon #d9622b` small text on paper **3.43**, white on persimmon (announcement bar, primary buttons) **3.66** — all below the 4.5:1 AA minimum for normal text.
7. **iOS Safari auto-zoom on every form field** — `.field` used `font-size: 0.95rem` (15.2px); iOS zooms on focus below 16px.
8. **Initial JS payload 1,087 KB (333 KB gzip) in one chunk**, including the entire admin area and the `framer-motion` animation library, downloaded by every first-time mobile visitor. `js-tiktoken` was a declared production dependency that is imported nowhere (dead supply-chain weight).
9. **Search box lied about the active filter** — the catalog search input was uncontrolled (`defaultValue`); navigating to “remove filters” left the old query visible while the results were unfiltered.
10. **No favicon, no Open Graph/Twitter metadata, no robots.txt, no structured data, no per-route meta description.**
11. **Raw internal error messages shown to visitors** — the root error screen and form catches rendered `error.message` from the SDK/network layer verbatim.
12. **Persisted cart was trusted blindly** — `localStorage` rows were only checked for a truthy `id`; a hand-edited or corrupted payload (negative/string qty or price) produced NaN/negative totals.

### Medium
13. **No horizontal-overflow guard** — no `overflow-x` protection on `html/body`, while decorative elements are absolutely positioned outside their containers (`-inset-3` frame, rotated stamps) and the footer wordmark is `whitespace-nowrap`. (Baseline audit found **no active** overflow at any of the 9 viewports with seed data — this was latent fragility, now guarded.)
14. **Mobile admin navigation consumed ~half the first screen** — the admin sidebar stacked vertically on phones: brand block + 5 full-width links + user block before any content.
15. **Hero used `70vh`** — on mobile browsers the URL bar show/hide changes `vh`, making the hero jump. Hero image was 522 KB with no dimensions/`fetchpriority`, and no `sizes` on any responsive image.
16. **Unused webfonts shipped** — Sahel (71 KB, referenced by no CSS rule) and Fraunces variable (135 KB, downloaded for numerals it cannot even render — Persian digits always fell back) were in `public/fonts` and `@font-face`.
17. **Invalid HTML nesting** — `Reveal` rendered a `<div>` inside `<ul>` wrapping `<li>` (FAQ, home services); a `<figcaption>` sat outside its `<figure>`; footer jumped from (implicit h2) to `h3`; testimonial star rating put `aria-label` on a `div` with no role (never announced).
18. **Phone numbers were barely validated** — cart checkout accepted any non-empty string; the contact form’s phone field was a plain text input; no `type=tel`/`autocomplete` on checkout phone.
19. **CMS fragility** — `loadStore` only checked the `site` content block; a missing hero/faq/gallery block crashed the whole storefront mid-render (`readContent` throws) instead of failing once, clearly, in the loader. `listContent` crashed on a null `value`; seed-mode `listRows` crashed on an unknown model.
20. **`AddToCart` leaked its confirmation timer** (never cleared on unmount/re-click).
21. **Header scroll listener re-rendered on every scroll event** (unthrottled `setState`).

### Low
22. Literal `{لوتکا}` braces rendered in the login footnote (JSX accident).
23. Latin-digit money formatting (`2,000,000`) in one hint box, against the store’s Persian-numeral convention; product rating review-count likewise unlocalised.
24. The “سفارش تلفنی” (call to order) header button navigated to the contact page instead of placing the call, and was hidden entirely on phones.
25. Admin products table (`min-w-[820px]`) was scrollable on mobile but not keyboard-focusable/announced as a scroll region.
26. `vite.config.ts` rejected the Joorchin/Arena preview hostnames (403 in dev/preview), breaking live preview.
27. No `<noscript>` fallback, no `theme-color`, `viewport` lacked `viewport-fit=cover` (safe-area insets unusable on notched phones).

---

## B. Implemented fixes (by file)

**Global CSS — `src/pages/globals.css`**
- Removed Sahel + Fraunces `@font-face` (files deleted from `public/fonts`); `--font-latin` is now `Georgia, "Vazirmatn", system-ui, serif` so Persian digits consistently use Vazirmatn.
- Colour tokens darkened for AA (see §E): `persimmon #bc521f`, `persimmon-deep #9c4419`, new `persimmon-light #f2996b` for text on pine, `ink-faint #5d6d66`, `sage #5a6e60`.
- `html/body { overflow-x: hidden; overflow-x: clip; }` guard.
- `.eyebrow` letter-spacing removed (0) — Persian labels now join correctly.
- `.field`: `font-size: 1rem` (≥16px, stops iOS zoom) + `min-height: 2.75rem` (44px touch target).

**New files**
- `src/lib/useDialog.ts` — shared dialog behaviour: Escape, Tab trap, scroll lock, focus-in (with mount-handshake retry) and focus restore.
- `src/lib/meta.ts` — `setPageMeta`/`usePageMeta` (document title + meta description).
- `public/favicon.svg` (from the existing logo mark), `public/site.webmanifest`, `public/robots.txt` (`Disallow: /admin`), `public/_headers` (nosniff/referrer/permissions-policy + long caching for `/fonts/*`, `/assets/*`).
- `eslint.config.mjs` + `pnpm lint` script (project previously had no linter).

**Routing & loading — `src/main.tsx`, `src/pages/(site)/layout.tsx`, `src/pages/admin/(dashboard)/layout.tsx`, `src/pages/admin/login/page.tsx`**
- All secondary routes and the entire admin area are `React.lazy` code-split (Home + storefront shell stay eager for LCP). Suspense fallbacks added.
- Root error screen no longer prints raw error text (logged to console; visitors get one clear message + retry). Admin link only shown when configured.
- Per-route titles/descriptions owned centrally in the storefront layout (home, listings incl. category filter, **product pages**, cart, faq, contact, gallery, services); admin pages get “پنل مدیریت | لوتکا”, login gets its own title.

**Header / menu — `src/components/site/Header.tsx`**
- Mobile menu rebuilt with a CSS grid-rows transition (no animation library): `aria-controls`, Escape-to-close with focus return, auto-close on resize to ≥1024px, focus removed from the closed panel.
- rAF-throttled scroll listener. 44px menu/cart/phone targets. Logo row shrinks (`min-w-0`, smaller type on phones) instead of forcing width. Tagline tracking removed. “سفارش تلفنی” is now a real `tel:` link at all sizes (added to the mobile menu too). Announcement bar uses the AA-safe persimmon.

**Cart — `src/components/site/CartDrawer.tsx`, `CartView.tsx`, `CartProvider.tsx`, `AddToCart.tsx`**
- Drawer is a proper `role="dialog"`/`aria-modal` using `useDialog` (Escape/trap/scroll-lock/focus restore), CSS slide transition, safe-area padding top/bottom, all steppers/removers 44px, close button 44px with `data-autofocus`.
- Checkout phone: `type=tel`, `autocomplete=tel`, digit-count validation (8–15), `aria-invalid`/`aria-describedby`, generic failure message (raw SDK errors go to console only).
- Persisted cart sanitised on load (finite qty/price, clamped, string-normalised).
- `AddToCart`: timer cleared on unmount/re-click; compact button 44px.

**Catalog & product — `CatalogControls.tsx`, `ProductCard.tsx`, `ProductGallery.tsx`, `products/page.tsx`, `products/[slug]/page.tsx`**
- Search input is controlled and re-syncs from the URL (fixes the stale-query bug, verified by automated browser test); visible clear button; 44px controls.
- Stray in-body `<title>` deleted (layout now owns titles — verified: product title went from `""` to e.g. `مرغ کامل بومی | لوتکا`).
- Gallery rebuilt as stacked images + CSS crossfade (no animation library); inactive slides `aria-hidden`; thumbnails ≥44px with `aria-current`.
- Images get `width/height` + `sizes` (CLS), rating review-count localised to Persian digits, free-shipping hint uses `faThousands`.
- Breadcrumb/category links given ≥24px (breadcrumbs) / 44px (category rail) targets.

**Home & content pages — `page.tsx`, `faq`, `services`, `gallery`, `contact`, `not-found`, `Footer.tsx`, `SectionHead` usages**
- Hero: `70svh` (stable under mobile URL bars), `fetchPriority="high"`, dimensions, `sizes="100vw"`; hero JPEG recompressed 522→360 KB (same dimensions/file, q80 progressive).
- Decorative offset frame tightened on phones (`-inset-2 sm:-inset-3`).
- Valid semantics: `Reveal as="li"` for list items, quote wrapped in `<figure>`, footer headings `h2`, stars get `role="img"`.
- `scroll-mt-40` on service cards so `#b2b`/`#bulk` footer anchors land below the sticky header.
- Footer links ≥32px tall / ≥24px wide with the light persimmon hover tint on pine. Eyebrows on pine backgrounds switched to `persimmon-light`.
- 404 uses `70svh`.

**Reveal — `Reveal.tsx`** — rewritten from framer-motion to IntersectionObserver + CSS transitions (identical API/props). Content is shown immediately when IO is unavailable or `prefers-reduced-motion` is set, so it can never remain invisible.

**Data layer — `src/lib/content.ts`, `src/lib/entities.ts`**
- `loadStore` validates all required content blocks up front and fails with the existing clear Persian setup message.
- `listContent` null-safe; seed-mode `listRows` unknown-model-safe; `sendMessage` validates phone format server-side-boundary style (same 8–15 digit rule).

**Admin — `AdminNav.tsx`, `CategoriesAdmin.tsx`, `ProductsAdmin.tsx`, `ContentEditor.tsx`, `LoginForm.tsx`, `ui` usages**
- Mobile: nav becomes a horizontal scrollable bar (was a full-height stacked pane); logout reachable on mobile (header button) and desktop block restores at `lg`.
- Category/product dialogs are real dialogs via `useDialog` (Escape/trap/scroll-lock/focus), `aria-modal` + labels, `75dvh` form cap, `overscroll-contain`.
- All icon buttons 44px. Products table wrapper is a keyboard-focusable labelled scroll region.
- Login: generic credential-failure message (no account enumeration via distinct SDK errors), 44px password-visibility toggle, `{لوتکا}` literal-brace bug fixed.

**HTML/head — `index.html`** — `viewport-fit=cover`, `theme-color`, robots meta, favicon + manifest, Open Graph + Twitter cards (using `%BASE_URL%` so preview subpaths resolve), JSON-LD `Store` schema from the seed store data, font preloads for the two first-paint faces, `<noscript>` message.

**Build/deps — `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `.gitignore`**
- Removed `framer-motion` (all animation reimplemented in CSS/IO) and dead `js-tiktoken`.
- `vite 7.3.7 → 7.3.8` (fixes critical dev-server RCE), `tar 7.5.24 → ^8.1.10` (fixes 22 export-tooling advisories).
- `server/preview.allowedHosts: true` so Joorchin/Arena preview proxies load the dev server (dev-only setting).
- `.gitignore` now covers `node_modules/`, `dist/`, `*.tar.gz`.

---

## C. Mobile responsiveness

**Root causes fixed (not media-query patches):** sub-16px input text (iOS zoom), `vh` hero instability, missing safe-area handling (`viewport-fit=cover` + `env(safe-area-inset-*)` on header bar and drawer), 28px touch targets, header row that could not shrink, admin pane that stacked full-height on phones, and the absence of any horizontal-overflow guard behind decorative absolute elements.

**Actually tested** (Chromium via Puppeteer, dev server; production build also spot-checked — see §F): all 9 requested viewports — 320×640, 375×812, 390×844, 430×932, 768×1024, 1024×1366, 1366×768, 1440×900, 1920×1080 — across 9 routes (home, products, product detail, cart, faq, contact, gallery, services, 404) = **81 page×viewport combinations** before fixes and again after, plus a final 36-combination subset after the last edits.

- Horizontal overflow: **0px on every combination, before and after** (baseline overflow was latent, not active — the guard now prevents regressions with real/edited content).
- Sub-24px interactive elements at 375px: **14–19 per page → 1** (the remaining one is the visually-hidden skip link, which expands on focus — the standard accessible pattern, not a visual touch target). All primary controls are now 44px.
- Screenshots reviewed at 320/375/1440 (home, products, product, drawer).

Not directly testable here: real iOS Safari / Android Chrome devices (see §G). iOS-specific behaviours were addressed by construction (16px inputs, `svh`, safe-area insets, `viewport-fit=cover`) but not on-device verified.

---

## D. Performance improvements (measured)

| Metric | Before | After |
|---|---|---|
| Initial JS chunk | 1,087 KB (333 KB gzip), single chunk incl. admin | **854 KB (262 KB gzip)** entry; admin + secondary routes split into 18 on-demand chunks (~90 KB total, only loaded when visited) |
| Production deps | `framer-motion`, `js-tiktoken` (unused) | both removed; animation is CSS/IO |
| Webfonts in dist | 413 KB (10 files incl. unused Sahel/Fraunces) | **196 KB** (8 files, 2 preloaded) |
| Hero image | 522 KB | **360 KB** (same 1672×941, q80) |
| Lighthouse (production build, mobile emulation) | not run at baseline | **Perf 73 · A11y 100 · SEO 100 · CLS 0** · LCP 5.7s · TBT 290ms (simulated throttling, localhost) |

CLS is protected structurally: aspect-ratio image containers + explicit `width/height`/`sizes` on content images, hero `fetchpriority=high`, font `display=swap` + preloads.

**Remaining weight is upstream:** the entry chunk is dominated by `@joorchin/client-sdk` (its dist is a single 690 KB `sdk.js`, statically imported because `photo()`/render paths call `getClient()` synchronously). Splitting it requires an async-init refactor of `src/lib/joorchin.ts` (dynamic `import()` in bootstrap when configured) — recommended as a follow-up, not risked blindly in this pass. Rollup still warns about the >500 KB chunk for this reason.

---

## E. Security & accessibility

**Security**
- `pnpm audit`: **23 vulnerabilities (1 critical, 21 high, 1 moderate) → 0.** Vite patched past the dev-server RCE; `tar` (export tooling only, never shipped to browsers) moved to the patched v8 line. Export scripts re-verified end-to-end on tar v8.
- No secrets in frontend code: only `VITE_APP_ID`/`VITE_JOORCHIN_SERVER_URL` (documented public values) are read; no keys, tokens or credentials anywhere in `src/`.
- No `dangerouslySetInnerHTML`/eval/`innerHTML` sinks exist in the codebase.
- Error hygiene: root error screen and form catches no longer render raw SDK/network messages to visitors (console only); login returns one generic credential error (prevents phone-number account probing).
- Input validation: checkout/contact phone format (8–15 digits) enforced in UI *and* in `sendMessage`; cart storage sanitised against tampered/corrupt payloads; CMS loaders fail gracefully on missing/null content instead of crashing.
- `public/_headers` adds `nosniff`, `Referrer-Policy`, and a restrictive `Permissions-Policy` for Cloudflare Workers assets hosts (ignored harmlessly elsewhere). No frame-denying header was added deliberately — Joorchin previews embed the app.
- Model permissions were already correct (public read restricted to `published` rows/fields; writes restricted to staff presets) and were left untouched.

**Accessibility (WCAG 2.2 AA targets)**
- Contrast after token changes (computed): ink-faint on paper **5.11** (was 3.41), sage on paper **5.13** (was 2.76), persimmon on paper **4.50** (was 3.43), white on persimmon **4.81** (was 3.66), persimmon-light on pine **5.64** (was 3.38 for the old tint on dark), persimmon-deep on paper **6.04**. ink-soft/danger already passed and are unchanged.
- Dialogs: Escape, focus trap, scroll lock, focus restore, `aria-modal`/labels (drawer + both admin dialogs); mobile menu `aria-expanded`/`aria-controls` + Escape.
- Touch targets ≥24px everywhere (44px for primary controls); skip link retained.
- Semantics: valid list/figure nesting from `Reveal`, footer heading order fixed, star-rating `role="img"`, gallery `aria-current` corrected, inactive gallery images `aria-hidden`, FAQ `<details>` kept native.
- Motion: `Reveal` honours `prefers-reduced-motion`; global CSS already collapses transitions under reduced motion; new transitions use `motion-reduce:transition-none`.
- Persian letter-spacing defect (§A.4) fixed — this was also a readability defect for low-vision users.
- Lighthouse accessibility: **100**.

---

## F. Testing results (actually run)

| Check | Result |
|---|---|
| `pnpm typecheck` (`tsc --noEmit`) | ✅ pass |
| `pnpm lint` (new ESLint gate) | ✅ pass, 0 problems |
| `pnpm test` (node:test, 12 tests) | ✅ 12/12 pass |
| `pnpm check:joorchin` (contract + compatibility) | ✅ PASS |
| `pnpm audit` | ✅ **0 vulnerabilities** (baseline 23) |
| `pnpm build` (production) | ✅ builds; entry 854 KB/262 KB gzip |
| `pnpm export:joorchin` (builds at `/` **and** `/app/joorchin-compat/`, then tars) | ✅ OK (127 entries) — verifies `%BASE_URL%` assets at preview subpath |
| `pnpm export:bundle` (tar v8) | ✅ OK |
| Browser audit, dev server — 81 combos (9 routes × 9 viewports) | ✅ 0 horizontal overflow, 0 console errors, 0 failed requests (before: same 0/0/0 but 14–19 small targets/page and empty product titles) |
| Browser audit after final edits — 36 combos | ✅ 0/0/0; only sub-24px element is the sr-only skip link |
| Interactive browser suite (25 checks: menu open/Escape/focus, drawer open/lock/focus/qty/Escape/restore, cart persistence, search filter, stale-search regression, category filter + title, gallery thumbs, FAQ, `#b2b` anchor, 404, corrupt-cart sanitisation) | ✅ **25/25 pass** |
| Production build served (`vite preview`) in Chromium | ✅ 5 routes: correct titles, 0 errors, 0 failed requests |
| Lighthouse (mobile, production build) | Perf **73**, A11y **100**, SEO **100**, CLS **0**, LCP 5.7s, TBT 290ms |

Screenshots were visually reviewed at 320px, 375px and 1440px (home/products/product/drawer) before and after.

---

## G. Remaining issues & limitations (honest list)

1. **Hosted Joorchin flows could not be tested** — no `VITE_APP_ID`/hosted app exists in this sandbox, and admin/login routes intentionally redirect to `/` in unconfigured preview. Staff sign-in, `requireStaff`, media uploads, the guest Forms inbox (contact + cart-draft submission), and live-data loading are **code-reviewed, typechecked and linted only**. Before publishing a real store: verify live sign-in/permissions, a real contact submission landing in the inbox, an image upload, and asset import against a configured app (the steps in `JOORCHIN_INTEGRATION.md` §Verification).
2. **Admin UI was not browser-tested** for the same reason (unreachable in preview mode). Admin changes are mechanical (dialog hook, 44px targets, mobile nav) and typecheck/lint-clean, but a phone-sized pass over پنل مدیریت on a configured app is still required.
3. **Real devices/browsers not tested:** iOS Safari, Android Chrome, Firefox, Edge. Only Chromium was available (downloaded via npm; the sandbox network allowlist blocks Playwright browser downloads and apt). iOS-specific fixes are by-construction, not on-device verified.
4. **Entry JS still 854 KB** because `@joorchin/client-sdk` ships one 690 KB module imported statically (see §D). Follow-up: async SDK init in `src/lib/joorchin.ts` so preview/unconfigured builds skip it and production defers it; or upstream chunking. Lighthouse LCP 5.7s (simulated) is dominated by this + hero image.
5. **No responsive `srcset` variants** — the Joorchin asset SDK returns a single URL per image key, so per-breakpoint files would need declared assets + SDK support; hero was recompressed instead. Revisit if the platform exposes width parameters.
6. **SEO finalisation needs the production domain:** `og:image`/Twitter image are base-relative (some crawlers require absolute URLs), and no canonical URL or `sitemap.xml` was added because the domain is unknown. Add absolute URLs + `<link rel="canonical">` + sitemap once the domain is fixed. Per-route titles/descriptions are now dynamic; note product/listing descriptions are truncated client-side text (SPA) — server-side rendering would be needed for full crawler fidelity, which the BYF runtime does not provide.
7. **Store loader fetches the full catalog for every route** (architecture retained deliberately — the storefront shell needs site config everywhere). Fine at this catalog size; revisit with pagination/server filtering if the catalog grows by orders of magnitude.
8. **No payment/stock reservation exists** (pre-existing product decision, documented in `JOORCHIN_INTEGRATION.md`): checkout is a phone-callback draft. That is a business limitation, not fixed here.

---

## Addendum — post-release fix: cart drawer rendered at the bottom of the page

**Reported by:** the store owner after the first preview — “when you click add to cart, a modal is displayed at the bottom of the website.”

**Reproduced in Chromium before fixing:** drawer computed `position: relative` (not `fixed`), panel top at 1135px in an 812px viewport, natural in-flow height (444px) instead of full-viewport. (This defect predates the audit rewrite — the original template combined `paper-grain` + `fixed` the same way — and the first audit round missed it because the interactive checks asserted DOM/dialog state but not geometry. That assertion now exists.)

**Root cause:** all custom component classes (`.paper-grain`, `.field`, `.eyebrow`, `.stamp`, …) were *unlayered* CSS. In CSS cascade layers, unlayered author styles outrank layered ones regardless of specificity — and Tailwind v4 puts utilities in `@layer utilities`. So `.paper-grain { position: relative }` silently beat `.fixed` on the drawer, `lg:sticky` on the admin sidebar, `pr-9`/`pl-12` icon padding on inputs (search icon overlapped typed text: 12.8px instead of 36px), `sm:w-52` on the sort select (168px instead of 208px), and `text-[0.58rem]` on the admin eyebrow.

**Fix (`src/pages/globals.css`):** moved all custom component classes into `@layer components`, the layer Tailwind reserves for this purpose, which sits below utilities. Utilities now win where both are present; custom defaults still apply everywhere else. No component code changed.

**Verified after fix:** drawer `position: fixed`, top 0, height = viewport height (screenshot reviewed); search padding-right 36px; select width 208px; interactive suite 26/26 incl. the new geometry regression check; typecheck/lint/12 tests/compat/production build pass; responsive subset (36 combos) still 0 overflow / 0 errors.

**Addendum 2 — cart drawer enter animation.** The drawer’s enter motion never played (exit did): the `mounted + requestAnimationFrame → visible` handshake batched into a single paint, so the panel’s first paint was already at its final position (verified by sampling the panel’s on-screen edge every ~16ms: enter was `375 → 0` in one frame, while exit progressed smoothly). Fixed by driving the drawer with CSS mount/exit animations (`lotka-drawer-in/out`, `lotka-scrim-in/out` in `globals.css`) and a closed/open/closing phase in `CartDrawer`, which start on first paint regardless of React batching. Verified: enter samples `375 → 291 → 219 → 161 → … → 0`, exit samples `0 → 95 → 235 → … → 375 → unmount`; interactive suite now 28/28 including enter-animation and mobile-menu transition assertions. Reduced-motion users still get near-instant motion via the global reduced-motion block.

**Addendum 3 — in-cart quantity steppers on product cards/detail.** `AddToCart` now reflects cart state: with qty 0 it renders the add button (first click still opens the drawer); with qty ≥ 1 it renders a `− qty +` stepper (44px targets, Persian-digit count with `aria-live`) on both `ProductCard` and the product detail page, so shoppers can keep adjusting amounts in place without reopening the drawer — decrementing to zero removes the line and restores the “+”. Stepper “+” is capped at available stock (`max={product.stock}` at both call sites), which also stops out-of-stock products (stock 0) from being addable. Focus continuity: the original “+” unmounts when the stepper replaces it, so the drawer’s focus-restore initially had no target; `AddToCart` now hands focus to the stepper “+” when focus drops to `<body>` after the drawer closes (polls briefly, never steals focus the user placed elsewhere). Verified in Chromium: 12/12 stepper lifecycle checks (add → stepper ۱ → increment ۲ without drawer → decrement to zero → “+” restored → persistence across reload → detail-page stepper) plus the full interactive suite at 28/28.

**Addendum 4 — boilerplate-notes + skills alignment (2026-12-20).** The `Boiler-plate/` directory in `Joorchin-app/joorchin-templates` and its `.agents/skills/` (10 skills) were studied in full and the site audited line-by-line against them.

*Which boilerplate applies:* Lotka declares `runtime: "byf"`, so the applicable contract is `Boiler-plate/starters/byf/` (AGENTS/START_HERE, REPOSITORY_CONTRACT, FLOW, FINDINGS), not the native scaffold. FLOW.md is explicit: external BYF apps are not converted to native. Native-only rules (protected `src/api/*` files, plugin-installed Shop/Auth/Admin pages, `contact-info` client, `check:delivery`, preflight, `dev-mock`) are therefore documented N/A rather than faked. Verified compliant already: `scripts/check-compat.mjs`, `export-bundle.mjs`, `project-contract.mjs` and all `joorchin/contracts/*.json` are byte-identical to the starter (`export-source.mjs` intentionally differs: direct Vite binary + wrangler exclusions); config seam clean (only `src/lib/joorchin.ts` reads `VITE_APP_ID`; zero `fetch(`/axios/`/api/v1` literals in `src`); router basename from `BASE_URL`; `base: process.env.VITE_BASE || "/"`; models carry explicit 4-action permissions, staff presets, `publicRead` allowlists + `published` gating, Persian labels, indexed `sortOrder`; all 10 declared images exist and are rendered via `image()`/`photo()`; guest writes go through the documented Forms plugin surface; staff surface checks `tokenKind === "site_admin"` membership. Two apparent violations were investigated and cleared with evidence: `@font-face` `url(/fonts/…)` (Vite rewrites public-asset URLs with the base in built CSS — verified in `dist/`), and the missing `js-tiktoken` dependency (SDK 0.4.2 bundles its tokenizer via `--alias:js-tiktoken/lite=…`; starter rule #9 targets 0.3.x — proven by a clean-tree frozen install + build with the package absent).

*Changes made from the notes:* (1) Persistent «پیش‌نمایش محلی» label in the sticky header whenever the store is unconfigured — the starter `joorchin.ts` allows demo fixtures only behind an explicit condition **and a persistent visible label**; writes were already disabled, the label was missing. (2) Single-sourced structured data per QUALITY.md: `useJsonLd` in `meta.ts` now renders Store (from live `site_content`, replacing the static index.html schema that duplicated seed contact data), Product (IRR pricing = toman×10, stock availability, rating mirrored only when reviews exist) and BreadcrumbList on detail pages, FAQPage on the FAQ page — with unmount cleanup; `setPageMeta` also mirrors title/description/image into OG/Twitter tags. (3) `Intl.NumberFormat("fa-IR")` for grouped numbers (output-identical, verified). (4) `DESIGN.md` + `AGENTS.md` authored from the live tokens/contracts; `JOORCHIN_INTEGRATION.md` upgraded to the BYF template (app-ID/API-origin/auth-surfaces/managed-images rows, evidence table, plain "Not verified" list). (5) CI gate `.github/workflows/lotka-compat.yml` (starter workflow adapted to the subfolder layout: corepack-pinned pnpm via `package_json_file`, frozen install, lint/test/typecheck, root+preview-prefix builds, compat check, both exports as artifacts).

*Changes made from the skills* (Web Interface Guidelines fetched live; review-animations/animate/emil-design-eng/apple-design; ui-ux-pro-max searches; impeccable — its launcher engine could not be downloaded in this sandbox, so project context was read directly per the skill's fallback; design-taste-frontend in Preserve mode; minimalist-ui/high-end-visual-design guardrails only): Reveal `transition-all` → explicit `opacity,transform`; press feedback everywhere it was missing (`.btn-outline:active`, stepper/drawer buttons — Tailwind v4 drives the standalone `scale` property, so transition lists name `scale`); `.field` gains a `:focus-visible` ring on top of its border/bg focus (keyboard affordance); `touch-action: manipulation` on controls, intentional `-webkit-tap-highlight-color`, `color-scheme: light`; fragment anchors measure the real sticky-header height into `--lotka-anchor-offset` (ResizeObserver) instead of a guessed constant; reduced-motion drawer now crossfades (180ms opacity) instead of being killed outright, all other movement still collapses; route fallback is a branded skeleton matching layout shape; 7 admin numeric fields gained numeric/decimal `inputMode`; drawer scroll container got `overscroll-contain`; headings `text-wrap: balance`. Already-compliant items verified, not churned: 43 `aria-label` sites + semantic controls, image dims/`lazy`/`fetchpriority`, tabular numerals, no `autoFocus`/paste-blocking/`ease-in`/`scale(0)`, destructive-action confirms in admin, IntersectionObserver-only reveals, blur confined to sticky/fixed layers, URL-synced catalog state. Deliberately **not** applied (identity conflicts, per design-taste §11.C preservation + the preserve-identity constraint): eyebrow/section-numbering caps, em-dash ban (Persian copy voice), dark-mode mandate (single light brand theme, now declared), banned-icon/font/layout lists, ui-ux-pro-max's generated design system (refine-mode instead of replace), drawer swipe-to-dismiss (gesture/focus complexity with no real-device testing available; Escape/buttons/keyboard paths exist).

*Verification (Chromium, dev server + production builds):* dedicated boilerplate/skills check 19/19 (banner present as `role="status"` in sticky header; exactly one dynamic ld+json on home with single-sourced telephone; Product/Breadcrumb/FAQ schemas parse and mirror visible content; product schema removed on navigation; Reveal transition-property is `opacity, transform`; add-button computed `scale: 0.94` while `:active`; reduced-motion drawer samples show constant position with animating opacity; `#b2b` lands 13px below the measured header; zero page errors). Regression: interactive suite 28/28, stepper lifecycle 12/12, responsive sweep 36 combos clean (0 overflow/errors/failed; only the sr-only skip link under 24px). Gates: lint/typecheck clean, tests 12/12, `check:joorchin` PASS, builds at `/` and `/app/test-app/` PASS, exports regenerated (135 entries). *Still unverifiable here* (unchanged): hosted import/provisioning, live staff auth/permissions, Forms inbox persistence, managed-image ingestion — no mapped Joorchin app exists in this environment; they are listed as pending in `JOORCHIN_INTEGRATION.md`. Also flagged for the templates-repo port: `templates.json` has no entry for `refining-lotka-fresh-store-v2` (only `lotka` / `lotka-fresh-food-store`).

---

## H. Final assessment

**Production-ready with known limitations.**

The storefront (the public, revenue-facing surface) now passes clean: production build, typecheck, lint, tests, compat checks, zero known vulnerabilities, zero console/network errors in Chromium at all 9 requested viewports, accessible dialogs/keyboard flows verified end-to-end, and AA contrast throughout. Visual identity, architecture and the Joorchin BYF contract were preserved; the Joorchin export/compat tooling still passes untouched.

The limitations above are real and bounded: everything that depends on a *configured* Joorchin app (auth, admin screens in-browser, live form submissions, media upload) still needs one verification pass against a real app before public launch, the SDK-sized entry bundle caps Lighthouse LCP, and canonical/sitemap/absolute social URLs await the production domain. None of those require code changes to the storefront itself — they require the hosted environment this sandbox cannot provide.
