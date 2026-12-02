# Joorchin (J-T) deliverable in this project

This builder's project root is its own Vite starter: a single-file build, an npm lockfile and its own
`vite.config.ts`. The Joorchin starter [tahalahij/J-T](https://github.com/tahalahij/J-T) requires the
opposite (pnpm lockfile, its platform Vite config, no `vite-plugin-singlefile`) and its validator rejects
this root as-is. The repository also could not be connected as the builder's checkout before generation
(the builder fixes the project root). So the real project lives in a subdirectory and the builder's own
output is only a preview of it.

```
joorchin-site/            tahalahij/J-T @ 5131700, platform files untouched (verified by its checker)
  src/pages/Home.jsx            ->  /
  src/pages/Work/[slug].jsx     ->  /work/:slug        (six case studies)
  src/components/Layout.jsx     ->  wraps every route: header, footer, locale provider
  src/components/site/          ->  page sections, contact form, header, footer, nav helpers
  src/content/en.json, fa.json  ->  every string on the site, both languages
  src/lib/resume.js             ->  résumé PDF generated in the browser
  src/styles/site.css           ->  theme: palette, locale-aware fonts, component classes
  joorchin/models.json          ->  `inquiry` model (public create, no public read, Persian labels)
  joorchin/assets.json          ->  declared images, bytes in public/images/
joorchin-exports/
  joorchin-source.tar.gz        ->  `pnpm export:joorchin` (source archive, 362 entries)
  joorchin-app.tar.gz           ->  `pnpm export:bundle` (manifest.json, app.json, entities.json, source.tar.gz)
joorchin-preview.mjs      mirrors joorchin-site/src into ./src for this builder's single-file preview
src/                      generated mirror + App.tsx (preview router shell). Do not edit by hand.
```

## Importing into Joorchin

Upload `joorchin-exports/joorchin-app.tar.gz` (or `joorchin-source.tar.gz`) to a **website** app in
Joorchin Studio, or push the *contents of `joorchin-site/`* as a repository root and connect Git.
Do not push this project root as the repository root: it fails the contract (npm lockfile, single-file plugin).

## Working on the site

```
cd joorchin-site
pnpm install --frozen-lockfile --ignore-scripts   # node_modules was removed to keep this project small
pnpm dev        # standalone dev server, no backend needed
pnpm test && pnpm build && pnpm export:joorchin && pnpm export:bundle
```

Edit pages, components, content and `src/styles/site.css` only. Keep `src/api/*`, `src/App.jsx`,
`src/main.jsx`, the Vite configs, fonts and contracts untouched; call `image(key)` from `@/lib/images`
for every declared image. Re-run both exporters after changes so the archives match the source.

## Behaviour to know about

- **Languages.** EN | فا switch in the header; the choice is stored, and Persian browsers start in Persian.
  The site sets `html lang`/`dir` itself, uses Fraunces + DM Sans for English and the scaffold's vendored
  Markazi Text + Vazirmatn for Persian, and lays out with logical properties so the whole grid mirrors.
  The platform's own i18n plugin is disabled in `src/config/plugins.js` (platform-owned), so the site carries
  a small locale provider of its own that also works standalone.
- **Contact form.** Writes through `createEntity("inquiry", …)` only when an app identity (`VITE_APP_ID`)
  exists. Standalone it never pretends to send: it validates, explains the state and composes the same
  enquiry as an email instead.
- **Résumé.** Generated in the browser as a real PDF; English only, because standard PDF fonts cannot
  shape Persian text.
- **Standalone preview.** The platform chrome calls `/api/v1/.../site-settings`, trust-seal setup and
  telemetry; those 404 without a backend and are unrelated to the pages.

## Verified on 2026-11-30

`pnpm test` 12/12 · `pnpm check:joorchin` PASS · `pnpm typecheck` clean · `pnpm build` OK · both exporters OK
(each validates and builds at `/` and `/app/joorchin-compat/`) · the standalone build served at `/` and under
`/app/joorchin-compat/`: both languages, fonts, routes, deep links, navigation, images, not-found route ·
this builder's single-file preview: the same, desktop and mobile.
