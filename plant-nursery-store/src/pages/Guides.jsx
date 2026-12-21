import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock3 } from "lucide-react";
import { GUIDES } from "@/lib/nursery-content";
import { image } from "@/lib/images";
import { faNum } from "@/lib/nursery-ui";
import { cn } from "@/lib/utils";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

export default function Guides() {
  const categories = ["همه", ...new Set(GUIDES.map((guide) => guide.category))];
  const [active, setActive] = useState("همه");
  const visible = active === "همه" ? GUIDES : GUIDES.filter((guide) => guide.category === active);
  const [featured, ...rest] = visible;

  return (
    <>
      <SeoHead
        title="راهنمای نگهداری گیاهان | نور، آبیاری و تعویض گلدان"
        description="راهنمای ساده نگهداری گیاهان آپارتمانی و بالکن: نور مناسب، آبیاری درست، تعویض گلدان قدم‌به‌قدم و شروع باغچه کوچک بالکن."
        ogImage={image("watering-light", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "راهنمای نگهداری" }]} />

      <section className="nur-dotwash">
        <div className="container-max px-4 pb-10 pt-14 sm:px-6 lg:px-8 lg:pt-20">
          <h1 className="max-w-3xl font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            نگهداری گیاه، وقتی ساده توضیح داده شود، ساده هم می‌شود
          </h1>
          <p className="max-w-2xl pt-5 text-lg leading-9 text-muted-foreground">
            این راهنماها از همان پرسش‌هایی آمده‌اند که هر روز در فروشگاه می‌شنویم: چقدر آب بدهم؟ کجا بگذارمش؟ کی گلدانش را عوض کنم؟ هر راهنما را در چند دقیقه می‌خوانید و همان روز اجرا می‌کنید.
          </p>
          <div className="flex flex-wrap gap-2 pt-8" role="group" aria-label="فیلتر دسته راهنماها">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={active === category}
                onClick={() => setActive(category)}
                className={cn(
                  "rounded-pill border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active === category
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background hover:bg-subtle",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="راهنماهای نگهداری" className="container-max px-4 pb-20 sm:px-6 lg:px-8">
        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card px-5 py-10 text-center text-muted-foreground">
            در این دسته راهنمایی نیست. دسته دیگری را انتخاب کنید.
          </p>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="overflow-hidden rounded-surface border border-border bg-card shadow-sm lg:row-span-2">
              <Link to={`/guides/${featured.slug}`} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <img
                  src={image(featured.imageKey, { width: 1400, format: "webp" })}
                  alt={featured.imageAlt}
                  width="1400"
                  height="1050"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] lg:aspect-auto lg:h-[420px]"
                />
                <span className="block p-7">
                  <span className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="rounded-pill bg-brand-100 px-3 py-1 font-bold text-brand-900">{featured.category}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden /> خواندن در {faNum(featured.minutes)} دقیقه</span>
                  </span>
                  <span className="block pt-3 font-heading text-2xl font-bold leading-snug">{featured.title}</span>
                  <span className="block pt-2 leading-8 text-muted-foreground">{featured.excerpt}</span>
                  <span className="inline-flex items-center gap-2 pt-4 font-bold text-primary">
                    خواندن راهنما
                    <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
                  </span>
                </span>
              </Link>
            </article>

            {rest.map((guide) => (
              <article key={guide.slug} className="overflow-hidden rounded-surface border border-border bg-card shadow-sm">
                <Link to={`/guides/${guide.slug}`} className="group grid h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-5">
                  <img
                    src={image(guide.imageKey, { width: 900, format: "webp" })}
                    alt={guide.imageAlt}
                    width="900"
                    height="675"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover sm:col-span-2 sm:aspect-auto sm:h-full"
                  />
                  <span className="block p-6 sm:col-span-3">
                    <span className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="rounded-pill bg-brand-100 px-3 py-1 font-bold text-brand-900">{guide.category}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" aria-hidden /> {faNum(guide.minutes)} دقیقه</span>
                    </span>
                    <span className="block pt-3 font-heading text-xl font-bold leading-snug">{guide.title}</span>
                    <span className="block pt-2 text-sm leading-8 text-muted-foreground">{guide.excerpt}</span>
                  </span>
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 rounded-surface bg-brand-900 p-8 text-brand-50 sm:p-10">
          <h2 className="font-heading text-2xl font-bold">پاسخ سؤال‌تان در راهنماها نبود؟</h2>
          <p className="max-w-2xl pt-2 leading-9 text-brand-100">
            از گیاه‌یاب برای انتخاب شروع کنید، یا سؤال نگهداری‌تان را از صفحه تماس برایمان بنویسید؛ دقیقاً همان‌طور که هست، با عکس اگر لازم شد.
          </p>
          <div className="flex flex-wrap gap-3 pt-5">
            <Link to="/plant-finder" className="rounded-pill bg-brand-100 px-5 py-2.5 font-bold text-brand-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">
              رفتن به گیاه‌یاب
            </Link>
            <Link to="/contact" className="rounded-pill border border-brand-100/50 px-5 py-2.5 font-medium transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">
              ارسال سؤال نگهداری
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
