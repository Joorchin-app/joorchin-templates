# Joorchin integration — Margin Books

## Installed capabilities and native storefront

`joorchin/plugins.json` declares `auth`, `ecommerce`, `cms`, `forms`, `reviews`, `newsletter`, and `faq-kb`. The implementation uses only the delivered Joorchin SDK clients; there is no alternate backend or static product fallback.

- Home/catalog and book details query live commerce products; search, category, sort and availability come from Joorchin. Categories and author discovery are derived from currently published catalog fields.
- Add-to-bag uses the plugin-owned server cart provider. The Joorchin ecommerce plugin supplies the canonical cart, checkout/payment handoff, account, address, order, and order status routes (`/shop/cart`, `/shop/checkout`, `/shop/account`, `/shop/account/orders`). Server-side pricing and checkout validation remain authoritative.
- Reviews show approved records and server rating aggregates only. Submissions go through the reviews plugin and require the authenticated shopper; moderation is managed by Joorchin.
- Journal listing and detail pages use the CMS published feed and page clients. Related content is dynamic.
- Contact form uses the public forms submission action. Newsletter uses the newsletter subscription client with confirmation flow. FAQ renders published FAQ plugin records. Policy details are loaded as CMS pages, not invented as business promises.

No custom catalog, order, customer, or editorial models are declared; plugin-managed records are the source of truth. Authors are aggregated from live product author fields because no separate author entity is defined by this project.

## Configure and verify after import

1. Import into the target Joorchin app; configure auth, product catalog, product imagery, categories, prices, variants, inventory, shipping and payment providers.
2. Publish CMS posts/pages, FAQs, and approved store policy pages; configure the forms inbox and newsletter consent/delivery settings.
3. Confirm customer and public read permissions. Test product detail reload, search/filter, server cart add/update/remove, checkout validation, a real payment-provider handoff, order confirmation/history, authenticated review submission/moderation, contact submission, and newsletter confirmation on the hosted preview.
4. The standalone local preview has no Joorchin app ID and cannot demonstrate persistence, permissions, plugin provisioning, delivery, or payment acceptance. Missing/failed live data shows explicit empty/error/setup states.

Wishlist persistence and detailed customer-profile customization were not added because no wishlist SDK capability is declared in the inspected ecommerce client. Payment behavior depends on destination gateway configuration; this app does not fabricate a successful payment.
