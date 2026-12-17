# Destination setup

The template uses the contact-info, media and auth plugins. No separate backend is needed. Records are provisioned from `joorchin/models.json`, and no demo records are imported.

## Contact & social channels (`contact-info` plugin)

The site declares the `contact-info` plugin in `joorchin/plugins.json`. All
phone, WhatsApp, email, Instagram, address, postal code, map-pin and
opening-hours data is read from that plugin through `src/site/contact.js` —
nothing is hard-coded and no contact model exists in `joorchin/models.json`.

**After import, the studio enters its channels in Joorchin** (the plugin
starts empty):

- Instagram profile, WhatsApp number, phone, email.
- Address with map pin and postal code; opening hours.

While a kind has no channel yet, the site renders nothing for it (no dead
links, no placeholder numbers). The `contact-info` client is written by the
platform on install and is not part of this scaffold; local previews simply
start with no channels (see `docs/PLATFORM_CHANGES.md`).

## Visitor requests: `consult_request`

Only authenticated users can create requests. Visitors have no read, update or delete access.

Enable customer signup and SMS sign-in in the destination app. For an existing installation, also apply the updated consult_request permissions from joorchin/models.json. Test with a new mobile number and again with the same signed-in number.

The form verifies the entered mobile by SMS unless it matches the signed-in customer. Verification signs the visitor in, creating a site user on first use, then submits the pending form in place. Editing the request preserves the fields. No account page or login redirect is needed.

**Where requests come from:**

- The contact page.
- The consultation modal (header and floating buttons, plus each service).
- The curtain measurement modal.

**Fields:**

- `name`, `phone`: required.
- `kind`: required. One of «مشاوره معماری», «درخواست اندازه‌گیری پرده» or «استعلام قیمت پرده».
- `subject`, `location`, `area`, `budget`: optional project context.
- `services[]`: the requested services.
- `message`: required. Short forms send a generated summary.
- `attachments[]`: **file names only**. The files themselves are sent over WhatsApp with the tracking code.
- `language` (`fa` | `en`) and `consent`: both required.

**Success and failure:**

- The form shows success only after the platform returns a persisted row id. Failures show an error and a WhatsApp fallback.
- Without `VITE_APP_ID` (local preview), requests stay in `localStorage` and the UI says so.
- These are requests, not confirmed bookings.

## Editorial content

**Shared settings:**

- Writes are owner-only, and public reads return only rows where `published: true`.
- Text fields are bilingual `{en, fa}`.
- Image fields hold a key from `joorchin/assets.json` or a full URL.
- Ordering uses `sortOrder`. The API's `sort` parameter only accepts `_id`, `created_at` and `updated_at` in `field` / `-field` syntax, so `src/site/content.js` fetches rows with `sort=-updated_at` and re-orders them client-side by `sortOrder`.

**Models:**

- `project`
  - Core fields: slug, title, category, tags, location, status, year, area.
  - Story and specs: overview, concept, specs, materials, progress (`{label, pct}`).
  - Images: image, heroImage, gallery, drawings, moodboard, renders, beforeImage/afterImage plus their `before`/`after` labels.
  - `featured` puts the project on the homepage. `isSample` marks sample content.
- `project_category`: portfolio filters (slug, label).
- `curtain`: slug, name, collection, style, fabric, opacity / opacityPct, colors (`{en, fa, hex}`), features, tags, gallery, description, `isSample`.
- `curtain_collection`: boutique filters (slug, label, description, image).
- `fabric`: fabric and texture library (slug, name, texture, image, colors).
- `service`: slug, title, summary, scope, image, icon.
- `team_member`: name, role, bio, image, `isSample`.
- `timeline_step`: title, desc, image.
- `instagram_post`: image, caption, url (a direct post link).

**How pages use the content (`src/site/content.js`):**

- In a hosted site, published rows replace the sample catalog in `src/site/data.js`, one model at a time.
- A model with no published rows keeps showing its labelled samples.

## Replacing images from the dashboard

Every image on the site can be changed without code:

- **Per record:** the image fields of `project`, `curtain`, `service`, `team_member`, `timeline_step`, `instagram_post`, `curtain_collection` and `fabric` (and the gallery / drawings / moodboard / renders / before / after lists) use the dashboard image uploader (`format: "image"`). An uploaded file's URL is used as-is.
- **Fixed page images** (home hero, studio photo, curtain hero, fabric textures, built-in sample projects and so on): add a row to **`site_image`** («تصاویر سایت»), choose the placement in `key`, and upload the new photo in `image`. It replaces that image everywhere on the site. Turning `published` off restores the original.
- **Listing every image in the dashboard:** the first time the signed-in owner opens the site, one `site_image` row is created for each bundled image that has none yet (holding the current photo), so all 31 images appear in «تصاویر سایت» and can be replaced by uploading a new file. Visitors never trigger this.

## Before going live

- Replace the sample records.
- Enter the studio's contact channels in Joorchin (`contact-info` plugin):
  Instagram, WhatsApp, phone, email, address with map pin and postal code,
  and opening hours. The template ships no contact values.

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.
