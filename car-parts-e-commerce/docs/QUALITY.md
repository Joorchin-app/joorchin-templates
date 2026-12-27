# Quality checklist (SEO, RTL, accessibility)

Run through this before filling in `JOORCHIN_INTEGRATION.md`. Each item is verifiable in the browser.

## RTL and Persian
- `dir="rtl"` and `lang="fa"` on page roots for Persian sites; layout mirrors (use logical classes: `ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`).
- Fonts only from `public/fonts` via tokens (Vazirmatn default). Persian digits for display, Latin digits in `tel:` and inputs.
- Inputs inherit alignment (`src/styles/base.css` does this); do not override with `text-align: left`.
- Icons that imply direction (arrows, chevrons) are mirrored.

## SEO
- Every page renders `<SeoHead title description />` from `@/seo/SeoHead` with unique Persian copy (title under 60, description under 160 characters).
- One `<h1>` per page; headings in order. Detail pages derive title and description from the record.
- Structured data where it applies: `organizationJsonLd` on Home, `breadcrumbJsonLd` on detail pages, `faqJsonLd` for FAQ blocks, `articleJsonLd`/`productJsonLd` via `ArticleSeo`/`ProductSeo` (`@/seo/EntitySeo`).
- Images use `image(key, { width, format: "webp" })`, have real `alt` text, explicit `width`/`height`, and `loading="lazy"` below the fold.
- Internal links use React Router `Link`; no dead `#` links (`pnpm check:joorchin` resolves them).

## Accessibility and states
- Every list/detail/form shows loading, empty and error states (see `docs/SDK_GUIDE.md`).
- Interactive elements are real `button`/`a`; visible focus; labels on every input; 4.5:1 text contrast.
- Respect `prefers-reduced-motion` for any animation.

## Before delivery
`pnpm test` (includes first-frame render of every page), `pnpm build`, `pnpm export:joorchin`, `pnpm export:bundle`.
`node scripts/dev-mock.mjs` to click through lists, details, forms and the dashboard with mock data.
