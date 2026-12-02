"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatMoney } from "@/lib/format";

export default function AddToCartPanel({
  partId,
  name,
  priceCents,
  stock,
}: {
  partId: number;
  name: string;
  priceCents: number;
  stock: number;
}) {
  const { addItem, openDrawer } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const max = Math.max(1, Math.min(stock || 1, 20));

  return (
    <div className="space-y-4">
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
          {busy ? "در حال افزودن…" : stock === 0 ? "خبرم کنید" : "افزودن به سبد"}
        </button>
        <button type="button" onClick={openDrawer} className="btn-dark py-4">
          دیدن سبد
        </button>
      </div>
    </div>
  );
}
