"use client";

import Link from "next/link";
import { useState } from "react";
import { money } from "@/lib/format";
import { Stars } from "@/components/ui";
import type { ProductCardData } from "@/lib/catalog";

export default function IndexList({ items }: { items: ProductCardData[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <ol className="border-t border-ink">
        {items.map((p, i) => (
          <li key={p.id} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <Link
              href={`/product/${p.slug}`}
              className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-b border-rule py-5 transition-colors hover:bg-band/70 md:grid-cols-[3rem_1.6fr_1fr_auto] md:py-6"
            >
              <span className="num label text-muted group-hover:text-vermilion">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="display block text-xl leading-tight md:text-2xl">{p.name}</span>
                <span className="label mt-1 block text-muted md:hidden">{p.line}</span>
              </span>
              <span className="hidden items-center gap-4 md:flex">
                <span className="label text-muted">{p.line}</span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2.5 w-2.5 border border-ink/20"
                    style={{ background: p.colorHex }}
                  />
                  <span className="label text-muted">{p.colorName}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Stars value={p.rating} />
                  <span className="num text-[11px] text-muted">{p.reviewCount}</span>
                </span>
              </span>
              <span className="num flex items-baseline gap-2 text-right">
                {p.compareAt && (
                  <span className="text-xs text-muted line-through">{money(p.compareAt)}</span>
                )}
                <span className="text-base font-medium md:text-lg">{money(p.price)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[3/4] overflow-hidden bg-band">
            {current?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={current.slug}
                src={current.image}
                alt={current.name}
                className="h-full w-full object-cover"
              />
            )}
            <span className="absolute bottom-0 left-0 bg-ink px-3 py-2 label text-paper">
              {current?.badge ?? current?.line}
            </span>
          </div>
          <div className="mt-3 border-t border-rule pt-3">
            <p className="text-sm leading-relaxed text-muted">
              Hover the index — every piece is photographed as it ships, in daylight, on the same
              wall.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
