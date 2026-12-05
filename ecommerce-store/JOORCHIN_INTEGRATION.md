# Destination setup

Requires the Joorchin `ecommerce` plugin for live products, server carts and
checkout, plus destination payment configuration for online orders. No
generic commerce models are declared — products, orders and payments are
plugin-owned. Product records, variants and payment setup require destination
configuration.

The demo bag is local to this browser and separate from the server cart.
Sample prices use USD. Live product data never falls back to demo products
on failure. The server owns commerce prices and totals and recomputes them
at checkout; the client never computes or submits order amounts, and no
order success is claimed before the server confirms it.

Model names: (plugin-managed only).

Hosted checks to run after import:

- Follow listing-to-detail links and reload a detail URL; confirm the live
  catalog renders real plugin products.
- Add a product to the server cart from the storefront and open `/shop/cart`;
  confirm quantities, coupon and totals come from the server.
- Run a real checkout for each enabled payment method (online, cash on
  delivery, card-to-card). For online, confirm the gateway return lands on
  `/shop/order-success` and the order is marked paid by the server. For
  card-to-card, upload a receipt and confirm the server verifies it.
- Verify the stored order, its totals and status in the destination — local
  tests and exports do not prove server acceptance.

All app IDs are intentionally unmapped. Import into the confirmed destination,
verify permissions, authenticate through the platform, and test real
persistence there.
