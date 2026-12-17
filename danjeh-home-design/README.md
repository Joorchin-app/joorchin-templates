# Danjeh Home / دانژه هوم

Native bilingual FA/EN `danjeh-home-design` template, based on `Boiler-plate`. It is a Persian-first (RTL) site for گروه معماری دانژه هوم, an architecture and interior-design studio in Lahijan, Gilan. It covers an editorial portfolio with project stories, architecture services, a boutique of custom curtains, the studio's about page, contact details, and consultation and measurement requests.

Design direction: quiet luxury in the style of an architecture magazine. The palette is Deep Burgundy `#601D32`, Nude Cream `#E6D5C3`, Warm White `#FAF9F6`, Charcoal `#242424` and Soft Beige `#D0C2B4`. Layouts are asymmetric with sharp corners and lots of whitespace. There are no gradient buttons, heavy shadows or rounded SaaS cards. All styling lives in `src/styles/site.css` (`dj-*` classes). Type is the bundled, self-hosted Vazirmatn. The brief also allowed Peyda or IRANSansX, but neither ships with the template, and font files are protected platform bytes.

## Run and validate

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

In Arena previews, start the dev server with
`__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=.e2b.app` so the proxy host is accepted.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home, in brief order: full-bleed hero, studio intro, asymmetric magazine of featured projects, the seven services, six-step illustrated timeline, curtain section, Instagram gallery, closing consultation CTA |
| `/projects` | Portfolio filters (همه پروژه‌ها / معماری / طراحی داخلی / مسکونی / تجاری / بازسازی / طراحی و اجرا), search, and `?category=` deep links |
| `/project/[id]` | Project story: full-width hero, overview, concept and philosophy, specs, architectural drawings, moodboard and materials, 3D renders, execution progress, interactive before/after slider, final photography (full-screen lightbox), next project |
| `/services` | Seven service chapters, each with scope and its own consultation request, plus the methodology |
| `/curtains` | Curtain boutique: collections (`?collection=`), modern and classic styles, sheer and blackout, fabric and texture library, process, price inquiry, measurement request |
| `/curtain/[id]` | Curtain detail: gallery and lightbox, opacity, colour variants, custom dimensions with a rough fabric estimate, WhatsApp quote, measurement request, related products. No fixed prices |
| `/about` | Introduction, philosophy, expertise, studio photos, methodology, core values, team |
| `/contact` | Full consultation form, Instagram / WhatsApp / phone channels, map with Neshan and Google directions, provisional address |

Site-wide features:

- Sticky header (transparent over the home hero) and a full-screen mobile menu.
- Floating «درخواست مشاوره» button on mobile.
- Page transitions, image reveals on scroll and a light parallax effect, all disabled under `prefers-reduced-motion`.
- Per-page Persian SEO titles and descriptions.

## Content management

Studio administrators manage the content in the Joorchin data panel through the models in `joorchin/models.json`:

| Model | Manages |
| --- | --- |
| `project` | Portfolio projects, including galleries, drawings, moodboard, renders, before/after, execution stages, specs, materials, and `featured` (homepage selection) |
| `project_category` | Portfolio filter categories |
| `curtain` | Curtain products: collection, style, fabric, opacity, colour variations, gallery |
| `curtain_collection` | Curtain collections and filters |
| `fabric` | Fabric and texture library with colours |
| `service` | Services, with summary and scope |
| `team_member` | Team profiles |
| `timeline_step` | Process steps and their illustrations |
| `instagram_post` | Instagram showcase tiles and direct post links |
| `consult_request` | Incoming consultation, measurement and price-inquiry requests |

Contact channels (phone, WhatsApp, email, Instagram, address, postal code,
map pin, opening hours) are not models: they come from the declared
`contact-info` plugin and are entered by the studio in Joorchin
(see `src/site/contact.js` and `JOORCHIN_INTEGRATION.md`).

Pages read content through the hooks in `src/site/content.js`:

- In a hosted site (`VITE_APP_ID` set), each hook lists the published rows (`published: true`) with a valid `sort` parameter (`sort=-updated_at`) and re-orders them client-side by `sortOrder`, which the API does not accept as a sort field.
- While a model has no published rows, or outside Joorchin, the hook returns the built-in sample catalog in `src/site/data.js`, so the site is never empty.
- Bilingual text fields use `{ "en": "…", "fa": "…" }`.
- Image fields take an asset key from `joorchin/assets.json` or a full image URL.
- Detail routes use the row's `slug`.

## Content honesty

The projects, team profiles, fabric notes and Instagram tiles that ship with the template are **sample content**, and the pages label them «نمونه»:

- The imagery is AI-generated and only illustrative.
- The template invents no completed projects, testimonials, awards, credentials or statistics.

Before publishing, the studio should:

- Replace the samples with verified work.
- Set `isSample: false` only on real records.
- Enter the studio's contact channels in Joorchin (`contact-info` plugin): Instagram, WhatsApp, phone, email, address with map pin and postal code, and opening hours. The template hard-codes no contact values, so until these are entered the site simply renders no contact links.

## Integration and data boundaries

- The template uses the contact-info, media and auth plugins (`joorchin/plugins.json`). No separate backend is required. Records are provisioned from `joorchin/models.json`, and no demo records are imported.
- **Visitor requests:**
  - `consult_request` requires sign-in to create a record. Enable customer signup and SMS login. The forms verify the mobile number in place and send the request automatically. Visitors cannot read, update or delete requests.
  - Forms require consent and record the selected language.
  - A form shows success only after the platform returns a persisted row id. Hosted failures show an error and offer WhatsApp instead.
- **Local preview without app identity:** requests are kept only in the browser's `localStorage`. The form says this explicitly and never claims the request reached the studio.
- **Uploads:** image and floor-plan uploads are not stored. The form records only the file names, then offers a WhatsApp link with the tracking code so the visitor can send the files directly.
- **Curtain quotes:** curtain price inquiries go through WhatsApp with the product, colour and size pre-filled. Measurement requests are saved as `consult_request` rows.
- **Editorial models:** these are owner-written. Public reads return only published rows and their declared fields. Contact channels are plugin data (`contact-info`), not visitor data.
- **App IDs:** all are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.
- **Images and languages:**
  - Images are declared in `joorchin/assets.json` and accessed through `image()`, never through raw paths.
  - EN/FA dictionaries are owned by the site (`src/locales/fa.json`, `en.json`).
  - Persian with `dir="rtl"` is the default, and the language choice persists.
  - Visitor-authored records are not machine-translated.

## Acceptance checks

- Toggle فارسی/English in the header, reload, and inspect RTL at mobile widths.
- Open every route, including detail routes directly by URL.
- Check the portfolio and collection filters, the lightbox (keyboard ←/→/Esc), and the before/after slider (drag and keyboard).
- Verify that without app identity, no API writes happen and forms say "saved in preview only". With a configured destination, exercise authorized persistence, denied permissions, expired sessions and network failures.
- Publish an editorial row in the destination and confirm it replaces the matching sample section.
- The original `danjeh-home-design` included an admin panel. It is not a portable visitor surface, and content is managed in the Joorchin data panel instead.

See the canonical `START_HERE.md`, `docs/REPOSITORY_CONTRACT.md` and this directory's `JOORCHIN_INTEGRATION.md`. Protected platform bytes and delivered SDKs are unchanged.
