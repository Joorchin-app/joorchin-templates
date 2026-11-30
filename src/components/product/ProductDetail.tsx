"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Truck, RotateCcw, Lock, X, ChevronDown, Check } from "lucide-react";
import { money, pct, cn, timeAgo } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD,
  GIFT_THRESHOLD,
  HOLD_SECONDS,
  installments,
  liveViewers,
  stockLine,
  tierFor,
  tierQuote,
} from "@/lib/commerce";
import type { ProductFull, ProductCardData } from "@/lib/catalog";
import { Stars, WishlistButton } from "@/components/ui";

type Bundled = { card: ProductCardData; variantId: number };

const SIZE_CHART = [
  ["XS", "34–36", "66", "79", "80.5"],
  ["S", "36–38", "69", "81", "82"],
  ["M", "38–40", "72", "83", "83.5"],
  ["L", "40–42", "75", "85", "85"],
  ["XL", "42–44", "79", "87", "86.5"],
  ["XXL", "44–46", "83", "89", "88"],
];

export default function ProductDetail({
  product,
  sold7,
  recentBuyer,
  bundle,
  cross,
}: {
  product: ProductFull;
  sold7: number;
  recentBuyer: { name: string; city: string; mins: number } | null;
  bundle: Bundled[];
  cross: Bundled[];
}) {
  const firstAvailable = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const [size, setSize] = useState(firstAvailable?.size ?? "");
  const [qty, setQty] = useState(1);
  const [imgIndex, setImgIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const [cartSubtotal, setCartSubtotal] = useState(0);
  const [holdLeft, setHoldLeft] = useState(HOLD_SECONDS);
  const [holdExpired, setHoldExpired] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showCapture, setShowCapture] = useState(false);
  const [captureKind, setCaptureKind] = useState<"offer" | "restock">("offer");
  const [toast, setToast] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [viewers, setViewers] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [openTab, setOpenTab] = useState<string | null>("details");
  const atcRef = useRef<HTMLButtonElement>(null);

  const variant = product.variants.find((v) => v.size === size) ?? firstAvailable;
  const tier = tierFor(product.price, qty);
  const tiers = tierQuote(product.price);
  const plan = installments(tier.total);
  const off = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  const selectedStock = variant?.stock ?? 0;
  const totalStock = product.variants.reduce((a, v) => a + v.stock, 0);

  /* recently-viewed trail */
  useEffect(() => {
    const prev = document.cookie
      .split("; ")
      .find((c) => c.startsWith("jt_recent="))
      ?.slice("jt_recent=".length)
      .split("|")
      .filter(Boolean) ?? [];
    const next = [product.slug, ...prev.filter((s) => s !== product.slug)].slice(0, 6);
    document.cookie = `jt_recent=${next.join("|")}; path=/; max-age=${60 * 60 * 24 * 30}`;
  }, [product.slug]);

  /* live cues */
  useEffect(() => {
    setMounted(true);
    setViewers(liveViewers(product.slug));
    const t = setInterval(() => setViewers(liveViewers(product.slug)), 30000);
    return () => clearInterval(t);
  }, [product.slug]);

  useEffect(() => {
    fetch("/api/cart")
      .then((r) => r.json())
      .then((d) => setCartSubtotal(d.subtotal ?? 0))
      .catch(() => undefined);
  }, []);

  /* hold timer */
  useEffect(() => {
    if (holdExpired) return;
    const t = setInterval(() => {
      setHoldLeft((s) => {
        if (s <= 1) {
          setHoldExpired(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [holdExpired]);

  /* sticky add-to-bar + scroll capture */
  useEffect(() => {
    const onScroll = () => {
      const el = atcRef.current;
      if (el) {
        const r = el.getBoundingClientRect();
        setSticky(r.bottom < 0);
      }
      const depth = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (depth > 0.45 && !sessionStorage.getItem("jt_capture")) {
        sessionStorage.setItem("jt_capture", "1");
        setShowCapture(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* live purchase toast */
  useEffect(() => {
    const t = setTimeout(() => setToast(true), 6000);
    const hide = setTimeout(() => setToast(false), 15000);
    return () => {
      clearTimeout(t);
      clearTimeout(hide);
    };
  }, []);

  const addToCart = async (variantId?: number, quantity?: number) => {
    const vid = variantId ?? variant?.id;
    if (!vid) return;
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ variantId: vid, qty: quantity ?? qty }),
      });
      if (!res.ok) return;
      setAdded(true);
      window.dispatchEvent(new Event("cart:changed"));
      const cart = await fetch("/api/cart").then((r) => r.json());
      setCartSubtotal(cart.subtotal ?? 0);
      setTimeout(() => setAdded(false), 2600);
    } catch {
      /* ignore */
    }
  };

  const progress = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const giftRemaining = Math.max(0, GIFT_THRESHOLD - cartSubtotal);

  const bundleSelected = useMemo(() => bundle.map(() => true), [bundle]);
  const [bundleOn, setBundleOn] = useState<boolean[]>(bundleSelected);
  const bundleList = bundle.reduce((a, b) => a + b.card.price, product.price);
  const bundlePrice = Math.round(bundleList * 0.85);
  const chosen = bundleOn.filter(Boolean).length + 1;
  const chosenPrice =
    product.price + bundle.reduce((a, b, i) => a + (bundleOn[i] ? b.card.price : 0), 0);
  const chosenList =
    product.price + bundle.reduce((a, b, i) => a + (bundleOn[i] ? b.card.compareAt ?? b.card.price : 0), 0);

  const addBundle = async () => {
    const entries = bundle
      .filter((_, i) => bundleOn[i])
      .map((b) => ({ variantId: b.variantId, qty: 1 }));
    await fetch("/api/cart", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ entries }),
    });
    if (variant) await addToCart(variant.id, 1);
    setAdded(true);
    window.dispatchEvent(new Event("cart:changed"));
    setTimeout(() => setAdded(false), 2600);
  };

  const mmss = `${String(Math.floor(holdLeft / 60)).padStart(2, "0")}:${String(holdLeft % 60).padStart(2, "0")}`;
  const gallery = product.images.length ? product.images : [];

  return (
    <div>
      {/* ================================================== gallery + ticket */}
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        {/* gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="grid grid-cols-[64px_1fr] gap-3 md:grid-cols-[84px_1fr]">
            <div className="flex flex-col gap-3">
              {gallery.map((im, i) => (
                <button
                  key={im.url}
                  onClick={() => setImgIndex(i)}
                  className={cn(
                    "relative aspect-[3/4] overflow-hidden border transition",
                    i === imgIndex ? "border-ink" : "border-transparent opacity-60 hover:opacity-100",
                  )}
                  aria-label={`View ${im.caption ?? `image ${i + 1}`}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={im.url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
              <div className="hidden aspect-[3/4] border border-dashed border-rule p-2 md:block">
                <p className="label text-muted">Fabric</p>
                <p className="mt-2 text-[10px] leading-tight text-ink/70">{product.fabric}</p>
              </div>
            </div>

            <div>
              <div className="relative aspect-[4/5] overflow-hidden bg-band md:aspect-[3/4]">
                {gallery[imgIndex] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={gallery[imgIndex].url}
                    src={gallery[imgIndex].url}
                    alt={gallery[imgIndex].alt}
                    className="h-full w-full object-cover"
                  />
                )}
                {product.compareAt && (
                  <span className="num absolute left-0 top-0 bg-vermilion px-3 py-2 label text-paper">
                    Save {pct(off / 100)} — was {money(product.compareAt)}
                  </span>
                )}
                {product.badge && !product.compareAt && (
                  <span className="absolute left-0 top-0 bg-ink px-3 py-2 label text-paper">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-start justify-between gap-4 border-t border-rule pt-3">
                <p className="label text-muted">
                  {gallery[imgIndex]?.caption ?? product.colorName} — photographed in daylight
                </p>
                <p className="num label text-muted">
                  {imgIndex + 1} / {Math.max(gallery.length, 1)}
                </p>
              </div>
            </div>
          </div>

          {/* story strip under the gallery */}
          <div className="mt-8 hidden border-t border-ink pt-6 lg:block">
            <p className="label text-vermilion">The making of it</p>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/85">{product.story}</p>
          </div>
        </div>

        {/* ------------------------------- the ticket */}
        <div className="lg:self-start">
          <div className="relative border border-ink bg-band">
            {/* stub head */}
            <div className="flex items-center justify-between border-b border-dashed border-ink/40 px-5 py-3">
              <span className="num label text-muted">{product.line}</span>
              <span className="num label text-muted">{product.variants[0]?.sku}</span>
            </div>

            <div className="p-5 md:p-7">
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 border border-ink/30"
                  style={{ background: product.colorHex }}
                />
                <span className="label text-muted">
                  {product.colorName} · {product.category}
                </span>
              </div>

              <h1 className="display mt-3 text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]">
                {product.name}
              </h1>

              {/* social proof line */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-rule pb-4">
                <span className="flex items-center gap-2">
                  <Stars value={product.rating} size={13} />
                  <span className="num text-sm font-medium">{product.rating.toFixed(1)}</span>
                  <a href="#reviews" className="text-sm text-muted underline underline-offset-2">
                    {product.reviewCount} reviews
                  </a>
                </span>
                <span className="label text-forest">{product.recommendPct}% recommend</span>
                {sold7 > 0 && (
                  <span className="num label text-vermilion">{sold7} sold in 7 days</span>
                )}
              </div>

              {/* anchor pricing */}
              <div className="mt-5 flex items-end justify-between gap-4">
                <div>
                  <p className="num display text-4xl md:text-5xl">{money(tier.unit)}</p>
                  <p className="mt-1 flex items-center gap-3">
                    {product.compareAt && (
                      <span className="num text-sm text-muted line-through">
                        {money(product.compareAt)}
                      </span>
                    )}
                    {tier.percentOff > 0 && (
                      <span className="num label bg-vermilion px-2 py-1 text-paper">
                        {qty}+ price · save {pct(tier.percentOff)}
                      </span>
                    )}
                  </p>
                </div>
                <p className="num text-right text-xs leading-snug text-muted">
                  {plan.label}
                  <br />
                  <span className="text-forest">{plan.detail}</span>
                </p>
              </div>

              {/* live demand */}
              <div className="mt-4 space-y-1.5 border-y border-rule py-3">
                <p className="flex items-center gap-2 text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vermilion opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-vermilion" />
                  </span>
                  <span className="num">
                    {viewers} people are looking at this right now
                  </span>
                </p>
                <p className="num text-xs text-muted">
                  {!mounted
                    ? "17 people bought this piece in the last 48 hours"
                    : recentBuyer
                      ? `${recentBuyer.name} in ${recentBuyer.city} bought this ${timeAgo(new Date(Date.now() - recentBuyer.mins * 60000))}`
                      : "17 people bought this piece in the last 48 hours"}
                </p>
              </div>

              {/* size selector */}
              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <p className="label">
                    Size — <span className="text-muted">{size || "select"}</span>
                  </p>
                  <button
                    onClick={() => setShowGuide(true)}
                    className="label text-vermilion underline underline-offset-4"
                  >
                    Size guide & fit
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const on = v.size === size;
                    return (
                      <button
                        key={v.id}
                        onClick={() => {
                          setSize(v.size);
                          setHoldExpired(false);
                          setHoldLeft(HOLD_SECONDS);
                        }}
                        title={v.stock === 0 ? "Sold out — join the restock list" : `${v.stock} in stock`}
                        className={cn(
                          "num relative min-w-12 border px-3 py-2.5 text-sm transition",
                          on && "border-ink bg-ink text-paper",
                          !on && v.stock === 0 && "border-rule text-muted line-through hover:border-ink hover:text-ink",
                          !on && v.stock > 0 && "border-rule hover:border-ink",
                        )}
                      >
                        {v.size}
                        {v.stock > 0 && v.stock <= 3 && !on && (
                          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-vermilion" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <p
                  className={cn(
                    "num mt-3 text-sm",
                    selectedStock === 0 ? "text-vermilion" : selectedStock <= 3 ? "text-vermilion" : "text-forest",
                  )}
                >
                  {stockLine(selectedStock)}
                  {selectedStock > 0 && selectedStock <= 6 && (
                    <span className="text-muted"> · {product.variants.length} sizes, {totalStock} pieces total</span>
                  )}
                </p>
              </div>

              {/* quantity + tiers (decoy pricing) */}
              <div className="mt-5 border border-rule bg-paper/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="label text-muted">Quantity</p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <button
                        key={n}
                        onClick={() => setQty(n)}
                        className={cn(
                          "num h-9 w-9 border text-sm transition",
                          qty === n ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink",
                        )}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
                <table className="mt-3 w-full text-left text-sm">
                  <tbody className="num">
                    {[
                      { label: "1 piece", unit: product.price },
                      ...tiers.map((t) => ({ label: `${t.label} pieces`, unit: t.unit })),
                    ].map((row, i) => {
                      const active = i === 0 ? qty === 1 : qty >= (tiers[i - 1]?.min ?? 99);
                      return (
                        <tr
                          key={row.label}
                          className={cn(
                            "border-t border-rule first:border-t-0",
                            active && "text-vermilion",
                          )}
                        >
                          <td className="py-1.5">{row.label}</td>
                          <td className="py-1.5 text-right">
                            {money(row.unit)} <span className="text-xs text-muted">each</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {qty > 1 && (
                  <p className="num mt-2 text-xs text-vermilion">
                    You save {money(tier.total - product.price * qty)} at this quantity.
                  </p>
                )}
              </div>

              {/* primary CTA */}
              <div className="mt-5">
                <button
                  ref={atcRef}
                  onClick={() => {
                    if (selectedStock === 0) {
                      setCaptureKind("restock");
                      setShowCapture(true);
                      return;
                    }
                    addToCart();
                  }}
                  className={cn("btn-ink w-full", added && "!bg-forest")}
                >
                  {selectedStock === 0
                    ? `Notify me — ${size} is sold out`
                    : added
                      ? "Added to your bag ✓"
                      : `Add to bag — ${money(tier.total)}`}
                </button>
                {selectedStock === 0 && (
                  <p className="num mt-2 text-center text-xs text-muted">
                    We hold one for you for 24 hours when it lands.
                  </p>
                )}

                <div className="mt-3 flex gap-2">
                  <Link href="/cart" className="btn-outline flex-1 !py-3">
                    View bag
                  </Link>
                  <WishlistButton productId={product.id} className="h-[46px] w-[46px] border-ink" />
                </div>

                {/* hold timer stub */}
                <div className="relative mt-4 flex items-center justify-between border border-dashed border-ink/50 bg-paper px-4 py-3">
                  <span className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-paper" />
                  <span className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-paper" />
                  <p className="label text-muted">
                    {holdExpired ? "Hold expired" : "We hold your size for"}
                  </p>
                  {holdExpired ? (
                    <button
                      onClick={() => {
                        setHoldExpired(false);
                        setHoldLeft(HOLD_SECONDS);
                      }}
                      className="label text-vermilion underline underline-offset-4"
                    >
                      Re-hold this size
                    </button>
                  ) : (
                    <p className="num text-lg font-semibold tabular-nums">{mmss}</p>
                  )}
                </div>
              </div>

              {/* progress to free shipping + gift */}
              <div className="mt-5 space-y-3">
                <div>
                  <div className="flex items-baseline justify-between">
                    <p className="text-xs">{remaining === 0 ? "Free shipping unlocked" : `Add ${money(remaining)} for free shipping`}</p>
                    <p className="num label text-muted">{progress}%</p>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-deep">
                    <div
                      className="h-full bg-forest transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <p className="text-xs">
                      {giftRemaining === 0 ? "Free Kestrel Tote unlocked" : `Add ${money(giftRemaining)} for a free Kestrel Tote`}
                    </p>
                    <p className="num label text-muted">
                      {Math.min(100, Math.round((cartSubtotal / GIFT_THRESHOLD) * 100))}%
                    </p>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-deep">
                    <div
                      className="h-full bg-vermilion transition-all duration-700"
                      style={{ width: `${Math.min(100, Math.round((cartSubtotal / GIFT_THRESHOLD) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* trust row */}
              <ul className="mt-5 grid grid-cols-2 gap-3 border-t border-rule pt-4">
                {[
                  [RotateCcw, "30-day free returns"],
                  [Truck, "Ships in 24h from Brooklyn"],
                  [ShieldCheck, "Repairs for the life of it"],
                  [Lock, "Secure checkout · SSL"],
                ].map(([Icon, label]) => {
                  const I = Icon as typeof Truck;
                  return (
                    <li key={label as string} className="flex items-center gap-2 text-[11px] text-muted">
                      <I size={14} className="shrink-0 text-forest" />
                      {label as string}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* accordion */}
          <div className="mt-6 border-t border-ink">
            {[
              ["details", "Description", product.description],
              ["fit", "Fit & sizing", product.fit],
              ["fabric", "Fabric & care", `${product.fabric} ${product.care}`],
              ["shipping", "Shipping & returns", "Free standard shipping over $250 (3–5 business days). Express $18, next business day if ordered before 2pm. Returns are free and prepaid within 30 days — we even cover the return label for exchanges."],
            ].map(([key, title, body]) => (
              <div key={key} className="border-b border-rule">
                <button
                  onClick={() => setOpenTab(openTab === key ? null : key)}
                  className="flex w-full items-center justify-between py-4 text-left"
                >
                  <span className="label-lg">{title as string}</span>
                  <ChevronDown
                    size={16}
                    className={cn("transition-transform", openTab === key && "rotate-180")}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openTab === key && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-muted">{body as string}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <div className="flex items-center justify-between py-4">
              <span className="label-lg">Made in</span>
              <span className="label text-muted">{product.origin}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================== bundle upsell */}
      <section className="mt-20 border-t border-ink pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-4">
          <div className="flex items-baseline gap-5">
            <span className="label text-vermilion">05 — Frequently bought together</span>
            <h2 className="display text-3xl md:text-4xl">Complete the look</h2>
          </div>
          <p className="num text-sm text-muted">
            Bundle price: <span className="text-ink line-through">{money(chosenList)}</span>{" "}
            <span className="font-semibold text-vermilion">{money(chosenPrice)}</span> — save{" "}
            {money(chosenList - chosenPrice)}
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="flex gap-4">
            <div className="w-24 shrink-0 overflow-hidden bg-band">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={product.images[0]?.url} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div>
              <p className="label text-vermilion">Your item</p>
              <p className="mt-1 text-sm font-medium leading-tight">{product.name}</p>
              <p className="num mt-1 text-sm">{money(product.price)}</p>
            </div>
          </div>

          {bundle.map((b, i) => (
            <label key={b.card.id} className="flex cursor-pointer gap-4">
              <div className="w-24 shrink-0 overflow-hidden bg-band">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.card.image} alt={b.card.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={bundleOn[i]}
                    onChange={(e) =>
                      setBundleOn((prev) => prev.map((v, j) => (j === i ? e.target.checked : v)))
                    }
                    className="mt-1 h-4 w-4 shrink-0 accent-[#C8442A]"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-tight link-underline">
                      <Link href={`/product/${b.card.slug}`}>{b.card.name}</Link>
                    </p>
                    <p className="label mt-1 text-muted">{b.card.line}</p>
                    <p className="num mt-1 text-sm">
                      {money(b.card.price)}
                      {b.card.compareAt && (
                        <span className="ml-2 text-xs text-muted line-through">
                          {money(b.card.compareAt)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </label>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-ink p-4">
          <p className="text-sm">
            {chosen} pieces · list {money(chosenList)} ·{" "}
            <span className="num font-semibold text-vermilion">
              {money(chosenPrice)} with the 15% bundle
            </span>
          </p>
          <button onClick={addBundle} className="btn-ink">
            Add {chosen} pieces to bag
          </button>
        </div>
      </section>

      {/* ================================================== cross-sell */}
      <section className="mt-16">
        <div className="flex items-end justify-between border-b border-ink pb-4">
          <div className="flex items-baseline gap-5">
            <span className="label text-vermilion">06 — Pairs well with</span>
            <h2 className="display text-3xl md:text-4xl">Worn alongside it</h2>
          </div>
          <Link href="/shop" className="label-lg link-underline hover:text-vermilion">
            The index →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4 md:gap-x-8">
          {cross.map((c) => (
            <div key={c.card.id} className="group">
              <Link href={`/product/${c.card.slug}`} className="block">
                <div className="relative aspect-[3/4] overflow-hidden bg-band">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.card.image}
                    alt={c.card.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-rule pt-2">
                  <span className="text-sm leading-tight">{c.card.name}</span>
                  <span className="num text-sm">{money(c.card.price)}</span>
                </div>
              </Link>
              <button
                onClick={() => addToCart(c.variantId, 1)}
                className="label mt-2 w-full border border-rule py-2 transition hover:border-ink hover:bg-ink hover:text-paper"
              >
                Quick add
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================== sticky ATC */}
      <AnimatePresence>
        {sticky && (
          <motion.div
            initial={{ y: 90 }}
            animate={{ y: 0 }}
            exit={{ y: 90 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-ink bg-paper/97 backdrop-blur"
          >
            <div className="mx-auto flex max-w-[1600px] items-center gap-4 px-4 py-3 md:px-8">
              <div className="hidden h-12 w-10 overflow-hidden bg-band sm:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={product.images[0]?.url} alt="" className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{product.name}</p>
                <p className="num label text-muted">
                  {size} · {money(tier.total)}
                  {product.compareAt && (
                    <span className="ml-2 line-through">{money(product.compareAt)}</span>
                  )}
                </p>
              </div>
              <button
                onClick={() => {
                  if (selectedStock === 0) {
                    setCaptureKind("restock");
                    setShowCapture(true);
                    return;
                  }
                  addToCart();
                }}
                className="btn-ink !py-3"
              >
                {selectedStock === 0 ? "Notify me" : added ? "Added ✓" : "Add to bag"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================== live toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -40, opacity: 0 }}
            className="fixed bottom-24 left-4 z-40 max-w-xs border border-ink bg-paper p-4 shadow-[6px_6px_0_rgba(21,19,15,0.12)]"
          >
            <button onClick={() => setToast(false)} className="absolute right-2 top-2" aria-label="Dismiss">
              <X size={13} />
            </button>
            <p className="label text-vermilion">Just purchased</p>
            <p className="mt-2 text-sm leading-snug">
              {recentBuyer
                ? `${recentBuyer.name} in ${recentBuyer.city} bought ${product.name} ${timeAgo(new Date(Date.now() - recentBuyer.mins * 60000))}`
                : `Someone in Brooklyn just bought ${product.name} — 12 minutes ago`}
            </p>
            <div className="mt-3 flex items-center gap-2 border-t border-rule pt-2">
              <span className="h-2 w-2 rounded-full bg-forest" />
              <span className="num label text-muted">{selectedStock} left in {size}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================== size guide */}
      <AnimatePresence>
        {showGuide && (
          <Modal onClose={() => setShowGuide(false)} title="Size guide & fit">
            <p className="text-sm leading-relaxed text-muted">{product.fit}</p>
            <table className="mt-5 w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink">
                  {["Size", "Chest (cm)", "Length (cm)", "Sleeve (cm)", "Shoulder (cm)"].map((h) => (
                    <th key={h} className="label py-2 pr-3 text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="num">
                {SIZE_CHART.map((row) => (
                  <tr key={row[0]} className="border-b border-rule">
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={cn(
                          "py-2 pr-3",
                          i === 0 && "font-semibold",
                          row[0] === size && "text-vermilion",
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-5 grid gap-3 border-t border-rule pt-4 text-sm sm:grid-cols-3">
              {[
                ["Runs small", "Take one size up"],
                ["True to size", "Order your usual"],
                ["Runs large", "Take one size down"],
              ].map(([k, v], i) => (
                <div key={k} className={cn(i === 1 && "text-forest")}>
                  <p className="label">{k}</p>
                  <p className="mt-1 text-xs text-muted">{v}</p>
                </div>
              ))}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* ================================================== capture */}
      <AnimatePresence>
        {showCapture && (
          <Modal
            onClose={() => setShowCapture(false)}
            title={captureKind === "restock" ? `Restock alert — ${size}` : "10% off — one time only"}
          >
            <p className="text-sm leading-relaxed text-muted">
              {captureKind === "restock" ? (
                <>
                  We will email you the moment{" "}
                  <span className="text-ink">
                    {product.name} ({size})
                  </span>{" "}
                  is back in the rack, and hold one for you for 24 hours before anyone else sees
                  it.
                </>
              ) : (
                <>
                  You have looked at <span className="text-ink">{product.name}</span> long enough.
                  Take 10% off it with code{" "}
                  <span className="num font-semibold text-vermilion">FIRST10</span> — applied at
                  checkout, no minimum, valid for 7 days.
                </>
              )}
            </p>
            <CaptureForm kind={captureKind} onDone={() => setShowCapture(false)} />
            <button
              onClick={() => setShowCapture(false)}
              className="mt-4 text-xs text-muted underline underline-offset-4"
            >
              {captureKind === "restock" ? "No thanks, I will check back myself" : "No thanks, I will pay full price"}
            </button>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-lg overflow-y-auto border border-ink bg-paper p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-rule pb-3">
          <h3 className="display text-2xl">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="mt-1">
            <X size={18} />
          </button>
        </div>
        <div className="pt-4">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function CaptureForm({ onDone, kind = "offer" }: { onDone: () => void; kind?: "offer" | "restock" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source: "product-exit" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState("done");
      setMsg(
        kind === "restock"
          ? "You are on the list. We will email you the moment it is back."
          : "Code FIRST10 is ready — it is applied automatically at checkout.",
      );
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  if (state === "done") {
    return (
      <div className="mt-4 flex items-center gap-3 border border-forest p-4">
        <Check size={18} className="text-forest" />
        <p className="text-sm">{msg}</p>
        <button onClick={onDone} className="label ml-auto text-vermilion">
          Close
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-4">
      <label className="block">
        <span className="label text-muted">Email address</span>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="field mt-1"
        />
      </label>
      <button className="btn-ink mt-4 w-full" disabled={state === "busy"}>
        {state === "busy"
          ? "Saving…"
          : kind === "restock"
            ? "Alert me when it lands"
            : "Claim my 10%"}
      </button>
      {state === "error" && <p className="mt-2 text-xs text-vermilion">{msg}</p>}
    </form>
  );
}
