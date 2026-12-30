import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  Blocks,
  BrainCircuit,
  Eye,
  Gauge,
  MapPin,
  MonitorSmartphone,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import heroCameras from "@/assets/hero-cameras.webp";
import { cn } from "@/utils/cn";
import { toFa } from "@/lib/format";
import { useScramble } from "@/lib/motion";
import { HOME_SECTIONS, ROUTES } from "@/lib/nav";
import { BRANDS, CATEGORIES, IMG, PACKAGES, PRODUCTS, SOLUTIONS, STATS } from "@/data/catalog";
import { ARTICLES, CASE_STUDIES } from "@/data/editorial";
import { CATEGORY_GLYPHS } from "@/components/glyphs";
import CompareSlider from "@/components/CompareSlider";
import SystemFinder from "@/components/SystemFinder";
import UkSelect from "@/components/UkSelect";
import { PackageGrid, ProductCard } from "@/components/Cards";
import { ActionLink, Chip, CounterStat, CornerMarks, Img, MaskedHeading, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";
import { isPersianPhone } from "@/lib/format";

/* ================================ 1. HERO ================================ */

function Hero() {
  const navigate = useNavigate();
  const scrambled = useScramble("AI-SURVEILLANCE / COLORVU 4K / IP67", true, 28);

  const heroImage = (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center">
      <img
        src={heroCameras}
        alt="دوربین مداربسته اسپیددام و بالت صنعتی ایمن صنعت"
        className="h-full w-full select-none object-contain"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 94%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 7%, #000 94%, transparent 100%)",
          maskComposite: "intersect",
        }}
      />
    </div>
  );

  return (
    <section id={HOME_SECTIONS.top} className="bg-arch-grid relative overflow-hidden pt-24 pb-24 text-white sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-36">
      <div className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-brand-yellow/10 blur-3xl" />
      <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      <CornerMarks className="hidden lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-6">
          <Reveal className="space-y-5 sm:space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-brand-surface px-3 py-1.5 text-xs font-medium text-brand-yellow">
                <span className="callout-dot relative h-2 w-2 rounded-full bg-brand-yellow" />
                تجهیزات تخصصی نظارت تصویری و امنیت صنعتی
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] text-brand-steel" dir="ltr">
                {scrambled}
              </span>
            </div>

            <MaskedHeading
              as="h1"
              lines={["نظارت مهندسی،", <span key="a" className="text-brand-yellow">امنیت بی‌وقفه</span>]}
              className="text-4xl leading-[1.3] font-black tracking-tight text-white sm:text-5xl lg:text-[54px]"
            />

            <div className="lg:hidden">{heroImage}</div>

            <h3 className="text-lg leading-relaxed font-semibold text-gray-200 sm:text-xl">
              طراحی و اجرای جامع‌ترین سیستم‌های دوربین مداربسته صنعتی و تجاری
            </h3>
            <p className="max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              بهره‌گیری از پیشرفته‌ترین سخت‌افزارهای نظارتی با هوش مصنوعی، دید در شب رنگی واقعی و ۳۶ ماه گارانتی تعویض
              طلایی در سراسر کشور. از مشاوره تخصصی تا نصب استاندارد کنار شما هستیم.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                onClick={() => navigate(ROUTES.products)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-brand-yellow px-6 py-3.5 text-sm font-extrabold text-brand-graphite shadow-yellow-glow transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand-yellow-hover active:scale-[0.97] sm:w-auto sm:text-base"
              >
                <span>مشاهده و برآورد محصولات</span>
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => navigate(ROUTES.consultation)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-steel/60 bg-brand-surface/80 px-6 py-3.5 text-sm font-bold text-white transition-[transform,border-color,background-color] duration-200 hover:border-brand-yellow hover:bg-brand-surface active:scale-[0.97] sm:w-auto sm:text-base"
              >
                <span>مشاوره فنی ویژه</span>
              </button>
            </div>

            <div className="grid max-w-lg grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-3 sm:gap-3">
              {[
                { icon: BadgeCheck, t: "۳۶ ماه گارانتی طلایی" },
                { icon: ShieldCheck, t: "تضمین ۱۰۰٪ اصالت" },
                { icon: MapPin, t: "نصب تخصصی سراسری" },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="flex items-center gap-2 text-xs text-gray-300 sm:text-sm">
                  <Icon className="h-4 w-4 shrink-0 text-brand-yellow" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* studio image (desktop) */}
          <Reveal delay={180} className="relative hidden lg:col-span-6 lg:block">
            {heroImage}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================ 2. SYSTEM FINDER =========================== */

function FinderBar() {
  return (
    <section id={HOME_SECTIONS.finder} className="relative z-20 -mt-16 px-4 sm:-mt-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SystemFinder />
      </div>
    </section>
  );
}

/* ============================= 3. CATEGORIES ============================= */

function Categories() {
  const navigate = useNavigate();
  return (
    <section id={HOME_SECTIONS.categories} className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <SectionKicker>۰۱ تا ۰۶ — دسترسی مهندسی به محصولات</SectionKicker>
          <h2 className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl">دسته‌بندی تخصصی تجهیزات</h2>
          <p className="mt-3 text-sm text-brand-steel">روی هر دسته بزنید تا فیلتر شده در کاتالوگ محصولات ببینید.</p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat, i) => {
            const Glyph = CATEGORY_GLYPHS[cat.key];
            return (
              <Reveal key={cat.key} delay={i * 70}>
                <button
                  onClick={() => navigate(`${ROUTES.products}?cat=${cat.key}`)}
                  className="group relative flex h-full w-full cursor-pointer flex-col items-center rounded-2xl border border-gray-200 bg-white p-4 text-center transition-[transform,border-color,box-shadow] duration-200 hover:border-brand-yellow hover:shadow-industrial active:scale-[0.98] sm:p-5"
                >
                  <span className="absolute top-3 left-3 text-xs font-extrabold text-brand-steel/60 transition-colors group-hover:text-brand-yellow">{cat.index}</span>
                  <span className="mb-3 flex h-16 w-16 items-center justify-center rounded-xl bg-brand-light transition-transform duration-300 group-hover:scale-105 sm:mb-4 sm:h-20 sm:w-20">
                    <Glyph />
                  </span>
                  <span className="text-sm font-bold text-brand-graphite">{cat.fa}</span>
                  <span className="mt-1 font-mono text-[11px] text-brand-steel" dir="ltr">
                    {cat.en}
                  </span>
                  <span className="mt-2 text-[10px] text-brand-steel/80">{toFa(cat.count)} کالا</span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================== 4. SOLUTIONS ============================= */

function Solutions() {
  const navigate = useNavigate();
  const spans = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-4",
    "md:col-span-7",
    "md:col-span-5",
  ];
  return (
    <section id={HOME_SECTIONS.solutions} className="bg-arch-grid-light bg-brand-light py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal>
            <span className="mb-3 inline-block rounded-md bg-brand-yellow px-3 py-1 text-xs font-bold text-brand-graphite">
              انتخاب هوشمند بر اساس محیط
            </span>
            <MaskedHeading
              lines={["دوربین مداربسته مناسب نیاز شما"]}
              className="text-2xl leading-[1.35] font-black text-brand-graphite sm:text-4xl"
            />
            <p className="mt-3 text-sm leading-7 text-brand-steel sm:text-base">
              راهکارهای نظارتی مهندسی‌شده بر اساس نوع کاربری، نور محیط و سطح امنیت مورد نیاز
            </p>
          </Reveal>
          <ActionLink variant="outline" onClick={() => navigate(ROUTES.solutions)}>
            مقایسه همه راهکارها
          </ActionLink>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {SOLUTIONS.map((s, i) => (
            <Reveal
              key={s.id}
              delay={i * 60}
              className={cn(
                "group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-brand-graphite p-5 shadow-industrial sm:min-h-[300px] sm:p-7",
                spans[i],
                i === 6 && "border-2 border-brand-yellow",
              )}
            >
              {i === 6 ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <Chip tone="yellow">اقتصادی و به‌صرفه</Chip>
                    <span className="text-xs font-bold text-brand-yellow">تخفیف تا ۲۰٪</span>
                  </div>
                  <div className="my-5">
                    <h3 className="text-xl font-black text-white sm:text-2xl">دوربین مداربسته ارزان</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-300">{s.intro}</p>
                  </div>
                  <div className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-gray-400">
                      شروع قیمت پکیج از <strong className="tnum text-sm text-white">۴,۹۰۰,۰۰۰ تومان</strong>
                    </span>
                    <button
                      onClick={() => navigate(ROUTES.packages)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-bold text-brand-graphite transition-[transform,background-color] duration-200 hover:bg-brand-yellow-hover active:scale-[0.97] sm:text-sm"
                    >
                      <span>مشاهده راهکارها</span>
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Img
                    src={s.image}
                    alt={s.title}
                    fallbackText={s.en}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite/95 via-brand-graphite/65 to-brand-graphite/25" />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-lg border border-white/15 bg-brand-graphite/85 px-3 py-1 text-xs font-bold text-brand-yellow backdrop-blur">
                      {s.badge}
                    </span>
                  </div>
                  <div className="relative z-10 mt-8 max-w-lg">
                    <h3 className="text-lg font-black text-white sm:text-2xl">{s.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-gray-200 sm:text-sm">{s.intro}</p>
                    <button
                      onClick={() => navigate(`${ROUTES.solutions}#${s.id}`)}
                      className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-bold text-brand-graphite transition-[transform,background-color] duration-200 hover:bg-brand-yellow-hover active:scale-[0.97] sm:text-sm"
                    >
                      <span>مشاهده راهکارها</span>
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                  </div>
                </>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== 5. PACKAGES ============================= */

function PackagesSection() {
  return (
    <section id={HOME_SECTIONS.packages} className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center">
          <SectionKicker>{`همخوانی کامل تجهیزات — ${toFa(PACKAGES.length)} پکیج آماده اجرا`}</SectionKicker>
          <MaskedHeading
            lines={["پکیج‌های دوربین مداربسته؛", "امنیت کامل، بدون پیچیدگی"]}
            className="mt-4 text-2xl leading-[1.45] font-black text-brand-graphite sm:text-4xl sm:leading-[1.4]"
          />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-brand-steel sm:text-base">
            به‌جای انتخاب جداگانه و ریسک عدم سازگاری قطعات، پکیج‌های آماده و تست‌شده مهندسی ایمن صنعت را انتخاب کنید.
          </p>
        </Reveal>
        <PackageGrid />
      </div>
    </section>
  );
}

/* ============================== 6. TECHNOLOGY ============================ */

const TECH_CARDS = [
  { icon: BrainCircuit, t: "تشخیص هوشمند مبتنی بر هوش مصنوعی (AI)", d: "تفکیک دقیق انسان و خودرو از حرکت برگ درختان یا حیوانات؛ حذف ۹۵٪ آلارم‌های کاذب." },
  { icon: ShieldCheck, t: "مقاومت محیطی IP67 و بدنه فلزی", d: "عایق‌بندی کامل در برابر باران شدید، گردوغبار صنعتی و دمای ۴۰- تا ۶۰+ درجه سانتی‌گراد." },
  { icon: Eye, t: "زاویه دید عریض و لنزهای موتوردار", d: "پوشش حداکثری محیط بدون نقاط کور با لنز ۲.۸ میلی‌متر یا زوم اپتیکال بدون افت کیفیت." },
  { icon: Blocks, t: "مقایسه سیستم‌های IP با آنالوگ (HD)", d: "دوربین‌های IP کیفیت 4K، کابل‌کشی PoE و هوش مصنوعی دارند؛ آنالوگ HD گزینه‌ای اقتصادی‌تر است." },
];

function Technology() {
  const navigate = useNavigate();
  return (
    <section id={HOME_SECTIONS.technology} className="bg-brand-graphite py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <SectionKicker tone="light">آموزش فنی و مقایسه فناوری‌ها</SectionKicker>
          <h2 className="mt-2 text-2xl font-black sm:text-4xl">فناوری‌های پیشرفته و دید در شب رنگی</h2>
          <p className="mt-2 text-sm text-gray-400">
            اسلایدر زیر را بکشید تا تفاوت تصویربرداری ColorVu 4K را با دید در شب سیاه‌وسفید معمولی (IR) ببینید.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <Reveal className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:order-1 lg:col-span-6">
            {TECH_CARDS.map(({ icon: Icon, t, d }) => (
              <div key={t} className="group rounded-2xl border border-white/10 bg-brand-surface p-5 transition hover:border-brand-yellow/50">
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow/15 text-brand-yellow transition group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-white">{t}</h3>
                <p className="mt-2 text-xs leading-6 text-gray-400">{d}</p>
              </div>
            ))}
            <button
              onClick={() => navigate(ROUTES.technology)}
              className="sm:col-span-2 flex items-center justify-between rounded-2xl border border-dashed border-brand-yellow/50 bg-brand-yellow/5 px-5 py-4 text-sm font-bold text-brand-yellow transition hover:bg-brand-yellow/10"
            >
              <span className="flex items-center gap-2">
                <Gauge className="h-4 w-4" /> جدول کامل مقایسه فناوری‌ها و محاسبه‌گر هارد
              </span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </Reveal>

          <Reveal delay={140} className="order-1 lg:order-2 lg:col-span-6">
            <CompareSlider base={IMG.night} overlay={IMG.night} />
            <div className="mt-3 flex flex-col gap-1 px-1 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
              <span>برای مقایسه، دستگیره زرد را به چپ و راست بکشید</span>
              <span className="font-mono text-brand-yellow" dir="ltr">
                F1.0 Super Aperture
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================= 7. BEST SELLERS =========================== */

function BestSellers() {
  const navigate = useNavigate();
  const items = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
  return (
    <section id={HOME_SECTIONS.bestsellers} className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <SectionKicker>تضمین اصالت کالا + گارانتی تعویض</SectionKicker>
            <h2 className="mt-1.5 text-2xl font-black text-brand-graphite sm:text-3xl">پرفروش‌ترین محصولات ایمن صنعت</h2>
          </Reveal>
          <ActionLink variant="outline" onClick={() => navigate(ROUTES.consultation)}>
            درخواست لیست قیمت همکاری
          </ActionLink>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProductCard product={p} dense />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================== 8. PROCESS ============================== */

function Process() {
  const navigate = useNavigate();
  return (
    <section id={HOME_SECTIONS.process} className="bg-brand-light py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <SectionKicker>استاندارد اجرایی ایمن صنعت</SectionKicker>
          <h2 className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl">مراحل اجرای پروژه و نصب تخصصی</h2>
        </Reveal>
        <div className="relative">
          <div className="absolute top-7 right-16 left-16 hidden h-0.5 bg-brand-steel/25 lg:block" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "۰۱", t: "مشاوره و بازدید حضوری", d: "بررسی دقیق محیط، شناخت نقاط آسیب‌پذیر و ارائه برآورد شفاف متناسب با بودجه شما." },
              { n: "۰۲", t: "طراحی نقشه و جانمایی", d: "انتخاب زاویه دید و لنز استاندارد جهت حذف کامل نقاط کور و تعیین مسیر کابل‌کشی." },
              { n: "۰۳", t: "نصب استاندارد و کابل‌کشی", d: "اجرای تمیز با داکت و لوله فلکسی، تنظیم رک و پیکربندی امن دستگاه ضبط و انتقال تصویر." },
              { n: "۰۴", t: "تست، تحویل و پشتیبانی", d: "آموزش کار با نرم‌افزار موبایل، تحویل کارت گارانتی ۳۶ ماهه و پشتیبانی فنی ۲۴/۷." },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 110} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-yellow text-xl font-black text-brand-graphite shadow-sm transition-transform duration-300 hover:scale-110">
                  {s.n}
                </div>
                <h3 className="text-base font-extrabold text-brand-graphite">{s.t}</h3>
                <p className="mt-2 max-w-xs text-xs leading-6 text-brand-steel sm:text-sm">{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <ActionLink variant="graphite" onClick={() => navigate(ROUTES.process)}>
            جزئیات فنی اجرا و استانداردها
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

/* =============================== 9. STATS ================================= */

function Stats() {
  return (
    <section className="border-y border-white/10 bg-brand-graphite py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center sm:gap-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <CounterStat value={s.value} suffix={s.suffix} className="text-3xl font-black text-brand-yellow sm:text-4xl lg:text-5xl" />
            <div className="mt-2 text-xs font-semibold text-gray-200 sm:text-sm">{s.label}</div>
            <div className="mt-1 font-mono text-[10px] text-brand-steel" dir="ltr">
              {s.sub}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ============================= 10. PROJECTS ============================== */

function Projects() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <SectionKicker>اعتماد صنایع، مجتمع‌ها و مشتریان سراسر کشور</SectionKicker>
          <h2 className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl">پروژه‌های اجرا شده و رضایت مشتریان</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CASE_STUDIES.map((c, i) => (
            <Reveal key={c.id} delay={i * 100}>
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-brand-light">
                <div className="relative h-44 overflow-hidden">
                  <Img src={c.image} alt={c.title} fallbackText={c.city} className="h-full w-full object-cover transition-transform duration-[1200ms] hover:scale-110" />
                  <div className="absolute top-3 right-3 rounded-md bg-brand-graphite/85 px-2 py-1 font-mono text-[10px] text-brand-yellow backdrop-blur" dir="ltr">
                    {c.scope.length > 22 ? `${c.scope.slice(0, 20)}…` : c.scope}
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-xs leading-6 text-brand-graphite sm:text-sm">{c.quote}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-gray-200 pt-3 text-center">
                    {c.metrics.map((m) => (
                      <div key={m.k}>
                        <div className="tnum text-sm font-black text-brand-graphite">{m.v}</div>
                        <div className="text-[10px] text-brand-steel">{m.k}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3">
                    <div>
                      <div className="text-sm font-bold text-brand-graphite">{c.person}</div>
                      <div className="text-xs text-brand-steel">{c.role}</div>
                    </div>
                    <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">تایید شده</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 border-t border-gray-100 pt-10">
          <p className="mb-6 text-center text-xs font-semibold text-brand-steel">تامین‌کننده مستقیم تجهیزات از برندهای معتبر جهانی</p>
          <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-3 lg:grid-cols-6" dir="ltr">
            {BRANDS.slice(0, 6).map((b) => (
              <div
                key={b}
                className="rounded-xl bg-brand-light/70 px-4 py-3 font-mono text-sm font-black tracking-widest text-brand-steel transition hover:bg-brand-light hover:text-brand-graphite"
              >
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ 11. CONSULTATION =========================== */

export function ConsultationForm({ compact = false }: { compact?: boolean }) {
  const { pushToast } = useShop();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState("مسکونی");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3) {
      pushToast("لطفاً نام و نام خانوادگی خود را کامل وارد کنید.", "warn");
      return;
    }
    if (!isPersianPhone(phone)) {
      pushToast("شماره تماس معتبر نیست. یک شماره ۱۱ رقمی با پیش‌شماره ۰۹ وارد کنید.", "warn");
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setDone(true);
      pushToast(`درخواست مشاوره برای ${name} با موفقیت ثبت شد. تا ۱۵ دقیقه آینده تماس می‌گیریم.`, "success");
      setName("");
      setPhone("");
    }, 900);
  }

  return (
    <form onSubmit={submit} className={cn("grid grid-cols-1 gap-3.5", compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-4")}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        required
        placeholder="نام و نام خانوادگی"
        className="w-full rounded-xl border border-white/15 bg-brand-surface px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-brand-yellow focus:outline-none"
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        type="tel"
        required
        dir="ltr"
        placeholder="0912 345 6789"
        className="w-full rounded-xl border border-white/15 bg-brand-surface px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-brand-yellow focus:outline-none"
      />
      <UkSelect
        value={type}
        onChange={setType}
        ariaLabel="نوع پروژه"
        prefix="نوع پروژه:"
        triggerClassName="px-4 py-3"
        options={[
          { value: "مسکونی", label: "مسکونی / ویلا" },
          { value: "تجاری", label: "مغازه / تجاری" },
          { value: "اداری", label: "شرکت / اداری" },
          { value: "صنعتی", label: "کارخانه / سوله صنعتی" },
        ]}
      />
      <button
        type="submit"
        disabled={busy}
        className="flex items-center justify-center gap-2 rounded-xl bg-brand-yellow px-6 py-3 text-sm font-extrabold text-brand-graphite shadow-yellow-glow transition hover:bg-brand-yellow-hover disabled:opacity-70"
      >
        {busy ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-graphite/40 border-t-brand-graphite" />
        ) : done ? (
          <>
            <BadgeCheck className="h-4 w-4" /> ثبت شد
          </>
        ) : (
          <>
            <Phone className="h-4 w-4" /> ثبت درخواست مشاوره
          </>
        )}
      </button>
    </form>
  );
}

function ConsultationBanner() {
  return (
    <section id={HOME_SECTIONS.consultation} className="bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl rounded-2xl border-r-4 border-brand-yellow bg-brand-graphite p-5 shadow-2xl sm:p-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="bg-arch-fine absolute inset-0 opacity-60" />
          <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-brand-yellow/10 blur-3xl" />
        </div>
        <div className="relative z-10">
          <div className="mb-6 max-w-2xl">
            <h2 className="text-xl font-black text-white sm:text-2xl">نیاز به مشاوره تخصصی و بازدید رایگان از محل دارید؟</h2>
            <p className="mt-2 text-xs leading-6 text-gray-300 sm:text-sm">
              شماره تماس خود را ثبت کنید تا مهندسان فنی ایمن صنعت در کمتر از ۱۵ دقیقه جهت انتخاب بهترین دوربین و برآورد
              دقیق هزینه با شما تماس بگیرند.
            </p>
          </div>
          <ConsultationForm />
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-gray-400">
            {["بازدید حضوری رایگان", "برآورد مکتوب و شفاف", "بدون تعهد خرید"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-brand-yellow" /> {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================ 12. BLOG =============================== */

function BlogTeaser() {
  const navigate = useNavigate();
  return (
    <section id={HOME_SECTIONS.blog} className="bg-brand-light py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <SectionKicker>مجله تخصصی ایمن صنعت</SectionKicker>
            <h2 className="mt-1.5 text-2xl font-black text-brand-graphite sm:text-3xl">راهنمای خرید و دانستنی‌های نظارتی</h2>
          </Reveal>
          <ActionLink variant="outline" onClick={() => navigate(ROUTES.blog)}>
            همه مقالات مجله ایمن
          </ActionLink>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ARTICLES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <button
                onClick={() => navigate(`${ROUTES.blog}/${a.slug}`)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white text-right transition hover:border-brand-yellow hover:shadow-industrial"
              >
                <div className="relative h-48 overflow-hidden">
                  <span className="absolute top-3 right-3 z-10 rounded-md bg-brand-graphite/85 px-2.5 py-1 text-[11px] font-bold text-brand-yellow">
                    {a.category}
                  </span>
                  <Img src={a.image} alt={a.title} fallbackText="IMEN MAGAZINE" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 text-xs text-brand-steel">زمان مطالعه: {a.readTime}</div>
                    <h3 className="text-base leading-7 font-extrabold text-brand-graphite transition group-hover:text-brand-steel">{a.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-brand-steel">{a.excerpt}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-graphite">
                    مطالعه مقاله <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== GUARANTEE BAR ============================ */

function PromiseBar() {
  const items = [
    { icon: ShieldCheck, t: "ضمانت اصالت کالا", d: "کد رهگیری و فاکتور رسمی برای همه تجهیزات" },
    { icon: Truck, t: "ارسال بیمه‌شده", d: "تهران همان روز، شهرستان ۲۴ تا ۷۲ ساعت" },
    { icon: MonitorSmartphone, t: "راه‌اندازی از راه دور", d: "تنظیم انتقال تصویر رایگان پس از نصب" },
    { icon: Sparkles, t: "بازدید رایگان محل", d: "کارشناس فنی در ۳۱ شهر سراسر کشور" },
  ];
  return (
    <section className="border-y border-gray-200 bg-white py-7 sm:py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:gap-6 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((it, i) => (
          <Reveal
            key={it.t}
            delay={i * 70}
            className="flex h-full flex-col items-center gap-2.5 rounded-2xl border border-gray-200/80 bg-brand-light/60 p-4 text-center sm:flex-row sm:items-start sm:gap-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-right"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-graphite text-brand-yellow sm:h-11 sm:w-11">
              <it.icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-extrabold text-brand-graphite sm:text-sm sm:font-bold">{it.t}</span>
              <span className="mt-1 block text-[11px] leading-5 text-brand-steel sm:text-xs sm:leading-6">{it.d}</span>
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================================= PAGE ================================== */

export default function Home() {
  return (
    <>
      <Hero />
      <FinderBar />
      <Categories />
      <Solutions />
      <PackagesSection />
      <Technology />
      <BestSellers />
      <Process />
      <Stats />
      <Projects />
      <ConsultationBanner />
      <PromiseBar />
      <BlogTeaser />
    </>
  );
}
