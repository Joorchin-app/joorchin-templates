"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Stars from "@/components/stars";
import { useCart } from "@/components/cart-provider";
import {
  conditionLabel,
  discountPercent,
  formatMoney,
  formatNumber,
  stockLabel,
  toFa,
} from "@/lib/format";

export type PartCardData = {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  priceCents: number;
  compareAtCents: number | null;
  rating: number;
  reviewCount: number;
  stock: number;
  partCondition: string;
  warrantyMonths: number;
  isDeal: boolean;
  isFeatured: boolean;
  categoryName: string;
  categoryIcon: string;
  imageUrl: string;
  brandName: string;
};

export default function PartCard({ part }: { part: PartCardData }) {
  const { addItem } = useCart();
  const [busy, setBusy] = useState(false);
  const discount = discountPercent(part.priceCents, part.compareAtCents);

  async function onAdd() {
    setBusy(true);
    await addItem(part.id, 1, part.name);
    setBusy(false);
  }

  return (
    <article className="group card relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:ring-white/15">
      <div className="absolute start-3 top-3 z-10 flex flex-col items-start gap-1.5">
        {discount ? (
          <span className="chip bg-accent text-white">{toFa(discount)}٪ تخفیف</span>
        ) : null}
        {part.isFeatured ? <span className="chip bg-white/90 text-ink">انتخاب برتر</span> : null}
        {part.partCondition === "oem" ? <span className="chip bg-surface-3 text-zinc-200">اصل OE</span> : null}
      </div>

      <Link
        href={`/parts/${part.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-2"
      >
        <Image
          src={part.imageUrl}
          alt={part.name}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 320px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span className="chip absolute bottom-3 start-3 bg-ink/70 text-zinc-200 backdrop-blur">
          {part.categoryIcon} {part.categoryName}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <p className="kicker">
          <span dir="ltr">{part.brandName}</span>
        </p>
        <Link
          href={`/parts/${part.slug}`}
          className="mt-1 line-clamp-2 text-[15px] font-semibold leading-loose text-white transition group-hover:text-accent-soft"
        >
          {part.name}
        </Link>

        <div className="mt-2 flex items-center gap-2">
          <Stars rating={part.rating} />
          <span className="mono text-[11px] text-zinc-500">
            {toFa(part.rating)} · {formatNumber(part.reviewCount)} نظر
          </span>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-zinc-500">
          <div>
            <dt className="sr-only">وضعیت</dt>
            <dd>{conditionLabel(part.partCondition)}</dd>
          </div>
          <div className="justify-self-end">
            <dt className="sr-only">ضمانت</dt>
            <dd className="mono">{part.warrantyMonths} ماه ضمانت</dd>
          </div>
        </dl>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            {part.compareAtCents ? (
              <p className="mono text-xs text-zinc-600 line-through">
                {formatMoney(part.compareAtCents)}
              </p>
            ) : null}
            <p className="mono text-xl font-bold text-white">{formatMoney(part.priceCents)}</p>
          </div>
          <p
            className={`mono text-[10px] font-semibold ${
              part.stock === 0 ? "text-accent" : part.stock <= 12 ? "text-amber-glow" : "text-mint"
            }`}
          >
            {stockLabel(part.stock)}
          </p>
        </div>

        <button
          type="button"
          onClick={onAdd}
          disabled={busy}
          className="btn-dark btn-wide mt-4 h-11 text-[13px]"
        >
          {busy ? "در حال افزودن…" : "افزودن به سبد"}
        </button>
      </div>
    </article>
  );
}
