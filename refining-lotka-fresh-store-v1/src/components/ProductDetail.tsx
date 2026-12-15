"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AddButton } from "@/components/AddButton";
import { useCart } from "@/lib/cart";
import { faInt, faNum, stars } from "@/lib/format";
import type { Category, Product } from "@/lib/types";

const CROPS = [
  { label: "نمای کامل", position: "center" },
  { label: "نمای نزدیک", position: "top" },
  { label: "جزئیات", position: "bottom" },
];

export function ProductDetail({ product, category }: { product: Product; category?: Category }) {
  const { add } = useCart();
  const [variantIndex, setVariantIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [crop, setCrop] = useState(0);
  const [added, setAdded] = useState(false);

  const variant = product.variants[variantIndex];
  const unitPrice = useMemo(
    () => Math.round(product.priceToman * (variant?.mult ?? 1)),
    [product.priceToman, variant],
  );
  const out = product.stock <= 0;
  const hue = category?.hue ?? "#4c7a7a";
  const stockPct = Math.max(4, Math.min(100, Math.round((product.stock / 50) * 100)));

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      {/* Gallery */}
      <div>
        <div className="overflow-hidden rounded-2xl bg-ice-deep">
          <div className="aspect-square w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-all duration-500"
              style={{ objectPosition: CROPS[crop].position }}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          {CROPS.map((c, i) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setCrop(i)}
              aria-pressed={crop === i}
              className={`flex-1 overflow-hidden rounded-lg border-2 transition ${
                crop === i ? "border-deep" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: c.position }}
                  loading="lazy"
                />
              </div>
              <span className="block bg-paper py-1 text-[0.7rem] text-ink-soft">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Info */}
      <div>
        <nav aria-label="مسیر صفحه" className="mb-4 text-[0.8rem] text-ink-soft">
          <Link href="/" className="transition hover:text-deep">
            خانه
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="transition hover:text-deep">
            محصولات
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/products?category=${product.categorySlug}`}
            className="transition hover:text-deep"
          >
            {category?.name ?? "محصول"}
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-3 py-1 text-[0.72rem] font-bold text-white"
            style={{ backgroundColor: hue }}
          >
            {category?.name ?? "لوتکا"}
          </span>
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-3 py-1 text-[0.72rem] text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-[clamp(1.7rem,3.6vw,2.6rem)] font-bold leading-tight">
          {product.name}
        </h1>

        {product.reviewCount > 0 ? (
          <p className="mt-3 flex items-center gap-3 text-sm text-ink-soft">
            <span className="num rounded-full bg-ice-deep px-2.5 py-1 font-bold text-deep">
              ★ {stars(product.rating)} از ۵
            </span>
            <span className="num">{faNum(product.reviewCount)} دیدگاه ثبت‌شده</span>
          </p>
        ) : null}

        <p className="mt-5 leading-relaxed text-ink-soft">{product.description}</p>

        <div className="mt-7 rounded-2xl border border-line bg-paper p-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">قیمت</p>
              <p className="mt-1">
                <span className="num font-heading text-[2rem] font-bold leading-none text-deep">
                  {faInt(unitPrice)}
                </span>
                <span className="mr-2 text-sm text-ink-soft">
                  تومان / {product.unit}
                  {variant && variant.mult !== 1 ? ` · ${variant.label}` : ""}
                </span>
              </p>
            </div>
            <div className="text-left">
              <p className="eyebrow">موجودی</p>
              <p className="num mt-1 font-heading font-bold text-ink">
                {out ? "ناموجود" : `${faNum(product.stock)} ${product.unit}`}
              </p>
            </div>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ice-deep">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${out ? 0 : stockPct}%`, backgroundColor: out ? "#c75b39" : hue }}
            />
          </div>

          {product.variants.length > 0 ? (
            <fieldset className="mt-5">
              <legend className="mb-2 text-[0.8rem] font-bold text-ink-soft">اندازه و نوع</legend>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    onClick={() => setVariantIndex(i)}
                    aria-pressed={variantIndex === i}
                    className={`rounded-full border px-4 py-2 text-[0.85rem] transition ${
                      variantIndex === i
                        ? "border-deep bg-deep font-bold text-ice"
                        : "border-line text-ink-soft hover:border-deep hover:text-deep"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-line">
              <button
                type="button"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                className="px-4 py-2.5 text-lg text-ink-soft transition hover:text-deep"
                aria-label="کاهش تعداد"
              >
                −
              </button>
              <span className="num w-9 text-center font-heading font-bold">{faNum(qty)}</span>
              <button
                type="button"
                onClick={() => setQty((n) => Math.min(99, n + 1))}
                className="px-4 py-2.5 text-lg text-ink-soft transition hover:text-deep"
                aria-label="افزایش تعداد"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={out}
              onClick={() => {
                add(
                  {
                    slug: product.slug,
                    name: product.name,
                    image: product.image,
                    unit: product.unit,
                    price: unitPrice,
                    variant: variant?.label ?? product.unit,
                    multiplier: variant?.mult ?? 1,
                  },
                  qty,
                );
                setAdded(true);
                window.setTimeout(() => setAdded(false), 1600);
              }}
              className={`flex-1 rounded-full px-7 py-3.5 text-[0.95rem] font-bold transition ${
                out
                  ? "cursor-not-allowed bg-line text-ink-soft"
                  : added
                    ? "bg-clay text-white"
                    : "bg-deep text-ice hover:bg-ink"
              }`}
            >
              {out
                ? "ناموجود"
                : added
                  ? "به سبد اضافه شد"
                  : `افزودن به سبد · ${faInt(unitPrice * qty)} تومان`}
            </button>

          </div>

          <p className="mt-4 border-t border-line pt-4 text-[0.82rem] text-ink-soft">
            {product.origin ? `مبدأ: ${product.origin} · ` : ""}
            تحویل همان روز برای سفارش تا ساعت ۱۸ · بسته‌بندی روی یخ
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div className="rounded-xl border border-line p-4">
            <dt className="eyebrow">واحد فروش</dt>
            <dd className="mt-1 font-heading font-bold">{product.unit}</dd>
          </div>
          <div className="rounded-xl border border-line p-4">
            <dt className="eyebrow">دسته</dt>
            <dd className="mt-1 font-heading font-bold">{category?.name ?? "—"}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
