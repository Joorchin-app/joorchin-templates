"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { faNum } from "@/lib/format";
import type { Category, Product } from "@/lib/types";

/** Quick-add: picks the base variant (1× unit) and opens the bag. */
export function AddButton({
  product,
  category,
  disabled = false,
}: {
  product: Product;
  category?: Category;
  disabled?: boolean;
}) {
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const base = product.variants[0];

  if (disabled) {
    return (
      <span className="rounded-full border border-line px-3 py-2 text-[0.75rem] text-ink-soft">
        ناموجود
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        add({
          slug: product.slug,
          name: product.name,
          image: product.image,
          unit: product.unit,
          price: product.priceToman,
          variant: base?.label ?? product.unit,
          multiplier: base?.mult ?? 1,
        });
        setJustAdded(true);
        window.setTimeout(() => setJustAdded(false), 1400);
      }}
      className={`shrink-0 rounded-full px-3.5 py-2 text-[0.78rem] font-bold transition ${
        justAdded
          ? "bg-clay text-white"
          : "border border-deep text-deep hover:bg-deep hover:text-ice"
      }`}
      aria-label={`${product.name} را به سبد اضافه کن`}
    >
      {justAdded ? "افزوده شد" : `افزودن ${category ? "" : ""}· ${faNum(1)}`}
    </button>
  );
}
