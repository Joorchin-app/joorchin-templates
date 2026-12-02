# Morrow & Moss — EN / FA native storefront

Based on https://github.com/tahalahij/J-T at commit `5131700c2cbfb9c04ee2d7f4bdb53ab3dde38419`.

This directory is the actual native Joorchin React/Vite scaffold, not the Next.js preview. Protected files, vendored UI, SDKs, platform routing, pnpm lockfile and export validators are preserved. Only site-owned pages, components, styles, models, and asset declarations are authored.

## Behavior

- English/Persian switch, Persian typography, RTL, translated content and Persian/English catalog search.
- Local browser cart; stable product/option identifiers survive language changes. All prices remain USD.
- The catalog is illustrative static site content, not seeded commerce records. Reviews are labeled samples.
- Checkout is a preview: no order creation, payment processing, or collection of shipping information. Ecommerce/payment plugins and merchant credentials are NOT configured or implied. Do not use generic entity models for orders or payments.
- Newsletter uses the delivered visitor createEntity SDK and the canonical newsletter model. Writes are disabled without injected VITE_APP_ID. The page reports success only after the server confirms the write. No fake persistence or test identity is introduced.
- The newsletter model allows public create only. Public read/update/delete are denied; email addresses are not exposed.
- Every product/editorial photograph is a local, declared managed image resolved through image(). No fabricated destination asset IDs. Font assets and licenses come from the unchanged J-T scaffold.

## Validate and deliver

pnpm install --frozen-lockfile --ignore-scripts
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle

Import the generated source or full bundle into a native website app using a matching Joorchin importer. These local checks do not establish server acceptance, plugin setup, or live payment functionality. Required site identity and backend access are configured by Joorchin. Never place credentials in VITE variables.

## Manual acceptance

Check EN and FA on mobile and desktop, reload to confirm preference, search both scripts, filter/sort, select product options and gallery images, add/change/remove cart lines, switch language with items in the cart, verify the disabled checkout, and verify newsletter error/unconfigured/success states against the destination backend.
