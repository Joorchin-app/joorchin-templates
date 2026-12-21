import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import NotFound from "@/pages/not-found";
import { ArrowLeft, Leaf, MapPin, ShieldCheck, Snowflake, Truck } from "lucide-react";
import AddToCart from "@/components/site/AddToCart";
import ProductCard from "@/components/site/ProductCard";
import ProductGallery from "@/components/site/ProductGallery";
import Reveal from "@/components/site/Reveal";
import { useStore } from "@/lib/content";
import { faNum, faThousands, stockLabel } from "@/lib/format";
import { photo } from "@/lib/images";
import { useJsonLd } from "@/lib/meta";

export default function ProductPage() {
  const { slug } = useParams();
  const { categories, products, site } = useStore();
  const product = products.find(p => p.id === slug);
  const category = categories.find(c => c.id === product?.categoryId);
  const absolute = (path: string) => new URL(photo(path), window.location.origin).href;
  const pageUrl = (path: string) => new URL(`${import.meta.env.BASE_URL}${path}`, window.location.origin).href;
  // Structured data mirrors exactly what this page renders.
  useJsonLd("product", product ? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    category: category?.name,
    image: [product.image, ...product.gallery].filter((v, i, arr) => v && arr.indexOf(v) === i).map(absolute),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url: pageUrl(`products/${product.id}`),
      priceCurrency: "IRR",
      price: String(Math.round(product.price * 10)),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    ...(product.reviewCount > 0 ? {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: (product.rating / 10).toFixed(1),
        reviewCount: String(product.reviewCount),
      },
    } : {}),
  } : null);
  useJsonLd("breadcrumb", product ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: pageUrl("") },
      { "@type": "ListItem", position: 2, name: "محصولات", item: pageUrl("products") },
      ...(category ? [{ "@type": "ListItem", position: 3, name: category.name, item: pageUrl(`products?cat=${category.id}`) }] : []),
      { "@type": "ListItem", position: category ? 4 : 3, name: product.name, item: pageUrl(`products/${product.id}`) },
    ],
  } : null);
  if (!product) return <NotFound />;
  const related = products.filter(p => p !== product && p.categoryId === product.categoryId).slice(0, 4);

  const gallery = [product.image, ...product.gallery].filter(
    (v, i, arr) => v && arr.indexOf(v) === i,
  );
  const out = product.stock <= 0;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <nav aria-label="مسیر" className="eyebrow mb-7 flex flex-wrap items-center gap-2 text-ink-faint">
        <Link to="/" className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 py-1 hover:text-persimmon-deep">
          خانه
        </Link>
        <span aria-hidden>/</span>
        <Link to="/products" className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 py-1 hover:text-persimmon-deep">
          محصولات
        </Link>
        <span aria-hidden>/</span>
        {category && (
          <>
            <Link
              to={`/products?cat=${category.id}`}
              className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 py-1 hover:text-persimmon-deep"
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
                to={`/products?cat=${category.id}`}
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
              max={product.stock}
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
                  از ۵ · {faNum(product.reviewCount)} نظر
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
              to="/products"
              className="group inline-flex min-h-11 items-center gap-1.5 py-1 text-sm font-bold text-persimmon-deep hover:underline"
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
