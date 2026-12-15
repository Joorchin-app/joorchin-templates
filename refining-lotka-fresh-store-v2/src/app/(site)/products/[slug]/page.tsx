import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Leaf, MapPin, ShieldCheck, Snowflake, Truck } from "lucide-react";
import AddToCart from "@/components/site/AddToCart";
import ProductCard from "@/components/site/ProductCard";
import ProductGallery from "@/components/site/ProductGallery";
import Reveal from "@/components/site/Reveal";
import {
  getCategory,
  getProduct,
  getRelatedProducts,
  getSiteConfig,
} from "@/lib/content";
import { faThousands, stockLabel } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug).catch(() => null);
  if (!product) return { title: "محصول پیدا نشد" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, site] = await Promise.all([
    getProduct(slug).catch(() => null),
    getSiteConfig(),
  ]);
  if (!product || !product.visible) notFound();

  const [category, related] = await Promise.all([
    getCategory(product.categoryId).catch(() => null),
    getRelatedProducts(product),
  ]);

  const gallery = [product.image, ...product.gallery].filter(
    (v, i, arr) => v && arr.indexOf(v) === i,
  );
  const out = product.stock <= 0;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <nav aria-label="مسیر" className="eyebrow mb-7 flex flex-wrap items-center gap-2 text-ink-faint">
        <Link href="/" className="hover:text-persimmon-deep">
          خانه
        </Link>
        <span aria-hidden>/</span>
        <Link href="/products" className="hover:text-persimmon-deep">
          محصولات
        </Link>
        <span aria-hidden>/</span>
        {category && (
          <>
            <Link
              href={`/products?cat=${category.id}`}
              className="hover:text-persimmon-deep"
            >
              {category.name}
            </Link>
            <span aria-hidden>/</span>
          </>
        )}
        <span className="text-pine">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 xl:col-span-5">
          <ProductGallery images={gallery} name={product.name} />
        </div>

        <div className="lg:col-span-6 xl:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Link
                href={`/products?cat=${category.id}`}
                className="stamp !text-pine hover:!bg-pine hover:!text-kraft"
              >
                {category.name}
              </Link>
            )}
            {product.featured && (
              <span className="stamp !bg-persimmon !text-white">انتخاب پیشخوان</span>
            )}
          </div>

          <h1 className="mt-4 font-display text-[clamp(1.7rem,4vw,2.8rem)] leading-[1.25] text-pine">
            {product.name}
          </h1>

          <p className="mt-4 max-w-2xl text-[0.98rem] leading-8 text-ink-soft">
            {product.description}
          </p>

          <div className="mt-6 flex flex-wrap items-end gap-5">
            <div className="price-tag !px-4 !py-2.5">
              <span className="num text-3xl font-black text-pine">
                {faThousands(product.price)}
              </span>
              <span className="text-[0.72rem] font-bold text-ink-faint">
                {site.currency}
              </span>
            </div>
            <span className="pb-1 text-sm text-ink-soft">
              به ازای هر {product.unit}
            </span>
            <span
              className={`pb-1 text-sm font-bold ${
                out ? "text-danger" : product.stock < 10 ? "text-persimmon-deep" : "text-pine-soft"
              }`}
            >
              {stockLabel(product.unit, product.stock)}
            </span>
          </div>

          <div className="mt-7 max-w-md">
            <AddToCart
              id={product.id}
              name={product.name}
              price={product.price}
              unit={product.unit}
              image={product.image}
            />
            {out && (
              <p className="mt-3 text-center text-sm text-danger">
                امروز تمام شده؛ فردا صبح دوباره می‌رسد.
              </p>
            )}
          </div>

          <dl className="mt-8 grid gap-px overflow-hidden border border-kraft-line bg-kraft-line sm:grid-cols-2">
            <div className="bg-paper p-4">
              <dt className="eyebrow text-ink-faint">خاستگاه</dt>
              <dd className="mt-2 flex items-center gap-2 font-bold text-pine">
                <MapPin size={15} className="text-persimmon" />
                {product.origin || "—"}
              </dd>
            </div>
            <div className="bg-paper p-4">
              <dt className="eyebrow text-ink-faint">واحد فروش</dt>
              <dd className="mt-2 font-bold text-pine">{product.unit}</dd>
            </div>
            <div className="bg-paper p-4">
              <dt className="eyebrow text-ink-faint">برچسب‌ها</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {product.tags.length ? (
                  product.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-kraft-line px-2 py-0.5 text-[0.7rem] text-ink-soft"
                    >
                      {t}
                    </span>
                  ))
                ) : (
                  <span className="text-ink-faint">—</span>
                )}
              </dd>
            </div>
            <div className="bg-paper p-4">
              <dt className="eyebrow text-ink-faint">امتیاز مشتریان</dt>
              <dd className="mt-2 flex items-baseline gap-2 font-bold text-pine">
                <span className="num">{String(product.rating / 10).replace(".", "٫")}</span>
                <span className="text-xs font-normal text-ink-faint">
                  از ۵ · {product.reviewCount} نظر
                </span>
              </dd>
            </div>
          </dl>

          <ul className="mt-6 grid gap-2.5 text-[0.86rem] text-ink-soft sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <Truck size={15} className="text-pine" /> ارسال سرد تا درِ خانه
            </li>
            <li className="flex items-center gap-2">
              <Snowflake size={15} className="text-pine" /> بدون انجماد، تازهٔ همان روز
            </li>
            <li className="flex items-center gap-2">
              <Leaf size={15} className="text-pine" /> بسته‌بندی کرافت، بدون یونولیت
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-pine" /> تعویض در صورت معیوب بودن
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t-4 border-pine pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow text-persimmon">از همان قفسه</span>
              <h2 className="mt-3 font-display text-[clamp(1.4rem,3vw,2.1rem)] text-pine">
                این‌ها را هم ببینید
              </h2>
            </div>
            <Link
              href="/products"
              className="group flex items-center gap-1.5 text-sm font-bold text-persimmon-deep hover:underline"
            >
              همهٔ محصولات
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <ProductCard product={p} currency={site.currency} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
