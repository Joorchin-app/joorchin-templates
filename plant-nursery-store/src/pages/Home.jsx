import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Droplets,
  Leaf,
  MessageSquare,
  Search,
  Sprout,
  Sun,
  Truck,
} from "lucide-react";
import { APP_ID, useCategories, useProducts } from "@/api/plugins/ecommerce";
import ProductCard from "@/components/nursery/ProductCard";
import { EmptyState, ErrorState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { image } from "@/lib/images";
import { DEMO_CATEGORIES, DEMO_PRODUCTS, SEASONAL_CALENDAR } from "@/lib/nursery-content";
import { faNum } from "@/lib/nursery-ui";
import { JsonLd, organizationJsonLd } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const TRUST = [
  { icon: Truck, text: "بسته‌بندی ایمن گیاه برای ارسال" },
  { icon: Sun, text: "نور مناسب هر گیاه در صفحه محصول" },
  { icon: Droplets, text: "راهنمای آبیاری همراه هر سفارش" },
  { icon: MessageSquare, text: "پاسخ‌گویی برای نگهداری بعد از خرید" },
];

const PATHWAYS = [
  {
    to: "/collections",
    imageKey: "monstera-corner",
    alt: "مونسترا در گلدان سفالی کنار صندلی در نور روز",
    title: "گیاه خانه و آپارتمان",
    body: "گیاهان برگ‌دار و مقاوم برای گوشه‌های روشن خانه؛ دسته‌بندی‌ها و موجودی زنده را در فروشگاه ببینید.",
    wide: true,
  },
  {
    to: "/plant-finder",
    imageKey: "balcony-garden",
    alt: "بالکن کوچک با گلدان‌های سبزی و گل",
    title: "نمی‌دانید کدام گیاه؟",
    body: "چند پرسش درباره نور و وقت رسیدگی، و یک پیشنهاد مشخص بگیرید.",
    wide: false,
  },
  {
    to: "/guides",
    imageKey: "watering-light",
    alt: "آبیاری ملایم برگ‌های سبز با آبپاش در نور پنجره",
    title: "اولِ نگهداری را یاد بگیرید",
    body: "نور، آبیاری و تعویض گلدان را قدم‌به‌قدم و بدون اصطلاحات سخت یاد بگیرید.",
    wide: false,
  },
];

const REPOTTING_STEPS = [
  "زمان مناسب و اندازه درست گلدان را انتخاب کنید؛ فقط یک اندازه بزرگ‌تر.",
  "گیاه را با فشار ملایم روی دیواره گلدان بیرون بیاورید، نه با کشیدن ساقه.",
  "ریشه‌های چرخیده را با انگشت کمی باز کنید و در خاک تازه بکارید.",
  "آبیاری کامل انجام دهید و یک تا دو هفته کوددهی را متوقف کنید.",
];

function LiveProducts() {
  // Without an app id there is no server: show the same badged samples as /shop.
  const demo = !APP_ID;
  const query = useProducts({ limit: 8 }, { enabled: !demo });
  const liveProducts = Array.isArray(query.data) ? query.data : query.data?.items || [];
  const products = demo ? DEMO_PRODUCTS.slice(0, 4) : liveProducts;

  return (
    <section aria-labelledby="live-products-title" className="nur-bandwash">
      <div className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id="live-products-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
              تازه‌ترین گیاهان فروشگاه
            </h2>
            <p className="pt-3 leading-8 text-muted-foreground">
              این بخش مستقیم از فروشگاه خوانده می‌شود؛ قیمت و موجودی هر گیاه همان چیزی است که سرور فروشگاه ثبت کرده است.
            </p>
          </div>
          <Link
            to="/shop/products"
            className="inline-flex items-center gap-2 rounded-pill border border-input bg-background px-5 py-2.5 text-sm font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            مشاهده همه محصولات
            <ArrowLeft className="size-4" aria-hidden />
          </Link>
        </div>

        <div className="pt-8">
          {query.isLoading ? (
            <div role="status" aria-busy="true" aria-label="در حال بارگذاری محصولات" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="overflow-hidden rounded-surface border border-border bg-card">
                  <div className="aspect-[4/3] animate-pulse bg-brand-100" />
                  <div className="space-y-3 p-5">
                    <div className="h-5 w-2/3 animate-pulse rounded bg-brand-100" />
                    <div className="h-4 w-full animate-pulse rounded bg-brand-100" />
                    <div className="h-10 w-full animate-pulse rounded-control bg-brand-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : query.error ? (
            <ErrorState error={query.error} onRetry={() => query.refetch()} />
          ) : products.length === 0 ? (
            <EmptyState
              title="هنوز گیاهی در فروشگاه ثبت نشده است"
              body="صاحب فروشگاه محصولات، قیمت و موجودی را در پنل فروشگاه ثبت می‌کند؛ به‌محض ثبت، گیاهان اینجا نمایش داده می‌شوند. برای پرسش درباره موجودی با ما در تماس باشید."
              action={
                <Link to="/contact">
                  <Button type="button" variant="outline">تماس با فروشگاه</Button>
                </Link>
              }
            />
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product, i) => (
                <li key={product._id || product.id || i}>
                  <ProductCard product={product} index={i} demo={demo} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

function LiveCategories() {
  const demo = !APP_ID;
  const query = useCategories({ limit: 12 }, { enabled: !demo });
  const liveCategories = Array.isArray(query.data) ? query.data : query.data?.items || [];
  const categories = demo ? DEMO_CATEGORIES : liveCategories;

  return (
    <section aria-labelledby="home-categories-title" className="border-y border-border bg-card">
      <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="home-categories-title" className="font-heading text-2xl font-bold sm:text-3xl">
            دسته‌بندی‌های فروشگاه
          </h2>
          <Link to="/collections" className="inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
            همه دسته‌ها و مجموعه‌ها
            <ArrowLeft className="size-4" aria-hidden />
          </Link>
        </div>
        {query.isLoading ? (
          <p role="status" aria-busy="true" className="pt-6 text-muted-foreground">در حال بارگذاری دسته‌بندی‌ها…</p>
        ) : query.error ? (
          <div className="pt-6">
            <ErrorState error={query.error} onRetry={() => query.refetch()} />
          </div>
        ) : categories.length === 0 ? (
          <p className="pt-6 leading-8 text-muted-foreground">
            دسته‌بندی‌ای هنوز در فروشگاه ثبت نشده است. صفحه دسته‌بندی‌ها پس از ثبت محصولات توسط صاحب فروشگاه پر می‌شود.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-2.5 pt-6">
            {categories.map((category) => (
              <li key={category._id || category.slug || category.name}>
                <Link
                  to={category._id || category.id ? `/shop?category=${encodeURIComponent(category._id || category.id)}` : "/shop"}
                  className="inline-flex items-center gap-2 rounded-pill border border-border bg-background px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Leaf className="size-4 text-primary" aria-hidden />
                  {category.name}
                  {demo ? <span className="text-xs text-muted-foreground">(نمایشی)</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SeoHead
        title="جوانه‌زار | نهالستان و فروشگاه گیاه آپارتمانی"
        description="خرید نهال و گیاه آپارتمانی سالم با راهنمای نور و آبیاری؛ گیاه‌یاب، دسته‌بندی گیاهان، فروش عمده و مشاوره نگهداری در جوانه‌زار."
        ogImage={image("greenhouse-hero", { width: 1200, format: "webp" })}
      />
      <JsonLd data={organizationJsonLd({ name: "جوانه‌زار", url: "/" })} />

      {/* Hero */}
      <section className="nur-dotwash overflow-hidden">
        <div className="container-max grid items-center gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="nur-rise">
            <h1 className="font-heading text-4xl font-bold leading-[1.35] sm:text-5xl sm:leading-[1.3]">
              گیاهی که همان‌جا که می‌گذاریدش، خوشحال می‌ماند
            </h1>
            <p className="max-w-xl pt-5 text-lg leading-9 text-muted-foreground">
              از نهال‌های باغچه و بالکن تا گیاهان آپارتمانی گوشه‌های روشن خانه؛ در جوانه‌زار هم گیاه سالم می‌خرید، هم دقیقاً می‌فهمید نور و آبش چقدر باشد. اگر انتخاب سختی است، گیاه‌یاب چند دقیقه‌ای راه را نشان می‌دهد.
            </p>
            <div className="flex flex-wrap gap-3 pt-7">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Sprout className="size-5" aria-hidden />
                شروع خرید از فروشگاه
              </Link>
              <Link
                to="/plant-finder"
                className="inline-flex items-center gap-2 rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Search className="size-5" aria-hidden />
                گیاه مناسبم را پیدا کن
              </Link>
            </div>
            <ul className="grid gap-2.5 pt-8 text-sm leading-7 text-foreground/85 sm:grid-cols-2">
              <li className="flex items-center gap-2"><Sun className="size-4 shrink-0 text-primary" aria-hidden /> نور لازم هر گیاه از قبل مشخص است</li>
              <li className="flex items-center gap-2"><Droplets className="size-4 shrink-0 text-primary" aria-hidden /> برنامه آبیاری ساده و قابل فهم</li>
              <li className="flex items-center gap-2"><Truck className="size-4 shrink-0 text-primary" aria-hidden /> ارسال با بسته‌بندی امن برای گیاه</li>
              <li className="flex items-center gap-2"><MessageSquare className="size-4 shrink-0 text-primary" aria-hidden /> بعد از خرید هم تنها نمی‌مانید</li>
            </ul>
          </div>
          <div className="nur-rise-late relative mx-auto w-full max-w-lg lg:max-w-none">
            <img
              src={image("greenhouse-hero", { width: 1400, format: "webp" })}
              alt="ردیف‌های گیاهان سبز و نهال‌ها در گلخانه جوانه‌زار زیر نور گرم خورشید"
              width="1400"
              height="1050"
              className="nur-arch aspect-[4/5] w-full object-cover shadow-md sm:aspect-[5/5]"
            />
            <div className="absolute -bottom-5 start-4 rounded-2xl border border-border bg-card px-5 py-4 shadow-md sm:start-8">
              <p className="flex items-center gap-2 font-heading font-bold text-primary">
                <Droplets className="size-5" aria-hidden />
                نکته این هفته
              </p>
              <p className="max-w-60 pt-1 text-sm leading-7 text-muted-foreground">
                آبیاری را با لمس خاک انجام دهید؛ خاک خشک یعنی وقت آب دادن، خاک خیس یعنی صبر کنید.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service strip */}
      <section aria-label="خدمات جوانه‌زار" className="overflow-hidden border-y border-border bg-brand-900 py-3.5 text-brand-50">
        <div className="nur-marquee-track flex w-max items-center gap-10 px-5" aria-hidden="true">
          {[...TRUST, ...TRUST, ...TRUST, ...TRUST].map((item, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
              <item.icon className="size-4 text-brand-300" aria-hidden />
              {item.text}
            </span>
          ))}
        </div>
        <p className="sr-only">{TRUST.map((item) => item.text).join("؛ ")}</p>
      </section>

      {/* Pathways */}
      <section aria-labelledby="pathways-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="pathways-title" className="max-w-2xl font-heading text-3xl font-bold leading-snug sm:text-4xl">
          از هر جا شروع کنید، به گیاه درست می‌رسید
        </h2>
        <p className="max-w-2xl pt-3 leading-8 text-muted-foreground">
          بعضی‌ها با دیدن گیاه انتخابشان را می‌کنند، بعضی‌ها اول نور خانه را می‌سنجند. هر سه راه زیر به یک نتیجه می‌رسد: گیاهی که در فضای شما می‌ماند و رشد می‌کند.
        </p>
        <div className="grid gap-5 pt-10 md:grid-cols-3">
          {PATHWAYS.map((path, i) => (
            <Link
              key={path.title}
              to={path.to}
              className={`nur-lift group overflow-hidden rounded-surface border border-border bg-card shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${i === 0 ? "md:row-span-2" : ""}`}
            >
              <img
                src={image(path.imageKey, { width: 900, format: "webp" })}
                alt={path.alt}
                width="900"
                height="675"
                loading="lazy"
                className={`w-full object-cover ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-72" : "aspect-[16/10]"}`}
              />
              <span className="block p-6">
                <span className="flex items-center justify-between gap-3 font-heading text-xl font-bold">
                  {path.title}
                  <ArrowLeft className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-x-1" aria-hidden />
                </span>
                <span className="block pt-2 text-sm leading-8 text-muted-foreground">{path.body}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <LiveProducts />
      <LiveCategories />

      {/* Finder band */}
      <section aria-labelledby="finder-band-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid overflow-hidden rounded-surface bg-brand-900 text-brand-50 lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <h2 id="finder-band-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
              نور خانه‌تان را بگویید، گیاهتان را معرفی می‌کنیم
            </h2>
            <p className="pt-4 leading-9 text-brand-100">
              چقدر وقت برای رسیدگی دارید؟ پنجره‌تان کدام سمت است؟ گیاه در اتاق کودک و حیوان خانگی امن است؟ گیاه‌یاب با چند پرسش ساده، نقطه شروع مشخصی می‌دهد و بعد می‌توانید موجودی و قیمت همان خانواده گیاهی را در فروشگاه ببینید.
            </p>
            <Link
              to="/plant-finder"
              className="mt-7 inline-flex items-center gap-2 rounded-pill bg-brand-100 px-6 py-3 font-bold text-brand-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              <Search className="size-5" aria-hidden />
              شروع گیاه‌یاب
            </Link>
          </div>
          <img
            src={image("balcony-garden", { width: 1200, format: "webp" })}
            alt="بالکن آپارتمان با گلدان‌های سبزی و گیاهان سبز در نور عصر"
            width="1200"
            height="900"
            loading="lazy"
            className="h-64 w-full object-cover lg:h-full"
          />
        </div>
      </section>

      {/* Care spotlight */}
      <section aria-labelledby="care-title" className="border-y border-border bg-card">
        <div className="container-max grid items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <img
            src={image("watering-light", { width: 1200, format: "webp" })}
            alt="آبیاری ملایم برگ‌های سبز گیاه آپارتمانی با آبپاش در نور پنجره"
            width="1200"
            height="900"
            loading="lazy"
            className="nur-arch-sm aspect-[4/3] w-full object-cover shadow-sm"
          />
          <div>
            <h2 id="care-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
              بیشتر گیاه‌ها از آب زیاد می‌میرند، نه از بی‌آبی
            </h2>
            <p className="pt-4 leading-9 text-muted-foreground">
              قانون طلایی ساده است: خاک را لمس کنید. خشک است؟ کامل آبیاری کنید و بگذارید آب اضافی از زهکش خارج شود. خیس است؟ صبر کنید. همین یک عادت، بیشتر مشکلات گیاهان خانگی را حل می‌کند.
            </p>
            <ul className="grid gap-3 pt-6">
              {[
                "برگ زرد پایینی معمولاً یعنی آب در خاک مانده است؛ فاصله آبیاری را بیشتر کنید.",
                "گلدان باید سوراخ زهکش داشته باشد و آب زیرگلدانی سر وقت خالی شود.",
                "زمستان فاصله‌ها بیشتر می‌شود؛ تابستان خاک سریع‌تر خشک می‌شود.",
              ].map((item) => (
                <li key={item} className="flex gap-3 leading-8">
                  <Droplets className="mt-2 size-5 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/guides/watering-basics"
              className="mt-7 inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BookOpen className="size-5" aria-hidden />
              خواندن راهنمای آبیاری
            </Link>
          </div>
        </div>
      </section>

      {/* Repotting workshop */}
      <section aria-labelledby="workshop-title" className="container-max grid items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h2 id="workshop-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
            تعویض گلدان؛ کاری که از آن می‌ترسید، ساده‌تر از چیزی است که فکر می‌کنید
          </h2>
          <p className="pt-4 leading-9 text-muted-foreground">
            وقتی ریشه‌ها دور خاک می‌چرخند و آب از لبه گلدان بیرون می‌زند، وقت جابه‌جایی است. در راهنمای قدم‌به‌قدم، اندازه درست گلدان و روش کار بدون شوک به گیاه را توضیح داده‌ایم.
          </p>
          <ol className="grid gap-4 pt-7">
            {REPOTTING_STEPS.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 font-heading font-bold text-brand-900" aria-hidden>
                  {faNum(i + 1)}
                </span>
                <span className="leading-8">{step}</span>
              </li>
            ))}
          </ol>
          <Link to="/guides/repotting-step-by-step" className="mt-7 inline-flex items-center gap-2 font-bold text-primary underline-offset-4 hover:underline">
            راهنمای کامل تعویض گلدان
            <ArrowLeft className="size-4" aria-hidden />
          </Link>
        </div>
        <img
          src={image("repotting-hands", { width: 1200, format: "webp" })}
          alt="کاشتن گیاه کوچک در گلدان سرامیکی با خاک تازه روی میز کار نهالستان"
          width="1200"
          height="900"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-surface border border-border object-cover shadow-sm"
        />
      </section>

      {/* Pots & soil */}
      <section aria-labelledby="pots-title" className="nur-dotwash border-y border-border">
        <div className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 id="pots-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
                گلدان و خاک، نصفِ ماجرای سلامت گیاه است
              </h2>
              <p className="pt-4 leading-9 text-muted-foreground">
                ریشه در خاک خفه یا همیشه خیس، هیچ نوری را تحمل نمی‌کند. گلدان با زهکش درست و خاک سبک با گردش هوا، پایه هر نگهداری موفقی است؛ انتخابشان را جدی بگیرید.
              </p>
              <Link
                to="/shop"
                className="mt-7 inline-flex items-center gap-2 rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                دیدن گلدان‌ها و خاک در فروشگاه
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
              {[
                { title: "زهکش، خط قرمز", body: "سوراخ زیر گلدان باید باشد؛ در غیر این صورت آبیاری فقط با حجم کم و کنترل‌شده انجام می‌شود." },
                { title: "خاک سبک با هوا", body: "مخلوط آماده گیاهان آپارتمانی آب را نگه می‌دارد اما خفه نمی‌کند؛ خاک باغچه سنگین معمولاً انتخاب خوبی برای گلدان نیست." },
                { title: "اندازه به‌جا", body: "هر بار فقط یک اندازه بزرگ‌تر؛ گلدان بزرگ خاک خیس و ریشه بیمار می‌آورد." },
                { title: "زیره‌ای فراموش نشود", body: "آب اضافی باید جایی جمع شود که خالی‌کردنش راحت باشد و کف خانه یا بالکن را خراب نکند." },
              ].map((item) => (
                <li key={item.title} className="rounded-surface border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-heading text-lg font-bold">{item.title}</h3>
                  <p className="pt-2 text-sm leading-8 text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Seasonal calendar */}
      <section aria-labelledby="season-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="season-title" className="font-heading text-3xl font-bold leading-snug sm:text-4xl">
          تقویم فصلی مراقبت؛ در هر فصل یک کار مهم
        </h2>
        <p className="max-w-2xl pt-3 leading-8 text-muted-foreground">
          گیاه با تغییر فصل ریتمش عوض می‌شود. این تقویم ساده کمک می‌کند به‌جای برنامه ثابت، با ریتم واقعی گیاه همراه شوید.
        </p>
        <div className="grid gap-5 pt-10 md:grid-cols-2 xl:grid-cols-4">
          {SEASONAL_CALENDAR.map((row) => (
            <article key={row.season} className="rounded-surface border border-border bg-card p-6 shadow-sm">
              <h3 className="font-heading text-xl font-bold text-brand-900">{row.season}</h3>
              <p className="pt-1 font-medium text-primary">{row.title}</p>
              <ul className="grid gap-2.5 pt-4 text-sm leading-7 text-muted-foreground">
                {row.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Leaf className="mt-1.5 size-4 shrink-0 text-primary" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Wholesale band */}
      <section aria-labelledby="wholesale-band-title" className="container-max px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-surface">
          <img
            src={image("wholesale-trays", { width: 1600, format: "webp" })}
            alt="سینی‌های نهال و گلدان‌های کوچک آماده تحویل عمده در گلخانه"
            width="1600"
            height="900"
            loading="lazy"
            className="h-96 w-full object-cover lg:h-80"
          />
          <div className="absolute inset-0 bg-brand-950/70" aria-hidden="true" />
          <div className="absolute inset-0 flex flex-col justify-center p-8 text-brand-50 sm:p-12">
            <h2 id="wholesale-band-title" className="max-w-xl font-heading text-3xl font-bold leading-snug sm:text-4xl">
              برای کافه، فروشگاه یا فضای سبزتان گیاه یکجا می‌خواهید؟
            </h2>
            <p className="max-w-xl pt-3 leading-9 text-brand-100">
              درخواست عمده و مشاوره انتخاب گیاه برای فضاهای کاری را در صفحه همکاران ثبت کنید؛ تعداد، زمان تحویل و شهر مقصد را بنویسید تا دقیق‌تر راهنمایی‌تان کنیم.
            </p>
            <div>
              <Link
                to="/wholesale"
                className="mt-6 inline-flex items-center gap-2 rounded-pill bg-brand-100 px-6 py-3 font-bold text-brand-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
              >
                درخواست مشاوره و خرید عمده
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
