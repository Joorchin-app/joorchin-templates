# Arena.ai Audit & Fix Report — `plant-nursery-store` (جوانه‌زار)

This report lists every verified bug, broken route/link, hallucinated Tailwind class, missing flow, SDK misuse, and UX/logic defect found in commits `e5fcb9d` and `af5d696` of `plant-nursery-store/` (app ID `6b28e346f672685242e99814`).

## Rules before you edit

1. Work **only** inside `plant-nursery-store/`.
2. Do **not** modify any protected platform file listed in `joorchin/contracts/native-scaffold.json` (including `jsconfig.json`, `src/App.jsx`, `src/main.jsx`, `src/api/**`, `src/styles/base.css`, `src/styles/components.css`).
3. Do **not** edit `scripts/site-lint.mjs`, `scripts/internal-links.mjs`, or weaken any check to make failures disappear — fix the app code instead.
4. Read the updated `docs/SDK_GUIDE.md`, `examples/ecommerce/README.md`, and `examples/auth/README.md` before changing files.

---

## High Severity — Broken Routes, Missing Flow & Safety Logic Bug

### 1. Broken customer account links (`/account` → `/shop/account`)
- **What broke:** Raw `<a href={pluginPath("/account")}>` points to a non-existent path. The canonical route exported by `src/api/plugins/ecommerce.js:35` is `SHOP_ROUTES.account` = **`"/shop/account"`**.
- **Files to fix:**
  - `src/components/Layout.jsx` lines **116**, **170**, **229**
  - `src/pages/Auth/Login.jsx` line **237**
  - `src/pages/Shop/OrderSuccess.jsx` lines **57**, **156**
- **Also:** On `src/pages/Shop/OrderSuccess.jsx` line **138**, replace the hardcoded `` `/shop/card-to-card/${encodeURIComponent(authority)}` `` with `SHOP_ROUTES.cardToCard.replace(":authority", encodeURIComponent(authority))`.
- **Required fix:** Import `SHOP_ROUTES` from `@/api/plugins/ecommerce` and pass `SHOP_ROUTES.account` to `pluginPath(...)` everywhere.

### 2. Missing password-reset flow (dead-end after `forgotPassword()`)
- **What broke:** `src/pages/Auth/Login.jsx` lines **153–167** call `forgotPassword(canonical)` and tell visitors *«کد را با رمز جدید در صفحه بازیابی وارد کنید»* ("enter the code and new password on the reset page"), but no reset page or reset stage exists anywhere, and `resetPassword()` from `@/api/plugins/auth` is never called.
- **Required fix:** Add a `"reset"` stage inside `src/pages/Auth/Login.jsx` (or a dedicated `/auth/reset-password` page) where the user enters the OTP code + new password and submits to `resetPassword(canonicalPhone, otp, newPassword)`. After success, return to password-login mode with a clear Persian confirmation message (recall `resetPassword()` clears any local token).

### 3. Plant Finder recommends a toxic plant for households with children/pets
- **What broke:** In `src/pages/PlantFinder.jsx` lines **79–99**, `if (light === "low" && care === "minimal")` returns **سانسوریا (Sansevieria)** *before* checking `if (household === "yes" && light !== "sunny")` on line **90**. A visitor who answers `low + minimal + yes (children/pets)` receives Sansevieria (mildly toxic if ingested) instead of the household-safe guidance.
- **Required fix:** Check `household === "yes"` **before** the Sansevieria branch (and before any other potentially toxic plant recommendation).

---

## Medium Severity — Hallucinated CSS Classes, Stale State & SDK Misuse

### 4. Hallucinated Tailwind classes (`bg-surface-2`, `rounded-card`) emit ZERO CSS
- **What broke:** Neither `bg-surface-2` nor `rounded-card` is defined in `src/styles/tokens.css` or `src/styles/components.css`. Verified directly against the built bundle (`dist/assets/main-*.css`): both utilities are completely absent and silently ignored by Tailwind v4.
- **Occurrences to replace:**
  - `bg-surface-2` (use `bg-subtle` or `bg-brand-50`):
    - `src/pages/Auth/Login.jsx` line **296**
    - `src/pages/Shop/Cart.jsx` line **278**
    - `src/pages/Shop/ProductDetail/[id].jsx` lines **299**, **308**, **317**
    - `src/components/nursery/ShopCatalogue.jsx` line **165**
  - `rounded-card` (use `rounded-xl` or `rounded-surface`):
    - `src/pages/Shop/Cart.jsx` line **149**
    - `src/pages/Shop/ProductDetail/[id].jsx` line **179**

### 5. Header cart badge stays stale after `addToCart()` and `checkout()`
- **What broke:** `src/components/Layout.jsx` (lines 46–52) and `src/pages/Shop/Cart.jsx` (line 23) cache the cart under `["nursery-cart"]` (`staleTime: 30_000`). Neither `ProductCard.jsx`, `ProductDetail/[id].jsx`, nor `Checkout.jsx` invalidates `["nursery-cart"]` after mutating the cart.
- **Files to fix:**
  - `src/components/nursery/ProductCard.jsx` (after `addToCart` on line **48**)
  - `src/pages/Shop/ProductDetail/[id].jsx` (after `addToCart` on line **114**)
  - `src/pages/Shop/Checkout.jsx` (after `checkout` on line **143**, before navigating)
- **Required fix:** Call `queryClient.invalidateQueries({ queryKey: ["nursery-cart"] })` (ideally export `CART_QUERY_KEY` from one shared module, e.g. `src/lib/nursery-ui.js`).

### 6. Product detail state leaks when navigating between related products
- **What broke:** `src/pages/Shop/ProductDetail/[id].jsx` (lines 23–27) holds `variantIndex`, `qty`, `activeImage`, `status`, and `message` in `useState`, with no reset when route param `:id` changes. Clicking a related product can carry over an out-of-bounds image/variant index, old quantity, or stale "added to cart" banner.
- **Required fix:** Wrap the detail view body in an inner component with `key={id}`, or reset all five states in a `useEffect` whenever `id` changes.

### 7. Checkout SDK misuse, inconsistent address ID, and unvalidated pickup phone
- **Files to fix in `src/pages/Shop/Checkout.jsx`:**
  - Line **55**: `useCheckoutPaymentMethods({ enabled: Boolean(APP_ID) })` passes an argument to a zero-arg SDK function (`src/api/plugins/ecommerce.js:1049`), so `{ enabled }` is silently ignored. Call `useCheckoutPaymentMethods()` with no arguments and avoid rendering/relying on it when `!APP_ID`.
  - Line **94**: `effectiveAddressId` checks only `row._id`, whereas line **246** uses `row._id || row.id`. Use `row._id || row.id` consistently in both places.
  - Lines **113–117**: In pickup mode, if the visitor enters a non-empty **invalid** phone number, `phone || form.phone.trim()` sends the unvalidated string anyway. Validate non-empty pickup phone input with `normalizeIranianMobile()` and show an error if invalid.
  - Line **144**: If `paymentMethod === "online"` and `checkout()` returns without a redirect URL (`paymentRedirectOf(order)` and `order.paymentUrl` are both empty), handle/surface a clear message instead of silently assuming redirect succeeded (or verify `OrderSuccess` handles it).

### 8. Unconditional `useCustomerProfile()` request on every route
- **What broke:** `src/components/Layout.jsx` line **44** calls `useCustomerProfile()` on every page load even when `!APP_ID` or when the visitor is signed out (`hasAuthToken()` is false), causing a guaranteed failing/401 `/users/me` request on every navigation.
- **Required fix:** Mount-gate `hasAuthToken()` (see `examples/auth/README.md`) and pass `{ enabled: mounted && Boolean(APP_ID) && hasAuthToken() }` to `useCustomerProfile(...)`.

### 9. Deposit box calls `listGateways()` without guarding on `APP_ID`
- **What broke:** `src/pages/Wholesale.jsx` line **31** calls `listGateways()` unconditionally even when `APP_ID` is unset.
- **Required fix:** Guard the effect on `APP_ID` (and show an honest preview-mode message when `!APP_ID`).
- **Note (do not guess):** Line **60** sends `amount: Math.round(amount * 10)` (converting تومان to ریال) with no `callbackUrl`. Keep this documented as requiring a real small test transaction on the hosted app `6b28e346f672685242e99814` to confirm gateway unit (`IRR` vs `IRT`).

---

## Low Severity — UX, Routing Consistency & Hygiene

10. **Crowded desktop navbar at `1024px` (`lg`):** `src/components/Layout.jsx` lines **15–24** render 8 nav items plus 3 action controls in one row starting at `lg:`. Switch desktop nav breakpoint to `xl:` (or trim/group links) so nothing wraps or overflows between `1024px` and `1200px`.
11. **Deep-linking gaps:**
    - `src/pages/Home.jsx` line **160**: Category pills link to `/collections` instead of `/shop?category=${encodeURIComponent(id)}`.
    - `src/pages/Collections.jsx` line **182**: Collection cards link to `/shop` without `?collection=...`, and `src/components/nursery/ShopCatalogue.jsx` does not read a `collection` query param.
12. **Double search request on `/shop` load:** `src/components/nursery/ShopCatalogue.jsx` lines **70–86** fire `probe` (`limit: 1`) and `liveQuery` simultaneously while `probe` is pending (`probeTotal === null` ⇒ `demoMode === false`), discarding `liveQuery` if `probeTotal === 0`. Gate `liveQuery` on `hasAppId && probe.isSuccess && !demoMode` (or handle error/loading cleanly).
13. **Home vs. Shop preview behavior & currency consistency:**
    - `src/pages/Home.jsx` line **103** shows an error alert when `!APP_ID`, whereas `/shop` shows badged `DEMO_PRODUCTS`. Align preview UX if desired (do not fabricate live server data).
    - `src/lib/nursery-content.js` line **222** uses `currency: "IRT"` on `DEMO_PRODUCTS`, while `src/lib/money.js` `DEFAULT_CURRENCY` and `JOORCHIN_INTEGRATION.md` use `IRR`. Clarify or align.
14. **Swallowed pickup-locations error:** `src/pages/Delivery.jsx` line **53** calls `listPickupLocations().catch(() => null)`, hiding API errors behind the empty state. Surface the error separately.
15. **Separate `cancelled` state on OrderSuccess:** `src/pages/Shop/OrderSuccess.jsx` lines **99–107** lump `result.state === "cancelled"` into the generic "failed" copy. Render distinct cancelled copy.
16. **Hardcoded JSON-LD dates on Guides:** `src/pages/Guides/[slug].jsx` lines **56–57** hardcode `publishedAt: "2026-01-01"` and `updated_at: "2026-01-01"`. Move real dates into `GUIDES` metadata or omit fake timestamps.
17. **Leftover starter copy:** `src/site/config.json` lines **3–6** still contain `"Sprout House"` / `"خانه جوانه"`. Update or clean up if unused.

---

## Verification required before handing back (on Linux / LF checkout)

The boilerplate validators in `scripts/internal-links.mjs` and `scripts/site-lint.mjs` have now been upgraded to catch items **#1, #2, #4, #5, #6, #7 (`useCheckoutPaymentMethods`), #8, and #9**.

After fixing all items above, run and report actual output for:

1. `node scripts/preflight.mjs`
2. `pnpm check:joorchin`
3. `node scripts/check-compat.mjs --delivery` (must exit 0 — note there is no `pnpm check:delivery` script)
4. `pnpm test` (add a small `node --test` table check for `PlantFinder` safety logic covering `household === "yes"` across all light/care inputs)
5. `pnpm typecheck`
6. `pnpm build` (and confirm `bg-surface-2` / `rounded-card` are absent from `src/` and `dist/assets/*.css`)
7. Confirm visually at `1024px` and `390px` that the header does not crowd or wrap, and verify manually with `node scripts/dev-mock.mjs` (or hosted preview):
   - Add to cart from `/` and `/shop/product-detail/:id` → header badge updates immediately
   - Navigate between two related products → variant/qty/status/image reset
   - Complete forgot-password → reset-password flow
   - Account links navigate to `/shop/account`
