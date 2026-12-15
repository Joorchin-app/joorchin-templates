import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionLabel } from "@/components/States";
import { getProductBySlug, listCategories, listProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  try {
    const product = await getProductBySlug(decodeURIComponent(slug));
    if (!product) return { title: "محصول پیدا نشد" };
    return {
      title: product.name,
      description: product.description.slice(0, 180),
    };
  } catch {
    return { title: "محصول" };
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);

  let product;
  try {
    product = await getProductBySlug(decoded);
  } catch {
    notFound();
  }
  if (!product) notFound();

  const categories = await listCategories(true).catch(() => []);
  const category = categories.find((c) => c.slug === product!.categorySlug);
  const related = (await listProducts({ category: product!.categorySlug, limit: 8 }).catch(() => []))
    .filter((p) => p.slug !== product!.slug)
    .slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-5 py-10 md:py-14">
        <ProductDetail product={product} category={category} />

        {related.length > 0 ? (
          <section className="mt-20 border-t border-line pt-12">
            <SectionLabel index="بیشتر">از همین دسته</SectionLabel>
            <h2 className="mt-3 text-[clamp(1.4rem,3vw,2rem)] font-bold">
              {category?.name ?? "محصولات"} تازه
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard
                  key={p.slug}
                  product={p}
                  category={categories.find((c) => c.slug === p.categorySlug)}
                />
              ))}
            </div>
            <Link
              href={`/products?category=${product!.categorySlug}`}
              className="mt-8 inline-block text-sm font-bold text-deep underline decoration-clay decoration-2 underline-offset-4"
            >
              همهٔ {category?.name ?? "این دسته"} ←
            </Link>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
