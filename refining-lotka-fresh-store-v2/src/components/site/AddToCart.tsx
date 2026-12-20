import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { useCart } from "./CartProvider";
import { faNum } from "@/lib/format";

type Props = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  compact?: boolean;
  /** Available stock: the stepper never lets the cart quantity exceed it. */
  max?: number;
};

/**
 * Add-to-cart control that reflects what's already in the cart: before the
 * first add it's a single "+" (which opens the cart drawer); afterwards it
 * becomes a − / qty / + stepper so shoppers can keep adjusting the amount
 * in place — decrementing to zero removes the item and restores the "+".
 */
export default function AddToCart({ id, name, price, unit, image, compact, max }: Props) {
  const { add, items, setQty, open: cartOpen } = useCart();
  const qty = items.find((i) => i.id === id)?.qty ?? 0;
  const atMax = max !== undefined && qty >= max;
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);
  const plusRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(cartOpen);

  // Clear the confirmation timer on unmount / re-click so it never fires
  // back into an unmounted or already-updated component.
  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  // Focus continuity: the "+" button this control started from unmounts when
  // the stepper replaces it, so the drawer's focus-restore has no target and
  // keyboard focus would drop to <body>. When the drawer closes and focus
  // was lost, hand it to the stepper's "+" button instead.
  useEffect(() => {
    const justClosed = wasOpenRef.current && !cartOpen;
    wasOpenRef.current = cartOpen;
    if (!justClosed || qty === 0) return;
    // Focus only drops to <body> once the panel unmounts (after its exit
    // animation) and its focused close button disappears. Poll briefly
    // for that moment instead of guessing a fixed delay; if focus lands
    // somewhere intentional meanwhile, leave it alone and stop.
    let tries = 0;
    const iv = window.setInterval(() => {
      if (document.activeElement === document.body) {
        plusRef.current?.focus({ preventScroll: true });
        window.clearInterval(iv);
      } else if (++tries > 25) {
        window.clearInterval(iv);
      }
    }, 30);
    return () => window.clearInterval(iv);
  }, [cartOpen, qty]);

  const handleAdd = () => {
    add({ id, name, price, unit, image });
    setAdded(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAdded(false), 1400);
  };
  const inc = () => (qty === 0 ? handleAdd() : setQty(id, qty + 1));
  const dec = () => setQty(id, qty - 1);

  if (qty > 0) {
    return compact ? (
      <div
        role="group"
        aria-label={`${name} در سبد خرید`}
        className="flex h-11 shrink-0 items-stretch border-2 border-pine bg-paper text-pine"
      >
        <button
          type="button"
          onClick={dec}
          aria-label={`کم کردن ${name} از سبد`}
          className="grid h-11 w-11 place-items-center transition-[background-color,color,scale] duration-100 active:scale-[0.94] hover:bg-pine hover:text-kraft"
        >
          <Minus size={15} />
        </button>
        <span
          aria-live="polite"
          className="grid min-w-8 place-items-center px-1 text-sm font-black tabular-nums"
        >
          {faNum(qty)}
        </span>
        <button
          ref={plusRef}
          type="button"
          onClick={inc}
          disabled={atMax}
          aria-label={`زیاد کردن ${name} در سبد`}
          className="grid h-11 w-11 place-items-center transition-[background-color,color,scale] duration-100 active:scale-[0.94] hover:bg-pine hover:text-kraft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-pine"
        >
          <Plus size={15} />
        </button>
      </div>
    ) : (
      <div
        role="group"
        aria-label={`${name} در سبد خرید`}
        className="flex h-12 items-stretch border-2 border-pine bg-paper text-pine shadow-[4px_4px_0_var(--color-pine)]"
      >
        <button
          type="button"
          onClick={dec}
          aria-label={`کم کردن ${name} از سبد`}
          className="grid min-h-11 w-14 shrink-0 place-items-center transition-[background-color,color,scale] duration-100 active:scale-[0.94] hover:bg-pine hover:text-kraft"
        >
          <Minus size={17} />
        </button>
        <span
          aria-live="polite"
          className="grid flex-1 place-items-center text-lg font-black tabular-nums"
        >
          {faNum(qty)}
        </span>
        <button
          ref={plusRef}
          type="button"
          onClick={inc}
          disabled={atMax}
          aria-label={`زیاد کردن ${name} در سبد`}
          className="grid min-h-11 w-14 shrink-0 place-items-center transition-[background-color,color,scale] duration-100 active:scale-[0.94] hover:bg-pine hover:text-kraft disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-pine"
        >
          <Plus size={17} />
        </button>
      </div>
    );
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleAdd}
        disabled={atMax}
        aria-label={`افزودن ${name} به سبد`}
        className="grid h-11 w-11 shrink-0 place-items-center border-2 border-pine bg-paper text-pine transition-[background-color,color,scale] duration-100 active:scale-[0.94] hover:bg-persimmon hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-paper disabled:hover:text-pine"
      >
        {added ? <Check size={16} /> : <Plus size={16} />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={atMax}
      className="btn-solid w-full"
    >
      {added ? (
        <>
          <Check size={17} /> به سبد اضافه شد
        </>
      ) : (
        <>
          <Plus size={17} /> افزودن به سبد
        </>
      )}
    </button>
  );
}
