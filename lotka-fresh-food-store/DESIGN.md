# Lotka — native online shop

## Brief type
Online shop with bilingual (Persian/English) editorial storefront, live product discovery, server-owned cart and plugin checkout. Joorchin Ecommerce owns product records, variants, prices, availability, orders and payment; custom models are reserved for public page copy and product translations.

## Design direction
Keep Lotka’s distinctive Caspian market character: warm kraft-paper surfaces, deep pine-green structure, restrained persimmon accents, documentary fish-market photography, stamped labels, strong Persian display lettering and spacious editorial pacing. Translate the same identity—not just the text—into English with Vazirmatn and logical layout rules that work in both RTL and LTR.

## Palette and type
- Kraft paper `#f4eee2`, pale kraft `#ece4d3`, Caspian pine `#0f3b33`, sea `#1e5f7a`, sage `#8c9a8e`, persimmon `#d9622b`.
- Vazirmatn Variable for interface and body copy; Lalezar for Persian display headings, with a readable system fallback for Latin headings.
- Preserve accessible contrast, visible focus, reduced-motion behavior, semantic headings and explicit alt text.

## Storefront behavior
- English and Persian copy live in locale JSON; language choice is a UI preference, not business data. Persian is the default and sets document `lang=fa`, `dir=rtl`; English switches to `lang=en`, `dir=ltr`.
- The catalog, category list, stock, SKU variants, cart totals, delivery choices, checkout payment modes and order state always come from the delivered Joorchin SDK. No demo merchandise, browser-side price math, simulated order, hard-coded shipping charge or localStorage cart.
- Lotka-owned page sections, FAQs, gallery entries and product translations use published public-read models and a staff-only native dashboard. Staff product/order administration remains Joorchin Ecommerce; the site does not invent an asset-upload route.
- Contact data comes only from Contact Info; messages and newsletter subscriptions go through their installed plugins.
- If a destination app has not been provisioned, show explicit empty/error/setup states and keep purchase actions disabled rather than implying a transaction succeeded.
