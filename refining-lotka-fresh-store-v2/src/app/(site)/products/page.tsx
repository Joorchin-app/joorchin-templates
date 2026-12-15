import Link from "next/link";
import { Package } from "lucide-react";
import CatalogControls from "@/components/site/CatalogControls";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";
import { getSiteConfig, listCategories, listProducts } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = { title: "محصولات" };

type Search = { cat?: string; q?: string; sort?: string };

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const [site, categories, products] = await Promise.all([
    getSiteConfig(),
    listCategories(),
    listProducts({
      category: sp.cat ?? undefined,
      q: sp.q ?? undefined,
      sort: (sp.sort as "newest" | "price-asc" | "price-desc" | "name") || "newest",
    }),
  ]);

  const active = categories.find((c) => c.id === sp.cat) ?? null;
  const hasFilter = Boolean(sp.cat || sp.q);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <nav aria-label="مسیر" className="eyebrow mb-6 flex items-center gap-2 text-ink-faint">
        <Link href="/" className="hover:text-persimmon-deep">
          خانه
        </Link>
        <span aria-hidden>/</span>
        <span className="text-pine">محصولات</span>
      </nav>

      <header className="grid gap-6 border-b-4 border-pine pb-7 md:grid-cols-12">
        <div className="md:col-span-8">
          <span className="eyebrow text-persimmon">
            {active ? active.name : "پیشخوان کامل"}
          </span>
          <h1 className="mt-3 font-display text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.2] text-pine">
            {active ? active.tagline : "همهٔ بار امروز"}
          </h1>
          <p className="mt-3 max-w-2xl text-[0.97rem] leading-8 text-ink-soft">
            {active
              ? active.description
              : "قیمت‌ها به ازای هر واحد ثبت شده‌اند و تا اتمام همان روز معتبرند. تمیزکاری و فیله‌بندی رایگان انجام می‌شود."}
          </p>
        </div>
        <div className="md:col-span-4">
          <div className="h-full border border-kraft-line bg-kraft/60 p-5">
            <span className="eyebrow text-ink-faint">نکتهٔ خرید</span>
            <p className="mt-3 text-[0.88rem] leading-7 text-ink-soft">
              سفارش تا ساعت ۱۴ همان روز ارسال می‌شود. بالای{" "}
              <span className="num font-bold text-persimmon-deep">
                {site.freeShippingFrom.toLocaleString("en-US")}
              </span>{" "}
              تومان ارسال رایگان است.
            </p>
          </div>
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* sticky market rail */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-32">
            <h2 className="eyebrow border-b border-kraft-line pb-2 text-ink-faint">
              دسته‌ها
            </h2>
            <ul className="mt-3 grid gap-1">
              <li>
                <Link
                  href="/products"
                  className={`block border-r-4 px-3 py-2.5 text-[0.93rem] font-bold transition-colors ${
                    !sp.cat
                      ? "border-persimmon bg-kraft-deep text-pine"
                      : "border-transparent text-ink-soft hover:bg-kraft/60 hover:text-pine"
                  }`}
                >
                  همهٔ محصولات
                </Link>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/products?cat=${c.id}`}
                    className={`block border-r-4 px-3 py-2.5 text-[0.93rem] font-bold transition-colors ${
                      sp.cat === c.id
                        ? "border-persimmon bg-kraft-deep text-pine"
                        : "border-transparent text-ink-soft hover:bg-kraft/60 hover:text-pine"
                    }`}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 border border-kraft-line bg-pine p-5 text-kraft">
              <span className="eyebrow text-persimmon">تماس مستقیم</span>
              <p className="mt-3 text-[0.88rem] leading-7 text-kraft/80">
                چیزی نیست؟ زنگ بزنید، همان روز تهیه می‌کنیم.
              </p>
              <a
                href={`tel:${site.phoneHref}`}
                className="mt-3 block font-display text-lg text-white hover:text-persimmon"
                dir="ltr"
              >
                {site.phone}
              </a>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-9">
          <CatalogControls total={products.length} />

          {products.length === 0 ? (
            <div className="mt-8 border border-dashed border-kraft-line bg-kraft/50 px-6 py-16 text-center">
              <Package size={44} className="mx-auto text-sage" strokeWidth={1.2} />
              <p className="mt-4 font-display text-xl text-pine">
                {hasFilter ? "چیزی با این جستجو پیدا نشد" : "پیشخوان خالی است"}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-ink-soft">
                {hasFilter
                  ? "فیلترها را بردارید یا عبارت دیگری را امتحان کنید."
                  : "هنوز محصولی ثبت نشده است؛ به‌زودی بار تازه می‌رسد."}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {hasFilter && (
                  <Link href="/products" className="btn-outline">
                    حذف فیلترها
                  </Link>
                )}
                <Link href="/contact" className="btn-solid">
                  تماس با پیشخوان
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i * 0.04, 0.24)}>
                  <ProductCard product={p} currency={site.currency} />
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
