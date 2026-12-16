import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import NotFound from "@/pages/not-found";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionLabel } from "@/components/States";
import { useStore } from "@/lib/store";

export default function ProductPage() {
  const { slug } = useParams();
  const { categories, products } = useStore();
  const product = products.find(p => p.slug === slug);
  if (!product) return <NotFound />;
  const category = categories.find(c => c.slug === product.categorySlug);
  const related = products.filter(p => p !== product && p.categorySlug === product.categorySlug).slice(0, 4);

  return (
    <>
      <title>{product.name} | لوتکا</title>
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
              to={`/products?category=${product.categorySlug}`}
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
