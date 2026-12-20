# Bookings (public / signed-in customer flow)

Declare `{"plugins":["bookings","contact-info"]}` (and `"auth"` if guests must sign in) in
`joorchin/plugins.json`. The owner configures services, resources, schedules, and slots in Joorchin
after import (fresh apps start empty). Signatures: `src/api/plugins/bookings.d.ts`.

```jsx
import { listServices, listAvailability, bookSlot } from "@/api/plugins/bookings";
import { normalizeIranianMobile } from "@/api/auth";

// listServices() resolves to a RowList (Array with .items/.total)
const services = await listServices();
// listAvailability() resolves to the slots array (res?.slots || [])
const slots = await listAvailability({ from: isoFrom, to: isoTo, serviceId: services[0]?._id });

// Note: depending on booking_setting.allowGuestBooking on the server, anonymous
// bookSlot() calls can return 401. Handle 401 by redirecting to AUTH_LOGIN_PATH
// (from @/api/plugins/auth) or opening your OTP sign-in flow.
const phone = normalizeIranianMobile(rawPhone) ?? rawPhone.trim();
const booking = await bookSlot({
  slotId: slots[0]._id,
  customerName,
  customerPhone: phone,
  customerEmail,
  notes,
});
```

- Always render loading, error (with `error.message` and a retry), empty-slots, and success states.
- Do not catch a failure and substitute fake success or store bookings in `localStorage`.
- When using `src/sections/booking/BookingFlow.jsx`, pass real `listSlots` and `createBooking` props
  plus `onAuthRequired` (for `401` responses).
- When `bookings` is installed, Joorchin also writes ready-made pages under `src/pages/Bookings/`;
  link to them instead of rebuilding the flow unless the brief needs a custom one.
