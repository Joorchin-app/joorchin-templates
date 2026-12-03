import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import {
  getProduct,
  listReviews,
  soldInLast7Days,
  recentBuyer,
  relatedFor,
  recentlyViewed,
  defaultVariantFor,
} from "@/lib/data";
import { getStoredReviews } from "@/lib/api";
import { Eyebrow } from "@/components/ui";
import ProductDetail from "@/components/product/ProductDetail";
import ReviewSection from "@/components/product/ReviewSection";
import { ProductCard } from "@/components/ui";
import type { ProductFull, ReviewRow } from "@/lib/data";

export function ProductPage({ slug }: { slug: string }) {
  const [product, setProduct] = useState<ProductFull | null>(null);
  const [reviews, setReviews] = useState<ReviewRow[]>([]);
  const [related, setRelated] = useState<{
    bundle: Array<{ card: import("@/lib/data").ProductCardData; variantId: number }>;
    cross: Array<{ card: import("@/lib/data").ProductCardData; variantId: number }>;
  } | null>(null);
  const [recent, setRecent] = useState<import("@/lib/data").ProductCardData[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const p = getProduct(slug);
    if (!p) {
      setLoaded(true);
      return;
    }
    setProduct(p);

    // merge stored user reviews
    const stored = getStoredReviews(p.id);
    const base = listReviews(p.id);
    setReviews([...stored, ...base]);

    const rel = relatedFor(p);
    setRelated({
      bundle: rel.bundle.map((card) => ({ card, variantId: defaultVariantFor(card.id) ?? 0 })),
      cross: rel.cross.map((card) => ({ card, variantId: defaultVariantFor(card.id) ?? 0 })),
    });

    const recentSlugs = (document.cookie
      .split("; ")
      .find((c) => c.startsWith("jt_recent="))
      ?.slice("jt_recent=".length)
      .split("|")
      .filter(Boolean) ?? []).filter((s) => s !== slug);
    setRecent(recentlyViewed(recentSlugs));

    setLoaded(true);
  }, [slug]);

  if (!loaded) {
    return <main className="mx-auto max-w-[1600px] px-4 md:px-8 py-20 text-center text-muted">Loading…</main>;
  }

  if (!product) {
    return (
      <main className="mx-auto max-w-[1600px] px-4 md:px-8 py-20 text-center">
        <p className="display text-4xl">Piece not found.</p>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          This piece has left the index. It may come back — but we never restock twice.
        </p>
        <Link href="/shop" className="btn-ink mt-7">
          Back to the index
        </Link>
      </main>
    );
  }

  const sold7 = soldInLast7Days(product.id);
  const buyer = recentBuyer(product.id);

  const crumbs = [
    ["Home", "/"],
    [product.gender === "women" ? "Women" : "Men", product.gender === "women" ? "/women" : "/men"],
    [product.category, `/shop?gender=${product.gender}&category=${product.category}`],
    [product.name, "#"],
  ];

  return (
    <main className="mx-auto max-w-[1600px] px-4 md:px-8">
      {/* breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 border-b border-rule py-4">
        {crumbs.map(([label, href], i) => (
          <span key={label} className="flex items-center gap-2">
            {i > 0 && <span className="text-rule">/</span>}
            {href === "#" ? (
              <span className="label text-ink">{label}</span>
            ) : (
              <Link href={href} className="label text-muted hover:text-vermilion">
                {label}
              </Link>
            )}
          </span>
        ))}
        <span className="num label ml-auto text-muted">{product.line}</span>
      </nav>

      <div className="pt-6">
        <ProductDetail
          product={product}
          sold7={sold7}
          recentBuyer={buyer}
          bundle={related?.bundle ?? []}
          cross={related?.cross ?? []}
        />
      </div>

      <ReviewSection product={product} reviews={reviews} />

      {/* recently viewed */}
      {recent.length > 0 && (
        <section className="mt-20 border-t border-ink pt-10">
          <div className="flex items-end justify-between border-b border-ink pb-4">
            <div className="flex items-baseline gap-5">
              <span className="label text-vermilion">08 — Your trail</span>
              <h2 className="display text-3xl md:text-4xl">Recently viewed</h2>
            </div>
            <Link href="/shop" className="label-lg link-underline hover:text-vermilion">
              Back to the index →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4 md:gap-x-8">
            {recent.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 0.05} />
            ))}
          </div>
        </section>
      )}

      {/* house notes */}
      <section className="mt-20 border border-ink p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Eyebrow tone="vermilion">House note 01</Eyebrow>
            <p className="display mt-3 text-2xl leading-snug">
              Every piece is numbered and repairable for life.
            </p>
          </div>
          <div>
            <Eyebrow tone="vermilion">House note 02</Eyebrow>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Send it back any time in the first 30 days with the prepaid label in the box — even
              if you have worn it once. Alterations are free for the first year.
            </p>
          </div>
          <div>
            <Eyebrow tone="vermilion">House note 03</Eyebrow>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Questions on fit? The atelier answers within four hours, Monday to Saturday —{" "}
              <a href="mailto:atelier@j-t.example" className="underline underline-offset-4 hover:text-vermilion">
                atelier@j-t.example
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
