import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import {
  getProduct,
  listReviews,
  soldInLast7Days,
  recentBuyer,
  relatedFor,
  recentlyViewed,
} from "@/lib/catalog";
import { defaultVariantFor } from "@/lib/cart";
import ProductDetail from "@/components/product/ProductDetail";
import ReviewSection from "@/components/product/ReviewSection";
import { ProductCard, Eyebrow } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: `${product.name} — ${product.colorName}`,
    description: product.description.slice(0, 155),
    openGraph: {
      title: `${product.name} · J-T`,
      description: product.description.slice(0, 155),
      images: product.image ? [product.image] : [],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const [reviews, sold7, buyer, related] = await Promise.all([
    listReviews(product.id),
    soldInLast7Days(product.id),
    recentBuyer(product.id),
    relatedFor(product),
  ]);

  const [bundle, cross] = await Promise.all([
    Promise.all(
      related.bundle.map(async (card) => ({ card, variantId: (await defaultVariantFor(card.id)) ?? 0 })),
    ),
    Promise.all(
      related.cross.map(async (card) => ({ card, variantId: (await defaultVariantFor(card.id)) ?? 0 })),
    ),
  ]);

  const store = await cookies();
  const recentSlugs = (store.get("jt_recent")?.value ?? "")
    .split("|")
    .filter((s) => s && s !== product.slug);
  const recent = await recentlyViewed(recentSlugs);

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
          bundle={bundle}
          cross={cross}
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
