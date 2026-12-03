import { useEffect, useState } from "react";
import { loadCart, readCartId } from "@/lib/api";
import { listProducts, defaultVariantFor } from "@/lib/data";
import CartView from "@/components/cart/CartView";
import { Eyebrow } from "@/components/ui";
import type { Cart } from "@/lib/cart";

export function CartPage() {
  const [cart, setCart] = useState<Cart>({ id: "", lines: [], count: 0, subtotal: 0, savings: 0, holdSecondsLeft: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const cartId = readCartId();
    setCart(loadCart(cartId));
    setLoaded(true);
  }, []);

  const all = listProducts({ sort: "selling" });
  const inCart = new Set(cart.lines.map((l) => l.productId));
  const candidates = all.filter((p) => !inCart.has(p.id) && p.stock > 0).slice(0, 4);
  const cross = candidates.map((card) => ({ card, variantId: defaultVariantFor(card.id) ?? 0 }));

  return (
    <main className="mx-auto max-w-[1600px] px-4 md:px-8">
      <header className="border-b border-ink py-10 md:py-14">
        <Eyebrow tone="vermilion">Bag — {cart.count} {cart.count === 1 ? "item" : "items"}</Eyebrow>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h1 className="display text-[clamp(2.5rem,7vw,5.5rem)] leading-none">Your bag</h1>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Sizes are reserved while the timer runs. Nothing is charged until you confirm the
            order on the next screen.
          </p>
        </div>
      </header>

      <div className="py-10 md:py-14">
        {loaded && (
          <CartView
            lines={cart.lines}
            subtotal={cart.subtotal}
            savings={cart.savings}
            holdSecondsLeft={cart.holdSecondsLeft}
            cross={cross}
          />
        )}
      </div>
    </main>
  );
}
