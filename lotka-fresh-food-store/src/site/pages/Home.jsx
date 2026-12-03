import { image as managedImage } from "@/lib/images";
import { Link } from "@/site/lib/router";
import { getCategories, getProducts, getTestimonials } from "@/site/lib/data";
import { faNum, img } from "@/site/lib/format";
import { asset } from "@/site/lib/joorchin";
import PriceBoard from "@/site/components/PriceBoard";
import ProductCard from "@/site/components/ProductCard";
import Reveal from "@/site/components/Reveal";
import Testimonials from "@/site/components/Testimonials";
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  Percent,
  ShieldCheck,
  Snowflake,
  Truck,
  Utensils
} from "lucide-react";
const SERVICES = [
  {
    n: "\u06F0\u06F1",
    icon: Truck,
    title: "\u067E\u06CC\u06A9 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u0644\u0648\u062A\u06A9\u0627",
    text: "\u0645\u0648\u062A\u0648\u0631 \u0648 \u06CC\u062E\u200C\u06A9\u064F\u0634 \u0645\u062E\u0635\u0648\u0635 \u062E\u0648\u062F\u0645\u0627\u0646\u061B \u0633\u0641\u0627\u0631\u0634 \u0644\u0627\u0647\u06CC\u062C\u0627\u0646 \u062A\u0627 \u06F4 \u0633\u0627\u0639\u062A \u0648 \u062D\u0648\u0645\u0647 \u062A\u0627 \u0647\u0645\u0627\u0646 \u0631\u0648\u0632 \u0645\u06CC\u200C\u0631\u0633\u062F."
  },
  {
    n: "\u06F0\u06F2",
    icon: Snowflake,
    title: "\u0632\u0646\u062C\u06CC\u0631\u0647\u0654 \u0633\u0631\u062F \u0628\u06CC\u200C\u0648\u0642\u0641\u0647",
    text: "\u0627\u0632 \u06CC\u062E \u0686\u06CC\u062F\u0647\u200C\u0634\u062F\u0647 \u062A\u0627 \u06A9\u0648\u0644\u0647\u0654 \u0639\u0627\u06CC\u0642\u060C \u062F\u0645\u0627\u06CC \u0645\u062D\u0635\u0648\u0644 \u0632\u06CC\u0631 \u06F4 \u062F\u0631\u062C\u0647 \u0645\u06CC\u200C\u0645\u0627\u0646\u062F \u062A\u0627 \u062F\u0631\u0650 \u062E\u0627\u0646\u0647."
  },
  {
    n: "\u06F0\u06F3",
    icon: Utensils,
    title: "\u0633\u0641\u0627\u0631\u0634 \u0631\u0633\u062A\u0648\u0631\u0627\u0646 \u0648 \u06A9\u0627\u0641\u0647",
    text: "\u0648\u0632\u0646 \u062F\u0642\u06CC\u0642\u060C \u0641\u0627\u06A9\u062A\u0648\u0631 \u0631\u0633\u0645\u06CC \u0648 \u062A\u062D\u0648\u06CC\u0644 \u0633\u0627\u0639\u062A\u06CC \u0628\u0631\u0627\u06CC \u0622\u0634\u067E\u0632\u062E\u0627\u0646\u0647\u200C\u0647\u0627\u06CC \u0644\u0627\u0647\u06CC\u062C\u0627\u0646 \u0648 \u0631\u0648\u062F\u0633\u0631."
  },
  {
    n: "\u06F0\u06F4",
    icon: Percent,
    title: "\u062A\u062E\u0641\u06CC\u0641 \u062A\u0639\u062F\u0627\u062F \u0648 \u0648\u0641\u0627\u062F\u0627\u0631\u06CC",
    text: "\u0628\u0627\u0644\u0627\u06CC \u06F2\u066B\u06F5 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u06F7\u066A \u0648 \u0628\u0627\u0644\u0627\u06CC \u06F5 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u06F1\u06F2\u066A \u062A\u062E\u0641\u06CC\u0641 \u062E\u0648\u062F\u06A9\u0627\u0631\u060C \u0628\u0631\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC\u200C\u0647\u0627\u06CC \u062B\u0627\u0628\u062A \u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0627\u0647\u0627\u0646\u0647."
  }
];
const RIBBON = [
  "\u0645\u0627\u0647\u06CC \u0633\u0641\u06CC\u062F \u0635\u06CC\u062F \u0627\u0645\u0631\u0648\u0632",
  "\u0645\u0631\u063A \u0628\u0648\u0645\u06CC \u0631\u0648\u062F\u0633\u0631",
  "\u06AF\u0648\u0634\u062A \u062F\u0633\u062A\u200C\u0686\u06CC\u0646 \u0631\u0648\u062F\u0628\u0627\u0631",
  "\u0645\u06CC\u06AF\u0648\u06CC \u062F\u0631\u0634\u062A \u062C\u0646\u0648\u0628",
  "\u0634\u0648\u0631 \u0648 \u062F\u0648\u062F\u06CC \u06AF\u06CC\u0644\u0627\u0646",
  "\u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0627\u0644\u0627\u06CC \u06F2 \u0645\u06CC\u0644\u06CC\u0648\u0646",
  "\u067E\u0631\u062F\u0627\u062E\u062A \u062F\u0631 \u0645\u062D\u0644"
];
function HomePage() {
  const categories = getCategories();
  const products = getProducts();
  const testimonials = getTestimonials();
  const featured = products.filter((p) => p.featured).slice(0, 8);
  const priceItems = products.slice(0, 12).map((p) => ({
    name: p.nameFa,
    price: p.priceToman,
    unit: p.unit
  }));
  const stats = [
    { n: "\u06F4", l: "\u0633\u0627\u0639\u062A \u062A\u0627 \u062A\u062D\u0648\u06CC\u0644" },
    { n: faNum(products.length), l: "\u06A9\u0627\u0644\u0627\u06CC \u062A\u0627\u0632\u0647\u0654 \u0627\u0645\u0631\u0648\u0632" },
    { n: "\u06F4\u066B\u06F8", l: "\u0627\u0645\u062A\u06CC\u0627\u0632 \u0645\u0634\u062A\u0631\u06CC\u200C\u0647\u0627" },
    { n: "\u06F3\u06F0", l: "\u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u0634\u0639\u0627\u0639 \u0627\u0631\u0633\u0627\u0644" }
  ];
  const gallery = [
    { src: asset(managedImage("images_gallery_shop_jpg")), label: "\u067E\u06CC\u0634\u062E\u0648\u0627\u0646 \u0644\u0648\u062A\u06A9\u0627\u060C \u0637\u0627\u0647\u0631\u062E\u0627\u0646\u06CC" },
    { src: asset(managedImage("images_gallery_kitchen_jpg")), label: "\u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u0633\u0641\u0627\u0631\u0634 \u0631\u0633\u062A\u0648\u0631\u0627\u0646\u200C\u0647\u0627" },
    { src: asset(managedImage("images_gallery_courier_jpg")), label: "\u067E\u06CC\u06A9 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC \u062F\u0631 \u0628\u0627\u0645 \u0644\u0627\u0647\u06CC\u062C\u0627\u0646" }
  ];
  return <>
      {
    /* ── پهلوی اصلی: صید امروز روی یخ ───────────────── */
  }
      <section className="relative isolate flex min-h-[92vh] flex-col justify-end overflow-hidden bg-pine text-kraft">
        <img
    src={asset(managedImage("images_hero_catch_jpg"))}
    alt="ماهی تازهٔ دریای خزر روی یخ در پیشخوان لوتکا"
    className="absolute inset-0 h-full w-full object-cover"
    loading="eager"
  />
        <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/60 to-pine/20" />
        <div className="absolute inset-0 bg-gradient-to-l from-pine/90 via-pine/30 to-transparent" />
        <div className="dots absolute inset-0 opacity-25" />
        <div className="paper-grain absolute inset-0" />

        {
    /* نشان چرخان */
  }
        <div className="absolute left-6 top-8 hidden lg:block">
          <svg viewBox="0 0 120 120" className="spin-slow h-28 w-28" aria-hidden>
            <defs>
              <path
    id="lotka-circle"
    d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
    fill="none"
  />
            </defs>
            <circle cx="60" cy="60" r="58" fill="#d9622b" />
            <circle cx="60" cy="60" r="34" fill="none" stroke="#f4eee2" strokeWidth="1.5" />
            <text
    fill="#fff"
    fontSize="10.5"
    fontWeight="700"
    letterSpacing="1.2"
    style={{ fontFamily: "var(--font-body)" }}
  >
              <textPath href="#lotka-circle" startOffset="0">
                تازه هر روز ★ لوتکا ★ تازه هر روز ★ لوتکا ★
              </textPath>
            </text>
            <path
    d="M46 60c5-7 14-11 22-9 4 1 7 3 9 6l6-5-1 8 1 8-6-5c-2 3-5 5-9 6-8 2-17-2-22-9z"
    fill="#f4eee2"
  />
          </svg>
        </div>

        {
    /* لبل عمودی */
  }
        <span className="vertical-label absolute bottom-8 left-8 hidden rotate-180 text-[0.68rem] tracking-[0.35em] text-kraft/55 lg:block">
          لاهیجان · دریای خزر · ۱۴۰۵
        </span>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-14 pt-32 sm:px-6">
          <div className="max-w-3xl">
            <Reveal y={14}>
              <span className="stamp stamp-dashed inline-block -rotate-2 border-kraft/70 bg-persimmon px-3 py-1.5 !text-[0.78rem] text-white shadow-[4px_4px_0_rgba(0,0,0,.3)]">
                صید و کشتار امروز — ساعت ۶ صبح
              </span>
            </Reveal>

            <h1 className="mt-6">
              <Reveal y={30} delay={0.05}>
                <span className="block -mr-1 text-[clamp(2.9rem,11.5vw,8.5rem)] leading-[0.86] tracking-tight text-kraft sm:-mr-2">
                  تازه از دل خزر
                </span>
              </Reveal>
              <Reveal y={30} delay={0.16}>
                <span className="block -mr-1 text-[clamp(2.9rem,11.5vw,8.5rem)] leading-[0.86] tracking-tight text-persimmon sm:-mr-2">
                  تا سفرهٔ شما
                </span>
              </Reveal>
            </h1>

            <Reveal y={18} delay={0.26}>
              <p className="mt-6 max-w-xl border-r-4 border-persimmon pr-4 text-[0.98rem] leading-8 text-kraft/85 sm:text-lg">
                لوتکا پیشخوان آنلاین <b className="text-white">مرغ، گوشت، ماهی و میگوی تازه</b>{" "}
                در لاهیجان است؛ هر روز صبح تازه می‌رسد و همان روز با پیک اختصاصی و
                زنجیرهٔ سرد به دست شما می‌رسد — برای خانه، رستوران و کافه.
              </p>
            </Reveal>

            <Reveal y={18} delay={0.34}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/products" className="btn btn-lg btn-fire">
                  شروع خرید از پیشخوان
                  <ArrowLeft size={18} />
                </Link>
                <Link
    href="/services"
    className="btn btn-lg border-2 border-kraft text-kraft hover:bg-kraft hover:text-pine"
  >
                  آشنایی با خدمات
                </Link>
              </div>
            </Reveal>

            <Reveal y={18} delay={0.42}>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.78rem] font-semibold text-kraft/75">
                {[
    { k: BadgeCheck, v: "\u062A\u062D\u0648\u06CC\u0644 \u0647\u0645\u0627\u0646 \u0631\u0648\u0632 \u062F\u0631 \u0644\u0627\u0647\u06CC\u062C\u0627\u0646" },
    { k: ShieldCheck, v: "\u0646\u0645\u0627\u062F \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u06A9\u062A\u0631\u0648\u0646\u06CC\u06A9\u06CC" },
    { k: Snowflake, v: "\u062F\u0645\u0627\u06CC \u0632\u06CC\u0631 \u06F4 \u062F\u0631\u062C\u0647 \u062A\u0627 \u062F\u0631\u0650 \u062E\u0627\u0646\u0647" }
  ].map(({ k: Icon, v }) => <li key={v} className="flex items-center gap-1.5">
                    <Icon size={15} className="text-persimmon" />
                    {v}
                  </li>)}
              </ul>
            </Reveal>

            <Reveal y={18} delay={0.5}>
              <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-y-6 border-t border-kraft/25 pt-6 sm:grid-cols-4">
                {stats.map((s) => <div key={s.l}>
                    <dt className="big-num text-[2.8rem] text-persimmon">{s.n}</dt>
                    <dd className="mt-1 text-[0.72rem] leading-5 text-kraft/70">{s.l}</dd>
                  </div>)}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {
    /* ── ریبون مورب ─────────────────────────────────── */
  }
      <div className="relative overflow-hidden bg-kraft py-8">
        <div
    className="w-[114%] -rotate-[1.8deg] border-y-4 border-pine bg-persimmon py-3 text-white"
    style={{ marginInlineStart: "-7%" }}
  >
          <div className="marquee-wrap overflow-hidden">
            <div className="marquee-track marquee-slow">
              {[...RIBBON, ...RIBBON].map((t, i) => <span
    key={`${t}-${i}`}
    className="flex items-center gap-5 whitespace-nowrap px-5 font-display text-xl tracking-wide sm:text-2xl"
  >
                  {t}
                  <span className="text-white/60">★</span>
                </span>)}
            </div>
          </div>
        </div>
      </div>

      {
    /* ── تختهٔ قیمت ─────────────────────────────────── */
  }
      <PriceBoard items={priceItems} />

      {
    /* ── دسته‌بندی‌ها (بلاک تیره) ────────────────────── */
  }
      <section className="paper-grain relative overflow-hidden bg-pine py-16 text-kraft">
        <div className="dots absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-[1400px] px-4">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="stamp stamp-dashed -rotate-1 text-persimmon-300">
                ۵ دسته · {faNum(products.length)} کالا
              </span>
              <h2 className="mt-4 text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.92] text-white">
                چه چیزی <span className="outline-fire">روی تخته</span> است؟
              </h2>
            </div>
            <Link
    href="/products"
    className="group flex items-center gap-2 border-2 border-kraft/50 px-4 py-2.5 text-sm font-bold text-kraft transition-colors hover:border-persimmon hover:bg-persimmon hover:text-white"
  >
              همهٔ {faNum(products.length)} محصول
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
            {categories.map((c, i) => <Reveal
    key={c.slug}
    delay={i * 0.06}
    className={i === 0 ? "sm:col-span-2 sm:row-span-2" : ""}
  >
                <Link
    href={`/products?cat=${c.slug}`}
    className="group relative block h-full min-h-[190px] overflow-hidden border-2 border-kraft/30 bg-pine-900 sm:min-h-[220px]"
  >
                  <img
    src={img(c.image)}
    alt={c.nameFa}
    className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-700 group-hover:scale-105 group-hover:opacity-90"
    loading="lazy"
  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine-900 via-pine-900/45 to-transparent" />
                  <span className="big-num absolute left-4 top-3 text-[3.4rem] text-kraft/25 transition-colors group-hover:text-persimmon/80">
                    {i + 1 < 10 ? `\u06F0${faNum(i + 1)}` : faNum(i + 1)}
                  </span>

                  <div className="relative flex h-full flex-col justify-end p-4">
                    <h3
    className={`leading-none text-white ${i === 0 ? "text-[clamp(2.6rem,6vw,4.5rem)]" : "text-4xl"}`}
  >
                      {c.nameFa}
                    </h3>
                    <p className="mt-2 max-w-md text-[0.8rem] leading-6 text-kraft/85">
                      {c.tagline}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[0.76rem] font-black text-persimmon">
                      دیدن محصولات
                      <ArrowLeft
    size={14}
    className="transition-transform group-hover:-translate-x-1.5"
  />
                    </span>
                  </div>
                  <span className="absolute inset-x-0 bottom-0 h-1.5 origin-right scale-x-0 bg-persimmon transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </Reveal>)}
          </div>
        </div>
      </section>

      {
    /* ── پیشخوان امروز ──────────────────────────────── */
  }
      <section className="paper-grain relative border-y-4 border-pine bg-kraft-2/70">
        <div className="mx-auto max-w-[1400px] px-4 py-16">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="inline-block -rotate-2 bg-persimmon px-4 py-1.5 font-display text-lg text-white shadow-[5px_5px_0_rgba(15,59,51,.25)]">
                تازه‌های پیشخوان
              </span>
              <h2 className="mt-5 text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.92] text-pine">
                انتخاب <span className="outline-fire">امروز</span>
              </h2>
            </div>
            <p className="max-w-sm border-r-4 border-pine pr-4 text-sm leading-7 text-ink/70">
              همه با وزن دقیق توزین می‌شوند و قیمت برای همان بسته‌بندی ثبت می‌شود؛
              بیش از {faNum(2e6)} تومان سفارش، ارسال رایگان.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((p, i) => <Reveal key={p.slug} delay={i % 4 * 0.06} className="h-full">
                <ProductCard product={p} index={i} />
              </Reveal>)}
          </div>

          <div className="mt-10 text-center">
            <Link href="/products" className="btn btn-lg btn-pine">
              دیدن همهٔ محصولات
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>
      </section>

      {
    /* ── خدمات (بلاک نارنجی) ────────────────────────── */
  }
      <section className="relative overflow-hidden bg-persimmon py-16 text-white">
        <div className="diag-lines absolute inset-0 opacity-15" />
        <div className="relative mx-auto max-w-[1400px] px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="stamp stamp-dashed border-white/70 bg-pine text-white">
                خدمات لوتکا
              </span>
              <h2 className="mt-4 text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.92]">
                از تختهٔ برش تا{" "}
                <span className="text-pine">درب خانه</span>
              </h2>
            </div>
            <Link
    href="/services"
    className="group flex items-center gap-2 border-2 border-white px-4 py-2.5 text-sm font-bold transition-colors hover:bg-white hover:text-persimmon"
  >
              جزئیات خدمات
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-px bg-white/35 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => <Reveal key={s.title} delay={i * 0.07} className="bg-persimmon">
                <div className="group h-full p-6 transition-colors duration-300 hover:bg-white hover:text-pine">
                  <div className="flex items-start justify-between">
                    <s.icon size={30} className="text-white transition-colors group-hover:text-persimmon" />
                    <span className="big-num text-[3.2rem] text-pine/45 transition-colors group-hover:text-persimmon">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[1.7rem] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-7 text-white/90 transition-colors group-hover:text-pine/80">
                    {s.text}
                  </p>
                </div>
              </Reveal>)}
          </div>
        </div>
      </section>

      {
    /* ── نظر مشتری‌ها ────────────────────────────────── */
  }
      <Testimonials items={testimonials} />

      {
    /* ── گالری ──────────────────────────────────────── */
  }
      <section className="mx-auto max-w-[1400px] px-4 pb-4">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="stamp stamp-dashed -rotate-1 text-pine">از نزدیک</span>
            <h2 className="mt-4 text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.92] text-pine">
              گالری <span className="outline-fire">لوتکا</span>
            </h2>
          </div>
          <Link
    href="/gallery"
    className="group flex items-center gap-2 border-2 border-pine px-4 py-2.5 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-kraft"
  >
            دیدن همهٔ تصاویر
            <Camera size={16} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {gallery.map((g, i) => <Reveal key={g.src} delay={i * 0.08} rotate={i === 1 ? 0.5 : -0.4}>
              <figure className="group relative overflow-hidden border-2 border-pine shadow-[8px_8px_0_rgba(15,59,51,.18)]">
                <img
    src={g.src}
    alt={g.label}
    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
    loading="lazy"
  />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-pine px-4 py-3 text-[0.8rem] text-kraft">
                  {g.label}
                  <span className="text-persimmon">★</span>
                </figcaption>
              </figure>
            </Reveal>)}
        </div>
      </section>

      {
    /* ── دعوت به خرید ───────────────────────────────── */
  }
      <section className="mx-auto max-w-[1400px] px-4 py-16">
        <div className="paper-grain relative overflow-hidden border-4 border-pine bg-pine px-6 py-14 text-center text-kraft shadow-[12px_12px_0_var(--color-persimmon)]">
          <div className="dots absolute inset-0 opacity-25" />
          <div className="relative">
            <h2 className="mx-auto max-w-4xl text-[clamp(2rem,5vw,3.6rem)] leading-[1.05]">
              امشب شورپا یا کباب؟{" "}
              <span className="text-persimmon">بگذارید تازه‌اش را بفرستیم.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-kraft/80">
              سفارش تا ساعت ۱۸ همان روز تحویل داده می‌شود. پرداخت آنلاین یا در محل،
              هر دو فعال است.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/products" className="btn btn-lg btn-fire">
                سبد را پر کن
                <ArrowLeft size={18} />
              </Link>
              <Link
    href="/contact"
    className="btn btn-lg border-2 border-kraft text-kraft hover:bg-kraft hover:text-pine"
  >
                گفت‌وگو با فروشگاه
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>;
}
export {
  HomePage as default
};
