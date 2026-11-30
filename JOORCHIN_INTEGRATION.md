# Joorchin integration notes — لوتکا

الگوی مرجع: [tahalahij/J-T](https://github.com/tahalahij/J-T) (Joorchin BYF starter).
این فایل همان `JOORCHIN_INTEGRATION.md` الگو است که برای این اپ پر شده.

| Item | Value |
|---|---|
| Joorchin app ID | injected as `VITE_APP_ID` at build; **never hardcoded**. Aliases read for compatibility: `VITE_JOORCHIN_APP_ID`, `JOORCHIN_APP_ID`, `NEXT_PUBLIC_APP_ID` — all resolved in `src/lib/joorchin.ts`. |
| API origin | default from `@joorchin/client-sdk`; override only with `VITE_JOORCHIN_SERVER_URL` (dev `joorchin.site` / prod `joorchin.ai`) or server-side `JOORCHIN_SERVER_URL`. |
| Base path | `VITE_BASE` (Next equivalent `NEXT_PUBLIC_BASE_PATH`) → `basePath` in `next.config.ts` and `asset()` for every asset. Local `/`, preview `/app/<appId>/`. |
| Plugins required | `ecommerce` (products, orders, payment service actions `createPayment` / `verifyPayment`), push plugin optional for PWA web-push. |
| Models / entities used | `product` (read), `order` (write via service actions, never generic record updates), customer session (`auth.requestOtp`, `auth.loginViaPhoneOtp`, `auth.me`). Locally mirrored in PostgreSQL: `categories`, `products`, `orders`, `order_items`, `users`, `otp_codes`, `testimonials`, `messages`. |
| Customer vs staff auth | customer surface only: `/auth` (OTP), `/api/auth/*`. No staff/backoffice calls — staff operations are not used by this storefront. |
| Test data needed | install + configure the `ecommerce` plugin, create one product and one shop order, set merchant credentials in Joorchin, then place a test order from `/products → /checkout`. |
| Payments | `POST /api/orders` → `createJoorchinPayment()` (tries `site.plugin("ecommerce").action("createPayment" …)`), `POST /api/orders/confirm` → `verifyJoorchinPayment()`. |

## Status of each START_HERE hard rule in this repo

| Rule | Status here |
|---|---|
| 1 pnpm + committed lockfile | ⚠️ This project is the platform's npm/Next.js workspace (`package-lock.json` owned by the platform). Scripts live in `scripts/` and run with `node`. Nothing was converted to Vite. |
| 2 base path from env | ✅ `next.config.ts` → `basePath` from `NEXT_PUBLIC_BASE_PATH` ‖ `VITE_BASE`, injected into both bundles via `env`. |
| 3 no root-absolute asset paths | ✅ every asset goes through `asset()` (`src/lib/joorchin.ts`); `img()` in `src/lib/format.ts` delegates to it; manifest + SW are relative/base-agnostic. Enforced by `scripts/check-compat.mjs`. |
| 4 no SSR / no server runtime | ❌ **Not applicable.** This app is Next.js (App Router) + PostgreSQL by platform requirement; the server runtime is the point of the app. Everything client-facing still works under a preview base path. |
| 5 config only in `src/lib/joorchin.ts` | ✅ single seam: `APP_ID`, `SERVER_URL`, `BASE`, `asset()`, `joorchinStatus()`, SDK import. `@joorchin/client-sdk` is imported nowhere else (checked). |
| 6 missing config → setup message, no fabricated success | ✅ `SETUP_MESSAGE` + `<SetupNotice/>` rendered under the header; `/api/joorchin/status` reports `configured:false`, `mode:"local"`. Payment/auth fall back to an explicitly labelled **نمایشی** mode, and orders are only written to the local DB — never reported as paid without a confirm call. |
| 7 no secrets in public env | ✅ `.env.example` holds no secrets; server secrets (`DATABASE_URL`, `AUTH_SECRET`) are server-only. |
| 8 no committed `.env*` | ✅ only `.env.example` is authored; the runtime `.env` is platform-owned and excluded from `joorchin-source.tar.gz`. |
| 9 `js-tiktoken` declared | ✅ in `dependencies` (client-sdk 0.3.x imports `js-tiktoken/lite` without declaring it — FINDINGS #6). |

## Commands

```bash
node scripts/check-compat.mjs    # ≈ pnpm check:joorchin  (exit 0 = pass)
node scripts/export-source.mjs   # ≈ pnpm export:joorchin → joorchin-source.tar.gz
npm run build                    # production build
```

## Known differences from the template (recorded, not hidden)

- Stack is **Next.js 16 + Drizzle/PostgreSQL**, not Vite/React SPA with static `dist/`.
- Package manager is npm (platform-owned `package.json`); no `pnpm-lock.yaml`.
- Local OTP + simulated gateway exist **only** so the storefront can be exercised
  without a Joorchin app id; they are always labelled and never presented as a
  real payment.
