import { readCartId, loadCart } from "@/lib/cart";
import { listProducts } from "@/lib/catalog";
import { defaultVariantFor } from "@/lib/cart";
import CartView from "@/components/cart/CartView";
import { Eyebrow } from "@/components/ui";

export const dynamic = "force-dynamic";

export const metadata = { title: "Your bag" };

export default async function CartPage() {
  const cartId = await readCartId();
  const cart = await loadCart(cartId);

  const all = await listProducts({ sort: "selling" });
  const inCart = new Set(cart.lines.map((l) => l.productId));
  const candidates = all.filter((p) => !inCart.has(p.id) && p.stock > 0).slice(0, 4);
  const cross = await Promise.all(
    candidates.map(async (card) => ({ card, variantId: (await defaultVariantFor(card.id)) ?? 0 })),
  );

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
        <CartView
          lines={cart.lines}
          subtotal={cart.subtotal}
          savings={cart.savings}
          holdSecondsLeft={cart.holdSecondsLeft}
          cross={cross}
        />
      </div>
    </main>
  );
}
