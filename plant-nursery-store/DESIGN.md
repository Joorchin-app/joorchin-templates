# Design brief — جوانه‌زار (Javanehzar Plant Nursery Store)

A full Persian, RTL (`lang="fa"`, `dir="rtl"`) multi-page storefront for a plant
nursery: houseplants, balcony and garden seedlings, pots and soil, wholesale
enquiries and care education. Every page is Persian-first; display digits use
`Intl.NumberFormat("fa-IR")`, form inputs keep Latin digits, and layout uses
logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `text-start`) so the
RTL mirror is structural, not faked.

## Brand and audience

- **Brand:** جوانه‌زار — “sprout-land”. Voice: a knowledgeable nursery keeper
  talking to a first-time plant owner. Warm, concrete, unhurried; instructions
  name the exact action (“خاک را لمس کنید”) instead of vague care promises.
- **Audience:** home plant owners, balcony gardeners, and small businesses
  (cafés, shops, offices) buying plants in quantity.
- **One promise on the first screen:** a plant that stays happy where you put
  it — matched to the real light of the room, with simple watering rules.
- **Honesty as a design material:** prices, stock, delivery methods and contact
  channels are always read live from Joorchin plugins. Empty and error states
  say so in Persian and offer the next honest step. No invented testimonials,
  customer counts, founding years or delivery-time promises anywhere.

## Direction

Editorial greenhouse: warm cream paper, deep nursery green, one clay accent,
arch-topped imagery (a greenhouse doorway motif), dotted “leaf wash” texture
on quiet sections only, and varied section rhythms — split hero, service
marquee strip, asymmetric pathway tiles, live product grid, dark finder band,
care checklist split, numbered workshop steps, a 2×2 pots-and-soil grid, a
seasonal table, a full-bleed wholesale band. No section repeats the previous
section’s layout; headings carry their own weight without kickers/eyebrow
labels above them.

Design read applied from the bundled skills: a calm, premium-consumer
editorial language (low motion, airy density), one authored entrance motion,
transform/opacity only, visible focus rings, and hover gating for fine
pointers. `prefers-reduced-motion` collapses all animation via the platform
base layer.

## Color

Live theme values in `src/styles/tokens.css` (`@theme`), mapped by
`src/styles/components.css`; page code uses token utilities
(`bg-background`, `bg-primary`, `bg-brand-900`, `text-muted-foreground`, …).

- background / surface: `#f6f1e7` (`--color-surface`)
- card: `#f6f1e7` family via `--card` (same warm paper)
- ink / foreground: `#21301f` (`--color-ink`)
- primary (brand-600): `#38602a` — buttons and links, white text passes AA
- brand ramp: 50 `#eef3e6`, 100 `#dce8cf`, 200 `#bcd0a4`, 300 `#94b47a`,
  400 `#6d9954`, 500 `#4d7a36`, 600 `#38602a`, 700 `#2c4d22`, 800 `#223d1c`,
  900 `#1a2e16`, 950 `#12200f`
- accent (clay, sparingly): `#b85c38` (`--color-accent`)
- secondary (olive): `#7a8b5a` (`--color-secondary`)
- muted text: `#5f6b58` (`--color-muted`)
- state text inks (AA-safe): error `#bb171c`, warning `#785900`,
  success `#006e1c` — used for form errors, stock badges and cart feedback

Dark sections use brand-900/950 with brand-50/100 text — never pure black,
never gray secondary text on colour.

## Type

- heading: **Estedad** (`--font-heading: var(--font-estedad)`) — geometric,
  friendly, strong at large sizes
- body: **Vazirmatn** (`--font-body: var(--font-vazirmatn)`)
- Self-hosted from `public/fonts` (platform font-face declarations); no
  external font CDN and no new root-relative font paths in authored code.
- Scale: body `1rem/1.65–2` (long-form Persian prose `line-height: 2` via
  `.nur-prose`), h1 `clamp(2.25rem, 5vw, 3.5rem)` bold, h2
  `clamp(1.75rem, 3.5vw, 2.5rem)` bold, small `0.875rem`. Headings use
  `text-wrap: balance`. Display digits are Persian via `fa-IR`; measurements
  the visitor types stay Latin.

## Layout and motion

- Shared chrome in `src/components/Layout.jsx`: top strip (contact-info
  `header` placement only), sticky header with desktop nav from `xl` (1280px; a menu button below that, and
  the shop button gives way to the «فروشگاه» nav link), platform shop /
  account actions, closing mobile menu, and a dark footer (contact-info
  `footer` placement, own-page links, plugin account/shop/admin links).
- Content capped near `1280px` (`container-max`), sections padded
  `py-14–24`, grids collapse to one column under `640px`.
- Corner policy: pill buttons (`--radius-button: 999px`), surfaces
  `20–28px`, organic arch images (`999px 999px 28px 28px`).
- Motion (restrained, after the animate/apple-design skills): one hero
  entrance (`nur-rise`, 620ms strong ease-out from a visible default),
  hover lift `translateY(-4px)`/200ms on cards (fine pointers only), image
  `scale(1.03)` on card hover, a slow service marquee, accordion height via
  the platform CSS. No animation library; nothing animates keyboard-driven
  navigation. All of it is disabled under `prefers-reduced-motion`.

## Pages and routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Rich landing: hero, trust strip, pathways, live products, live categories, finder band, care spotlight, repotting workshop, pots & soil, seasonal calendar, wholesale band |
| `/collections` | `src/pages/Collections.jsx` | Live ecommerce categories + collections, in-page Persian search, editorial starting points |
| `/plant-finder` | `src/pages/PlantFinder.jsx` | Four-step Persian quiz (light / space / care time / household) with a reasoned plant-family recommendation; any "children/pets: yes" answer gets safety guidance only, never a named plant |
| `/guides` | `src/pages/Guides.jsx` | Care-guide index with category filter and featured guide |
| `/guides/:slug` | `src/pages/Guides/[slug].jsx` | Guide detail with Article + Breadcrumb JSON-LD and related guides |
| `/about` | `src/pages/About.jsx` | Nursery story, principles, 4-step process, contact channels (`about` placement) |
| `/wholesale` | `src/pages/Wholesale.jsx` | B2B/consultation enquiry (SMS via contact-info) and payer-entered consultation-deposit payment |
| `/delivery` | `src/pages/Delivery.jsx` | Live delivery methods + pickup points from the delivery plugin, packing guidance |
| `/faq` | `src/pages/Faq.jsx` | Accessible accordion FAQ with FAQ JSON-LD |
| `/contact` | `src/pages/Contact.jsx` | Contact channels (`contact` placement), SMS enquiry form, visit guidance |
| `/shop` | `src/pages/Shop.jsx` | Live catalogue (shared `ShopCatalogue` component) with URL-driven search, category chips, in-stock switch, sort pills (newest / cheapest / priciest) and pagination |
| `/shop/products` | `src/pages/Shop/Products.jsx` | Same catalogue as `/shop` with its own SEO title/breadcrumb |
| `/shop/product-detail/:id` | `src/pages/Shop/ProductDetail/[id].jsx` | Product detail: gallery, variant + quantity pickers, server price/stock, Product + Breadcrumb JSON-LD, related products |
| `/shop/cart` | `src/pages/Shop/Cart.jsx` | Server cart: quantity steppers, line removal, coupon apply/remove, server-computed totals |
| `/shop/checkout` | `src/pages/Shop/Checkout.jsx` | Saved or new address (province/city from the shipping catalog), delivery-method / pickup choice, server payment-method flags, `checkout()` with gateway hand-off via `redirectToPayment()` |
| `/shop/order-success` | `src/pages/Shop/OrderSuccess.jsx` | Gateway-return verification (`useOrderPaymentResult`), paid / pending / cancelled / failed states, retry payment, card-to-card hand-off when the order carries an authority |
| `/auth/login` | `src/pages/Auth/Login.jsx` | Customer sign-in: SMS one-time code with resend countdown, or password login + uniform forgot-password with an in-page reset stage; honours a safe `?next=` return path |

When no app id is configured (local image preview) or the owner has not
registered any product yet, the catalogue shows clearly badged sample rows
(`DEMO_PRODUCTS` in `src/lib/nursery-content.js`) that are never purchasable;
real server products replace them automatically as soon as any exist.
Remaining plugin-provided routes are linked, never rebuilt: customer account
(`/shop/account`), card-to-card receipt flow (`/shop/card-to-card/:authority`) and
staff sign-in (`SITE_ADMIN_LOGIN_PATH = /admin/login`).

## Imagery

Declared keys in `joorchin/assets.json` (14 keys, 10 unique files, all in
`public/images/`), every render through `image(key)` from
`@/lib/images` with real Persian `alt` text, explicit width/height and lazy
loading below the fold:

- `greenhouse-hero` (+ legacy alias `hero`) — greenhouse interior, hero/OG
- `monstera-corner` (+ alias `card0`) — monstera by a window
- `repotting-hands` — hands repotting into a ceramic pot
- `pots-shelf` (+ alias `card1`) — glazed pots and planters shelf
- `sapling-rows` (+ alias `card2`) — young orchard rows outdoors
- `balcony-garden` — balcony herbs and flowers
- `wholesale-trays` — bulk seedling trays ready for delivery
- `watering-light` — watering houseplants in window light
- `consultation-corner` — nursery consultation table with soil samples
- `sample` — starter sample kept for the scaffold contracts

Legacy aliases (`hero`, `card0–2`) keep the starter’s own `src/site` helpers
working; the nursery pages use the descriptive keys. No hotlinked URLs and
no direct image paths in authored code.

## RTL, accessibility and states

- `lang="fa" dir="rtl"` on the document and on the Layout root; arrows that
  imply direction are mirrored (forward = `ArrowLeft` in RTL).
- One `<h1>` per page, headings in order, unique Persian `SeoHead` title and
  description per page, plus JSON-LD: Organization (home), Breadcrumb
  (interior pages), Article (guides), FAQ (faq). OG images use declared
  `image()` keys.
- Every live section renders loading, error (`error.message` + retry) and
  empty states in Persian — products, categories, collections, delivery
  methods, pickup points, contact channels and gateways.
- Real buttons/anchors, labelled inputs with `aria-describedby` errors,
  visible focus rings, skip link, `aria-expanded`/`aria-controls` on the
  mobile menu and FAQ accordion, `progressbar` semantics in the finder.
- Writes are honest: add-to-cart and the deposit payment only report success
  after the SDK resolves; the enquiry forms hand off to the visitor’s SMS
  app addressed to the configured contact channel and never claim delivery.
