# Bookings (public customer flow)

Requires the `bookings` plugin installed and a schedule with slots in the
Joorchin app. Verify method names against the installed `@joorchin/client-sdk`
types before use.

```ts
import { getClient, configured } from "@/lib/joorchin";

if (!configured) { /* show setup message, disable booking UI */ }

const c = getClient();
const slots = await c.bookings.listAvailability({ from: isoFrom, to: isoTo });
// slots: array or { items: [...] }

const booking = await c.bookings.bookSlot(slot._id, {
  customerName, customerPhone, customerEmail, notes,
});
```
Errors must surface to the user. Do not catch and substitute fake success.
