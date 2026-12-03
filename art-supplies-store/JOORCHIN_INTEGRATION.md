# Destination setup

Requires the Joorchin `ecommerce` plugin for live products and server-cart actions. No generic commerce models are declared. Checkout/payment is deliberately unavailable. Product records, variants and authentication require destination configuration.

The demo bag is local to this browser and separate from the server cart. Sample prices use USD. Live product data never falls back to demo products on failure. The server owns commerce prices and totals; the client never submits them.

Model names: (plugin-managed only).

All app IDs are intentionally unmapped. Import into the confirmed destination, verify permissions, authenticate through the platform, and test real persistence there. Local tests and exports do not prove server acceptance.
