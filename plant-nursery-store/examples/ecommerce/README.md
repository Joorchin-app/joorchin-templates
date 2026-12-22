# E-commerce storefront wiring guide

Declare `{"plugins":["ecommerce","delivery","auth","contact-info"]}` (and `"payments"` only for
custom payer-entered amounts, never for shop orders) in `joorchin/plugins.json`. Exact signatures
live in `src/api/plugins/ecommerce.js`.

## 1. Always use `SHOP_ROUTES` (never guess paths!)

```jsx
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { pluginPath } from "@/lib/nursery-ui";

// Customer account lives at /shop/account — NOT /account!
<a href={pluginPath(SHOP_ROUTES.account)}>حساب من</a>
<a href={pluginPath(SHOP_ROUTES.cardToCard.replace(":authority", encodeURIComponent(authority)))}>
  کارت‌به‌کارت
</a>
```

## 2. Shared cart query key + invalidation

If `Layout.jsx` or `Cart.jsx` caches `getCart()` via React Query, **every** `addToCart()` and
`checkout()` caller must invalidate that exact query key so the header badge updates immediately:

```jsx
import { useQueryClient } from "@tanstack/react-query";
import { addToCart } from "@/api/plugins/ecommerce";

export const CART_QUERY_KEY = ["nursery-cart"];

const queryClient = useQueryClient();
await addToCart(productId, qty, variantId);
await queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
```

Also invalidate `CART_QUERY_KEY` after `checkout()` succeeds before navigating to
`SHOP_ROUTES.orderSuccess`.

## 3. Product detail route (`[id].jsx`) state reset

React reuses the component when navigating from one related product to another. Wrap the inner
body with `key={id}` or reset state inside `useEffect([id])` so `variantIndex`, `qty`,
`activeImage`, `status`, and `message` never leak across products.

## 4. Checkout pitfalls

- `useCheckoutPaymentMethods()` takes **no arguments** in this SDK revision — do not pass
  `{ enabled }`. Check `APP_ID` before rendering or calling network-backed sections.
- Normalize saved address IDs consistently with `row._id || row.id` in both selection logic and
  rendering.
- In pickup mode, validate any non-empty phone input with `normalizeIranianMobile()` before
  sending it in `payload.customer`.
- On `OrderSuccess`, handle all five `result.state` values explicitly:
  `"checking" | "paid" | "pending" | "cancelled" | "failed"`.
- For payer-entered deposits using `listGateways()` / `createPayment()`, guard `listGateways()`
  on `APP_ID` and verify the target gateway's amount unit (`IRR` vs `IRT`) with a real small
  payment on the hosted app.
