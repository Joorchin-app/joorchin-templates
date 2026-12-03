import { useState } from "react";
import { useCart } from "@/site/components/cart-provider";
import { formatMoney } from "@/site/lib/format";
function AddToCartPanel({
  partId,
  name,
  priceCents,
  stock
}) {
  const { addItem, openDrawer } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const max = Math.max(1, Math.min(stock || 1, 20));
  return <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-xl bg-surface-2 ring-1 ring-white/10">
          <button
    type="button"
    aria-label="کاهش تعداد"
    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
    className="h-12 w-12 text-lg text-zinc-300 transition hover:text-white"
  >
            −
          </button>
          <span className="mono w-10 text-center text-sm font-bold text-white">{quantity}</span>
          <button
    type="button"
    aria-label="افزایش تعداد"
    onClick={() => setQuantity((value) => Math.min(max, value + 1))}
    className="h-12 w-12 text-lg text-zinc-300 transition hover:text-white"
  >
            +
          </button>
        </div>
        <div className="flex-1">
          <p className="kicker">جمع این ردیف</p>
          <p className="mono text-xl font-bold text-white">{formatMoney(priceCents * quantity)}</p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <button
    type="button"
    disabled={busy || stock === 0}
    onClick={async () => {
      setBusy(true);
      await addItem(partId, quantity, name);
      setBusy(false);
    }}
    className="btn-primary py-4"
  >
          {busy ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0641\u0632\u0648\u062F\u0646\u2026" : stock === 0 ? "\u062E\u0628\u0631\u0645 \u06A9\u0646\u06CC\u062F" : "\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F"}
        </button>
        <button type="button" onClick={openDrawer} className="btn-dark py-4">
          دیدن سبد
        </button>
      </div>
    </div>;
}
export {
  AddToCartPanel as default
};
