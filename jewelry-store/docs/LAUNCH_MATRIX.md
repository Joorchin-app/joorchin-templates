# Original brief: completion and verification matrix

| Phase | Repository work | Required on the target Joorchin app |
| --- | --- | --- |
| 1. Audit | Native app architecture and SDK documented in integration guide; the original demo bag and catalog were removed from runtime. | Confirm app identifier and website app type. |
| 2. Architecture | Route map, plugin boundaries and launch sequence documented; no parallel backend. | Confirm native scaffolds are provisioned and review public/owner permissions. |
| 3. Design | RTL typography, responsive layouts, image art direction, tokens and accessibility patterns in DESIGN.md. | Inspect native checkout/account styling alongside authored pages. |
| 4. Frontend | Home, shop, detail, collections, categories, search, wishlist, bag, about, contact, policies/FAQ; native fallback 404. Product detail links use SDK identifiers. | Publish actual inventory and verify all detail and collection links. |
| 5. Integration | SDK catalog, forms, newsletter, CMS and FAQ. Product facets, stock, search indexing and membership come from the platform. | Publish catalog, CMS policies and FAQs, configure contact/newsletter, and check persisted reads/submissions. |
| 6. Commerce | Server-owned bag, coupons, variant SKU selection, wishlist quick add, native checkout, auth and account handoff. | Test sold-out and under-stock limits, duplicate clicks, coupons, taxes, shipping, cancellation and payment verification; verify order and address isolation across two users. |
| 7. QA | Compatibility, type checking, production build, tests, render probes and export verification. | Run the same core journeys with live data and test OTP/password recovery, order access and mobile plugin pages. |
| 8. Polish | Local fonts, loading/error/empty states, keyboard controls, responsive design, and product metadata. | Review production origin/sitemap, campaign and product image performance, merchant terms and transactional accessibility. |

Out of scope without a documented platform capability or confirmed merchant requirement: live gold prices, custom payment gateway, synchronized wishlist, fabricated certifications, and alternate auth. The local wishlist saves browser preferences only. Server checkout and account are required parts of the imported app, not features verified by the standalone Vite preview.
