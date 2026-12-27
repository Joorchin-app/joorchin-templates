# Bookings (public customer flow)

Declare `{"plugins":["bookings"]}` in `joorchin/plugins.json`. The owner configures services,
schedules and slots in Joorchin after import. Signatures: `src/api/plugins/bookings.d.ts`.

```jsx
import { useEffect, useState } from "react";
import { listServices, listAvailability, bookSlot } from "@/api/plugins/bookings";

const services = await listServices();
const slots = await listAvailability({ from: isoFrom, to: isoTo, serviceId });
const booking = await bookSlot({ slotId: slot._id, customerName, customerPhone, customerEmail, notes });
```

Show every error to the user. Do not catch a failure and substitute fake success or store the
booking locally. When `bookings` is installed, Joorchin also writes ready-made pages under
`src/pages/Bookings/`; link to them instead of rebuilding the flow unless the brief needs a custom one.
