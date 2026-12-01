# SkillForge Academy and the J-T starter

This project is a bilingual (English / Persian) React + Vite + Tailwind site. It follows the
conventions of the J-T native Joorchin starter (<https://github.com/tahalahij/J-T>, commit
`5131700`), but **it is not a J-T import artifact**. Read this before importing.

## Not done here, and why

- The project was built in a fixed TypeScript sandbox. Its `package.json`, Vite config and
  entry file were not replaced, so the J-T scaffold is not present: no `src/App.jsx`,
  `src/main.jsx`, vendored site-ui, pnpm lockfile or runtime scripts.
- `pnpm test`, `pnpm build`, `pnpm export:joorchin` and `pnpm export:bundle` were not run as
  the delivery path, and no tarballs were produced. The starter's own contract says not to
  claim completion in that case, so no such claim is made.
- `joorchin/project.json` is deliberately absent. It would declare `runtime: "native"` and a
  scaffold revision for a project that is not that scaffold.
- No Joorchin-authored source was copied. The Joorchin SDK License 1.0 limits that material to
  Joorchin-connected applications. Only the OFL-licensed Vazirmatn font files were taken from
  the starter's font catalog (license in `src/fonts/OFL-Vazirmatn.txt`).

## What follows the starter's contract

| Concern            | In this project                                                                 | On the starter                                                             |
| ------------------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `useI18n()`        | `src/lib/i18n.tsx`: `{ locale, setLocale, unavailable, t }`                      | platform-owned `@/lib/i18n-context` and `I18nProvider`; delete `src/lib/i18n.tsx` and keep its app helpers (`useT`, `L`, `bi`, `fmt`) elsewhere |
| Catalogues         | `src/locales/en.json`, `src/locales/fa.json`: nested, dot-path keys, same key set | same path, loaded by the platform provider                                  |
| `lang` / `dir`     | set on `<html>` for the active locale (`fa` -> `rtl`)                            | same, done by the platform provider                                         |
| Pages              | `src/pages/Home.tsx`, `courses/index.tsx`, `course/[slug].tsx`, `paths/[slug].tsx`, `Dashboard.tsx` | same file names as `.jsx`, discovered by the platform router      |
| Images             | bytes in `public/images/`, keys in `joorchin/assets.json`, every image through `image("key")` | `@/lib/images` is platform-owned; `src/lib/images.ts` here is a single-file preview adapter and must not be copied |
| Models             | `joorchin/models.json`: Persian labels, public create, everything else denied    | imported by Joorchin; not wired to any API in this project                  |
| Persian font       | Vazirmatn (variable) in `src/fonts`                                              | `public/fonts/`                                                             |

Differences that stay when moving over: pages read URL params with `useParams()` and navigate
with `Link` / `navigate` from `src/lib/router` (hash routing). On the starter these come from
`react-router-dom` instead, so `src/lib/router.tsx` and `src/lib/page-routes.ts` are not needed.

## Checked with the starter's own tooling

Run against a clean clone of J-T at the commit above, with this project's
`joorchin/models.json`, `joorchin/assets.json`, `public/images/*` and `src/locales/*` copied in:

- Both files validate against `joorchin/contracts/models.schema.json` and `assets.schema.json`.
- `node scripts/check-compat.mjs` exits 0 ("runtime, source assets and protected scaffold
  compatibility").
- Three of the seven seed tests in `scripts/project-contract.test.mjs` fail, because they assert
  the starter's sample `inquiry` model and `sample.png`, which the contract tells you to replace.

These checks cover the declarations above only. They say nothing about pages, routing or the
running app on the starter.

## To finish the import

1. Work in a connected J-T checkout. Copy `src/pages`, `src/components`, `src/data`,
   `src/locales`, `joorchin/*.json` and `public/images`, and rename the pages to `.jsx`.
2. Drop `src/lib/i18n.tsx`, `src/lib/router.tsx`, `src/lib/page-routes.ts` and
   `src/lib/images.ts`; use the platform's `i18n` context, router and `image()`.
3. Send writes (`enrollment`, `course_review`, `newsletter_subscriber`) through
   `getClient().entities.<model>.create(...)`. Enrollments are only kept in `localStorage` here.
4. Run `pnpm test`, `pnpm build`, `pnpm export:joorchin` and `pnpm export:bundle`, and go by
   their actual output.
