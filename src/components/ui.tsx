"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { money, pct, cn } from "@/lib/format";
import type { ProductCardData } from "@/lib/catalog";

export function Stars({ value, size = 12 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-[2px]" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = value >= i ? 1 : value > i - 1 ? value - (i - 1) : 0;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 12 12" aria-hidden>
            <defs>
              <linearGradient id={`s${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="#C8442A" />
                <stop offset={`${fill * 100}%`} stopColor="#CFC6B6" />
              </linearGradient>
            </defs>
            <path
              d="M6 0.6l1.7 3.5 3.8.5-2.8 2.7.7 3.8L6 9.4 2.6 11.1l.7-3.8L.5 4.6l3.8-.5z"
              fill={`url(#s${i}-${Math.round(fill * 100)})`}
            />
          </svg>
        );
      })}
    </span>
  );
}

export function Eyebrow({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "vermilion" | "paper" }) {
  const color = tone === "vermilion" ? "text-vermilion" : tone === "paper" ? "text-paper/80" : "text-muted";
  return <p className={cn("label", color)}>{children}</p>;
}

export function SectionHead({
  index,
  title,
  note,
  href,
  hrefLabel,
}: {
  index: string;
  title: string;
  note?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
      <div className="flex items-baseline gap-5">
        <span className="label text-vermilion">{index}</span>
        <h2 className="display text-3xl leading-none md:text-5xl">{title}</h2>
      </div>
      <div className="flex items-baseline gap-6">
        {note && <p className="hidden max-w-xs text-sm text-muted md:block">{note}</p>}
        {href && (
          <Link href={href} className="label-lg link-underline hover:text-vermilion">
            {hrefLabel ?? "View all"} →
          </Link>
        )}
      </div>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function WishlistButton({ productId, className }: { productId: number; className?: string }) {
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);

  const toggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    const next = !on;
    setOn(next);
    try {
      await fetch("/api/wishlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ productId, on: next }),
      });
      window.dispatchEvent(new Event("cart:changed"));
    } catch {
      setOn(!next);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Remove from wishlist" : "Save to wishlist"}
      className={cn(
        "grid h-9 w-9 place-items-center border border-rule bg-paper/90 transition hover:border-ink",
        className,
      )}
    >
      <Heart size={15} fill={on ? "#C8442A" : "none"} stroke={on ? "#C8442A" : "currentColor"} />
    </button>
  );
}

export function ProductCard({ product, delay = 0 }: { product: ProductCardData; delay?: number }) {
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  return (
    <Reveal delay={delay}>
      <article className="group">
        <Link href={`/product/${product.slug}`} className="relative block">
          <div className="relative aspect-[3/4] overflow-hidden bg-band">
            {product.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/0 via-ink/0 to-ink/0 transition group-hover:from-ink/10" />
            {product.stock === 0 && (
              <span className="absolute inset-0 grid place-items-center bg-paper/75">
                <span className="label border border-ink px-3 py-2">Sold out</span>
              </span>
            )}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-ink py-3 text-center label text-paper transition-transform duration-300 group-hover:translate-y-0">
              Select size
            </span>
          </div>
          <div className="absolute right-2 top-2">
            <WishlistButton productId={product.id} />
          </div>
          <div className="absolute left-0 top-2 flex flex-col items-start gap-1">
            {product.badge && (
              <span className="label bg-vermilion px-2 py-1.5 text-paper">{product.badge}</span>
            )}
            {off > 0 && (
              <span className="num label bg-ink px-2 py-1.5 text-paper">−{pct(off / 100)}</span>
            )}
          </div>
        </Link>

        <div className="mt-3 border-t border-rule pt-3">
          <div className="flex items-baseline justify-between gap-3">
            <Link href={`/product/${product.slug}`} className="text-[15px] font-medium leading-tight link-underline">
              {product.name}
            </Link>
            <span className="num shrink-0 text-[15px] font-medium">
              {money(product.price)}
              {product.compareAt && (
                <span className="ml-2 text-xs text-muted line-through">
                  {money(product.compareAt)}
                </span>
              )}
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-3">
            <span className="label text-muted">
              {product.line} · {product.colorName}
            </span>
            <span className="flex items-center gap-1.5">
              <Stars value={product.rating} />
              <span className="num text-[11px] text-muted">({product.reviewCount})</span>
            </span>
          </div>
          {product.sold7 > 0 && (
            <p className="num mt-2 text-[11px] text-vermilion">
              {product.sold7} sold in the last 7 days
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
