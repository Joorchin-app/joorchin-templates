# Customer auth wiring guide

Declare `{"plugins":["auth"]}` in `joorchin/plugins.json`. Exact signatures live in
`src/api/plugins/auth.js` (also see `.joorchin/AUTH.md`).

## 1. Gate `useCustomerProfile()` in `Layout.jsx`

Do **not** call `useCustomerProfile()` unconditionally on every route — signed-out visitors
and standalone previews without `VITE_APP_ID` will trigger failing `/users/me` requests on every
navigation. Gate on mount + `APP_ID` + `hasAuthToken()` (`hasAuthToken()` reads `localStorage`,
so gate it after mount for SSR/first-frame safety):

```jsx
import { useSyncExternalStore } from "react";
import { APP_ID, hasAuthToken, useCustomerProfile } from "@/api/plugins/auth";

const emptySubscribe = () => () => {};
const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
const profile = useCustomerProfile({
  enabled: mounted && Boolean(APP_ID) && hasAuthToken(),
});
```

## 2. Complete forgot/reset password flow

Whenever a login page calls `forgotPassword(phone)`, it **must** also provide a UI stage (or
route) that calls `resetPassword(phone, otp, newPassword)`. Never tell users to go to a reset
page that does not exist.

```jsx
import { forgotPassword, resetPassword } from "@/api/plugins/auth";

// Step 1: request reset code (uniform response — never reveal if account exists)
await forgotPassword(canonicalPhone);
setStage("reset");

// Step 2: submit code + new password (SDK clears token afterwards; sign in again)
await resetPassword(canonicalPhone, otp, newPassword);
```

## 3. Canonical auth routes

Always import constants from `@/api/plugins/auth`:
- Customer login: `AUTH_LOGIN_PATH` (`/auth/login`)
- Staff login: `SITE_ADMIN_LOGIN_PATH` (`/admin/login`) — link to it, never rebuild it on visitor pages.
