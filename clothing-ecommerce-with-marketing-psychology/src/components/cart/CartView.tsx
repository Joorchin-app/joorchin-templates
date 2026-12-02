"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Lock, ShieldCheck, RotateCcw } from "lucide-react";
import { money, cn } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD,
  GIFT_THRESHOLD,
  giftProgress,
  freeShippingProgress,
} from "@/lib/commerce";
import type { CartLine } from "@/lib/cart";
import type { ProductCardData } from "@/lib/catalog";
import { Eyebrow } from "@/components/ui";

export default function CartView({
  lines,
  subtotal,
  savings,
  holdSecondsLeft,
  cross,
}: {
  lines: CartLine[];
  subtotal: number;
  savings: number;
  holdSecondsLeft: number;
  cross: Array<{ card: ProductCardData; variantId: number }>;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<number | null>(null);
  const [hold, setHold] = useState(holdSecondsLeft);

  useEffect(() => {
    if (hold <= 0) return;
    const t = setInterval(() => setHold((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [hold <= 0]);

  const update = async (variantId: number, qty: number) => {
    setBusy(variantId);
    try {
      await fetch("/api/cart", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ variantId, qty }),
      });
      window.dispatchEvent(new Event("cart:changed"));
      router.refresh();
    } finally {
      setBusy(null);
    }
  };

  const add = async (variantId: number) => {
    setBusy(variantId);
    try {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ variantId, qty: 1 }),
      });
      window.dispatchEvent(new Event("cart:changed"));
      router.refresh();
    } finally {
      setBusy(null);
    }
  };

  const ship = freeShippingProgress(subtotal);
  const gift = giftProgress(subtotal);
  const mmss = `${String(Math.floor(hold / 60)).padStart(2, "0")}:${String(hold % 60).padStart(2, "0")}`;

  if (!lines.length) {
    return (
      <div className="border border-ink px-6 py-20 text-center">
        <p className="label text-vermilion">Bag — 0 items</p>
        <p className="display mt-4 text-4xl">Your bag is empty.</p>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Nothing held, nothing lost. The index has seven pieces in stock this season — start with
          the overcoat, everyone does.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-ink">
            Open the index
          </Link>
          <Link href="/product/ashgrove-double-face-overcoat" className="btn-outline">
            See the Ashgrove Overcoat
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
      <div>
        {/* hold stub */}
        <div className="relative mb-6 flex items-center justify-between border border-dashed border-ink/50 bg-band px-4 py-3">
          <span className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-paper" />
          <span className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-paper" />
          <p className="label text-muted">
            {hold === 0 ? "Hold expired — sizes may be released" : "Sizes held for"}
          </p>
          {hold === 0 ? (
            <button
              onClick={() => setHold(600)}
              className="label text-vermilion underline underline-offset-4"
            >
              Re-hold
            </button>
          ) : (
            <p className="num text-lg font-semibold">{mmss}</p>
          )}
        </div>

        <ul className="border-t border-ink">
          <AnimatePresence initial={false}>
            {lines.map((l) => (
              <motion.li
                key={l.variantId}
                layout
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-[88px_1fr] gap-4 border-b border-rule py-5 md:grid-cols-[110px_1fr]"
              >
                <Link href={`/product/${l.slug}`} className="block aspect-[3/4] overflow-hidden bg-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt={l.name} className="h-full w-full object-cover" />
                </Link>

                <div className="flex flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/product/${l.slug}`}
                        className="text-base font-medium leading-tight link-underline"
                      >
                        {l.name}
                      </Link>
                      <p className="label mt-1.5 text-muted">
                        {l.colorName} · Size {l.size} · {l.sku}
                      </p>
                      <p className="num mt-1 text-xs text-forest">
                        {l.stock <= 3 ? `Only ${l.stock} left in this size` : "In stock — ships in 24h"}
                      </p>
                    </div>
                    <p className="num shrink-0 text-base font-medium">
                      {money(l.total)}
                      {l.compareAt && (
                        <span className="ml-2 text-xs text-muted line-through">
                          {money(l.compareAt * l.qty)}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center border border-rule">
                      <button
                        onClick={() => update(l.variantId, l.qty - 1)}
                        className="h-9 w-9 text-sm hover:bg-band"
                        aria-label="Decrease"
                      >
                        −
                      </button>
                      <span className="num w-8 text-center text-sm">{l.qty}</span>
                      <button
                        onClick={() => update(l.variantId, Math.min(l.stock, l.qty + 1))}
                        disabled={l.qty >= l.stock || busy === l.variantId}
                        className="h-9 w-9 text-sm hover:bg-band disabled:opacity-40"
                        aria-label="Increase"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => update(l.variantId, 0)}
                      className="label flex items-center gap-1.5 text-muted hover:text-vermilion"
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* cross-sell */}
        {cross.length > 0 && (
          <div className="mt-10">
            <div className="flex items-baseline justify-between border-b border-ink pb-3">
              <p className="label-lg">Add before you go</p>
              <p className="label text-muted">Ships with your order</p>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-4 md:grid-cols-4">
              {cross.map(({ card, variantId }) => (
                <div key={card.id}>
                  <Link href={`/product/${card.slug}`} className="block">
                    <div className="aspect-[3/4] overflow-hidden bg-band">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={card.image} alt={card.name} className="h-full w-full object-cover" />
                    </div>
                    <p className="mt-2 text-xs leading-tight">{card.name}</p>
                    <p className="num text-xs text-muted">{money(card.price)}</p>
                  </Link>
                  <button
                    onClick={() => add(variantId)}
                    disabled={busy === variantId}
                    className="label mt-2 w-full border border-rule py-1.5 transition hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {busy === variantId ? "…" : "Add"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="border border-ink bg-band p-5 md:p-6">
          <p className="label-lg border-b border-dashed border-ink/40 pb-3">Order summary</p>

          <div className="mt-4 space-y-3">
            <div>
              <div className="flex items-baseline justify-between text-sm">
                <span>{ship.label}</span>
                <span className="num text-muted">{ship.percent}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full bg-deep">
                <div
                  className={cn("h-full transition-all duration-700", ship.unlocked ? "bg-forest" : "bg-ink")}
                  style={{ width: `${ship.percent}%` }}
                />
              </div>
              {ship.remaining > 0 && (
                <p className="num mt-1 text-xs text-vermilion">
                  {money(ship.remaining)} away — or pay {money(800)} flat-rate shipping
                </p>
              )}
            </div>

            <div>
              <div className="flex items-baseline justify-between text-sm">
                <span>{gift.label}</span>
                <span className="num text-muted">{gift.percent}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full bg-deep">
                <div
                  className="h-full bg-vermilion transition-all duration-700"
                  style={{ width: `${gift.percent}%` }}
                />
              </div>
            </div>
          </div>

          <dl className="num mt-5 space-y-2 border-t border-rule pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-vermilion">
                <dt>Marked down</dt>
                <dd>−{money(savings)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className="text-muted">{ship.unlocked ? "Free" : "Calculated at checkout"}</dd>
            </div>
            <div className="flex justify-between border-t border-rule pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd>{money(subtotal)}</dd>
            </div>
          </dl>

          <Link href="/checkout" className="btn-ink mt-5 w-full">
            <Lock size={14} /> Secure checkout
          </Link>

          <p className="num mt-3 text-center text-xs text-muted">
            or 4 × {money(Math.round(subtotal / 4), true)} interest-free
          </p>

          <ul className="mt-5 space-y-2 border-t border-rule pt-4">
            {[
              [RotateCcw, "Free 30-day returns, prepaid label"],
              [ShieldCheck, "Encrypted payment · we never store cards"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Lock;
              return (
                <li key={label as string} className="flex items-center gap-2 text-[11px] text-muted">
                  <I size={13} className="text-forest" />
                  {label as string}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-5 border border-rule p-4">
          <Eyebrow>Why people add one more thing</Eyebrow>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Clients who add {money(FREE_SHIPPING_THRESHOLD - subtotal > 0 ? 18500 : 0)} of knitwear
            to an overcoat order return it 40% less often — the coat has something to work with.
          </p>
        </div>
      </aside>
    </div>
  );
}
