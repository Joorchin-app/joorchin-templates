# Milemark — independent auto service garage

A native Joorchin React/Vite template based on `Boiler-plate`. Fictional brand,
AI-generated workshop image, example services, USD starting prices, and demo
location/hours are explicitly labeled. Not an auto-parts storefront.

## Run and deliver

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev --host 0.0.0.0
pnpm test
pnpm build
pnpm export:joorchin
pnpm export:bundle
```

The exports are `joorchin-source.tar.gz` and `joorchin-app.tar.gz` (ignored
build artifacts). Source/Git import targets a **website** app. Keep the protected
scaffold and its hash manifest unchanged. See `AGENTS.md`, `START_HERE.md`,
`docs/REPOSITORY_CONTRACT.md` and `JOORCHIN_INTEGRATION.md`.

## Features

- Responsive services and sample starting prices, all clearly marked as demo.
- Site-owned English/Persian copy; persistent header/footer language controls,
  document language/direction, `is-fa`, RTL styles and localized USD/numbers.
- Service-specific request buttons select the service in the appointment form.
- Requested arrival windows are preferences, **not live availability**.
- SDK-backed `servicerequest` creation with validation, pending/error/saved states,
  double-submit guard and no local success fallback. Form values survive errors.
- Four-step repair journey and FAQs are explanations, **not repair tracking**.
- No payments, booking inventory, emergency dispatch or fabricated reviews.

## Before publishing

1. Import into the confirmed destination Joorchin website app. The registry's
   `joorchinAppId: null` intentionally leaves standalone writes disabled.
2. Verify provisioning of `servicerequest` and the managed `workshop` image.
3. Confirm public create permission and private read/update/delete audiences.
   Assign appropriate owner/staff access through the platform, not visitor code.
4. Replace fictional branding, prices, location, hours and image as desired.
   State the actual pricing currency and privacy/retention policy for your business.
5. Test a real request and verify it in the owner's platform UI. A successful
   import/build is not proof of persistence. No production write was tested here.
6. Staff must confirm times and quotes manually. No automated email/SMS is included.
7. Configure the public site URL in platform settings for sitemap generation.

Only language preference is stored locally, never visitor contact details.
No plugins or separate backend are required.
