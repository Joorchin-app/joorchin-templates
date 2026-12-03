import { useEffect, useState } from "react";
import { loadCart, readCartId } from "@/lib/api";
import CheckoutView from "@/components/checkout/CheckoutView";
import { Eyebrow } from "@/components/ui";
import { money } from "@/lib/format";
import type { Cart } from "@/lib/cart";

export function CheckoutPage() {
  const [cart, setCart] = useState<Cart>({ id: "", lines: [], count: 0, subtotal: 0, savings: 0, holdSecondsLeft: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const cartId = readCartId();
    setCart(loadCart(cartId));
    setLoaded(true);
  }, []);

  const lines = cart.lines.map((l) => ({
    slug: l.slug,
    name: l.name,
    size: l.size,
    price: l.price,
    qty: l.qty,
    image: l.image,
  }));

  return (
    <main className="mx-auto max-w-[1400px] px-4 md:px-8">
      <header className="border-b border-ink py-10">
        <Eyebrow tone="vermilion">Secure checkout — 3 steps</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h1 className="display text-[clamp(2.5rem,7vw,5rem)] leading-none">Checkout</h1>
          <p className="num text-sm text-muted">
            {cart.count} {cart.count === 1 ? "item" : "items"} · {money(cart.subtotal)}
          </p>
        </div>
      </header>

      <div className="py-10 md:py-14">
        {loaded && lines.length === 0 ? (
          <div className="border border-rule px-6 py-20 text-center">
            <p className="display text-3xl">Nothing to check out.</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Your bag is empty — the hold expired or you have already ordered.
            </p>
            <a href="#/shop" className="btn-ink mt-7">
              Back to the index
            </a>
          </div>
        ) : (
          loaded && <CheckoutView lines={lines} subtotal={cart.subtotal} />
        )}
      </div>
    </main>
  );
}
