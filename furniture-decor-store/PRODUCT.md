# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are Persian-speaking shoppers looking for contemporary furniture and home objects. The brief identifies a premium, design-conscious audience; the more specific shopping situations and customer segments are not supplied and should not be invented.

## Product Purpose

FORM & HOME (فرم و خانه) is a Persian-first storefront for discovering furniture and home decor, learning about materials and styling, and browsing the live Joorchin catalog. Visitors can move from editorial inspiration to real catalog products and the Joorchin-owned cart and account journeys. Checkout and payment are not exposed by this template until destination capability is confirmed.

## Positioning

The requested position is contemporary luxury, warm minimalism and editorial architecture: product discovery is paired with useful Persian-language home and material guidance. Product and policy truth remains owned by the Joorchin commerce and contact plugins, not by local fixtures.

## Operating Context

The site is a responsive React/Vite native Joorchin website. Visitors use it in Persian with a right-to-left reading and navigation model on desktop and mobile. The application links to the e-commerce/Auth plugins' generated shop, product, cart and account routes. This source does not add checkout/payment calls or a competing checkout page.

## Capabilities and Constraints

- Products, categories, collections, prices, variants, server cart totals and configured shipping methods are read from documented Joorchin capabilities. Checkout/payment responses are not exercised by this template.
- Product discovery uses the e-commerce SDK's product search. Search input may normalize Persian/Arabic letter variants before submitting; it never substitutes a local catalog.
- Customer sign-in and account journeys use the generated Auth and e-commerce routes.
- Contact submissions use the Forms plugin. Contact channels are shown only when configured in Contact Info. Newsletter submissions use the Newsletter plugin.
- The website must not fabricate business policies, delivery promises, reviews, stock, product descriptions, contact details, payment success or server persistence.
- The source checkout contains no verified live catalog, owner contact channels, shipping policy or return policy. Those remain destination-side setup and hosted verification items.
- Wishlist persistence is not exposed by the inspected e-commerce storefront contract; do not present browser-only state as a synchronized wishlist.
- No separate backend or database is part of this application.

## Brand Commitments

The exact requested brand is FORM & HOME / فرم و خانه. Customer-facing content is Persian only; the storefront has no English mode or language switcher. The warm palette is Warm Ivory `#F5F1E9`, Soft Porcelain `#FBF9F5`, Deep Espresso `#302820`, Walnut Brown `#72533D`, Terracotta `#B87961`, Sage `#89917B`, Warm Stone `#D8D0C3`, Taupe `#918579` and White `#FFFFFF`. Contrast-safe secondary copy uses derived muted ink `#74685B`, and walnut-colored inline links use `#604733`; neither Taupe nor the lighter Walnut swatch is used for small text on light surfaces. Estedad is the primary Persian typeface. The brand should feel contemporary, architectural, natural, comfortable, refined and timeless.

## Evidence on Hand

The brief supplies the brand, palette, design direction, Persian/RTL requirement, page scope and intended Joorchin application destination. The repository supplies the native SDK contracts and local Estedad files. Five new, original editorial interior/material images are included under `public/images/` and declared as managed assets. They are illustrative brand photography, not representations of actual store products.

No live product records, verified customer reviews, business contact details, published legal text, delivery guarantee or hosted-app behavior are available in this checkout. Do not invent any of them.

## Product Principles

1. Persian and RTL are the default architecture, not an alternate presentation.
2. Joorchin is the source of truth for commerce, customer data and submitted forms.
3. Editorial guidance is useful and restrained; commercial claims require verified data.
4. Every interactive control has a real action and honest loading, empty, success or error feedback.
5. Contact, payment, delivery and legal details are shown only when configured or confirmed.

## Accessibility & Inclusion

Use semantic HTML, keyboard-operable controls, visible focus, accessible labels, Persian validation and error copy, meaningful Persian alternative text, adequate contrast, usable touch targets and reduced-motion behavior. Keep the RTL reading order aligned with the DOM and focus order. Allow browser zoom and text expansion.
