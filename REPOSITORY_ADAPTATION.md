# J-T storefront adaptation

Reference: https://github.com/tahalahij/J-T
Reviewed source revision: 5131700c2cbfb9c04ee2d7f4bdb53ab3dde38419

This storefront adapts the linked Joorchin starter to the provided Next.js App Router + PostgreSQL/Drizzle runtime. It is not a native Joorchin export and does not claim compatibility with Joorchin's scaffold validator.

Elements reused from J-T:
- Self-hosted DM Sans, Fraunces, and Vazirmatn font files from public/fonts.
- The named-image registry convention in joorchin/assets.json and image(key), adapted in src/lib/images.ts to the local Next.js public asset runtime.
- The separated page/content/theme architecture and Persian language/RTL font conventions.
- The inquiry model's name/message flow, extended with a private email field and server-side validation.

Platform SDK and Vite entry points are intentionally not copied because the environment requires Next.js route handlers, PostgreSQL persistence, and a production /api/health endpoint. No Joorchin application identity, plugin connection, import/export compatibility, payment provider, or merchant certification is claimed.

Orders use pay on delivery. The checkout and order tracking routes persist and query actual local PostgreSQL records with Drizzle. Product records are initialized from the bilingual catalog on first access. Images are generated editorial product imagery; source information and marketing copy are sample catalog content that should be verified by the merchant before public launch.
