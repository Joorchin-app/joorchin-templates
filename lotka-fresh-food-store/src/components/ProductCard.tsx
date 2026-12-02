"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { faNum, img, toman } from "@/lib/format";
import { useCart } from "./CartProvider";
import Stars from "./Stars";

/** رنگ هر دسته روی لبهٔ کارت */
const HUE: Record<string, string> = {
  poultry: "#17564a",
  meat: "#7a2e24",
  fish: "#1e5f7a",
  shrimp: "#d9622b",
  salted: "#4b5d67",
};

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add, lastAdded } = useCart();
  const [vi, setVi] = useState(Math.min(1, Math.max(0, product.variants.length - 1)));

  const variant = product.variants[vi] ?? { label: product.unit, mult: 1 };
  const unitPrice = Math.round((product.priceToman * variant.mult) / 500) * 500;
  const out = product.stockKg <= 0;
  const low = product.stockKg > 0 && product.stockKg <= 6;
  const justAdded = lastAdded === `${product.slug}|${variant.label}`;
  const hue = HUE[product.categorySlug] ?? "#0f3b33";

  return (
    <article className="card-counter card-fire group relative flex h-full flex-col overflow-hidden">
      <span className="absolute inset-x-0 top-0 z-20 h-2" style={{ background: hue }} />

      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-pine bg-kraft-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img(product.image)}
          alt={product.nameFa}
          loading={index < 4 ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-900/55 via-transparent to-transparent" />

        <div className="absolute right-2 top-4 flex flex-col items-end gap-1.5">
          {product.tags.slice(0, 2).map((t) => (
            <span key={t} className="stamp rotate-[-2deg] bg-kraft/95 !text-[0.66rem] text-pine">
              {t}
            </span>
          ))}
        </div>

        <span
          className="stamp stamp-dashed absolute bottom-2 left-2 !text-[0.64rem] text-kraft"
          style={{ background: hue }}
        >
          {product.origin ?? "لاهیجان"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[1.45rem] leading-[1.15] text-pine">{product.nameFa}</h3>
          <span className="shrink-0 pt-1">
            <Stars rating={product.rating} count={product.reviewCount} size={12} />
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-[0.79rem] leading-6 text-ink/65">
          {product.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.variants.map((v, i) => (
            <button
              key={v.label}
              onClick={() => setVi(i)}
              className={`border px-2 py-1 text-[0.72rem] font-semibold transition-colors ${
                i === vi
                  ? "border-transparent text-white"
                  : "border-pine/35 text-ink/70 hover:border-pine"
              }`}
              style={i === vi ? { background: hue } : undefined}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 border-t-2 border-dashed border-pine/30 pt-3">
          <div>
            <p className="text-[0.68rem] font-bold uppercase tracking-wider" style={{ color: hue }}>
              {out ? "ناموجود" : low ? `فقط ${faNum(product.stockKg)} کیلو مانده` : `موجودی ${faNum(product.stockKg)} کیلو`}
            </p>
            <p className="flex items-baseline gap-1">
              <span className="big-num text-[2.6rem] text-persimmon tabular-nums">
                {faNum(unitPrice)}
              </span>
              <span className="text-[0.7rem] font-black text-ink/60">تومان</span>
            </p>
          </div>

          <button
            disabled={out}
            onClick={() =>
              add({
                key: `${product.slug}|${variant.label}`,
                slug: product.slug,
                nameFa: product.nameFa,
                variant: variant.label,
                unitPrice,
                image: product.image,
                unit: product.unit,
              })
            }
            className={`btn shrink-0 px-3.5 py-2.5 text-[0.8rem] ${
              justAdded
                ? "bg-pine text-kraft shadow-none"
                : out
                  ? "cursor-not-allowed border-2 border-ink/20 bg-kraft-2 text-ink/40 shadow-none"
                  : "btn-fire"
            }`}
          >
            {justAdded ? (
              <>
                <Check size={15} /> شد
              </>
            ) : out ? (
              "ناموجود"
            ) : (
              <>
                <Plus size={15} /> افزودن
              </>
            )}
          </button>
        </div>
        <p className="sr-only">{toman(unitPrice)}</p>
      </div>
    </article>
  );
}
