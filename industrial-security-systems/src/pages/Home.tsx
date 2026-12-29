import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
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
import heroCameras from "@/assets/hero-cameras.jpg";
import { cn } from "@/utils/cn";
import { toFa } from "@/lib/format";
import { useScramble } from "@/lib/motion";
import { HOME_SECTIONS, ROUTES } from "@/lib/nav";
import { BRANDS, CATEGORIES, IMG, PACKAGES, PRODUCTS, SOLUTIONS, STATS } from "@/data/catalog";
import { ARTICLES, CASE_STUDIES } from "@/data/editorial";
import { CATEGORY_GLYPHS } from "@/components/glyphs";
import CompareSlider from "@/components/CompareSlider";
import SystemFinder from "@/components/SystemFinder";
import { PackageGrid, ProductCard } from "@/components/Cards";
import { ActionLink, Chip, CounterStat, CornerMarks, Img, MaskedHeading, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";
import { isPersianPhone } from "@/lib/format";

/* ================================ 1. HERO ================================ */

function Hero() {
  const navigate = useNavigate();
  const scrambled = useScramble("AI-SURVEILLANCE / COLORVU 4K / IP67", true, 28);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const callouts = [
    { x: 322, y: 126, lx: "64.5%", ly: "17%", label: "[کیفیت 4K UHD]", anchor: "right" as const },
    { x: 366, y: 348, lx: "71%", ly: "79%", label: "[تشخیص هوش مصنوعی AI]", anchor: "right" as const },
    { x: 210, y: 368, lx: "2%", ly: "85%", label: "[دید در شب ۱۰۰ متری]", anchor: "left" as const },
  ];

  return (
    <section id={HOME_SECTIONS.top} className="bg-arch-grid relative overflow-hidden pt-12 pb-28 text-white lg:pt-16 lg:pb-36">
      <div className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-brand-yellow/10 blur-3xl" />
      <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
      <CornerMarks className="hidden lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-6 space-y-6">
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
              className="text-4xl leading-[1.2] font-black tracking-tight text-white sm:text-5xl lg:text-[54px]"
            />

            <h3 className="text-lg leading-relaxed font-semibold text-gray-200 sm:text-xl">
              طراحی و اجرای جامع‌ترین سیستم‌های دوربین مداربسته صنعتی و تجاری
            </h3>
            <p className="max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              بهره‌گیری از پیشرفته‌ترین سخت‌افزارهای نظارتی با هوش مصنوعی، دید در شب رنگی واقعی و ۳۶ ماه گارانتی تعویض
              طلایی در سراسر کشور. از مشاوره تخصصی تا نصب استاندارد کنار شما هستیم.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => navigate(ROUTES.products)}
                className="inline-flex -translate-y-0 items-center gap-2.5 rounded-xl bg-brand-yellow px-6 py-3.5 text-sm font-extrabold text-brand-graphite shadow-yellow-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-yellow-hover sm:text-base"
              >
                <span>مشاهده و برآورد محصولات</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => navigate(ROUTES.consultation)}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-steel/60 bg-brand-surface/80 px-6 py-3.5 text-sm font-bold text-white transition hover:border-brand-yellow hover:bg-brand-surface sm:text-base"
              >
                <span>مشاوره فنی ویژه</span>
              </button>
            </div>

            <div className="grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-4">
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

          {/* studio image + blueprint callouts */}
          <Reveal delay={180} className="relative lg:col-span-6">
            <div className="relative flex aspect-[4/3] w-full items-center justify-center">
              <img
                src={heroCameras}
                alt="دوربین مداربسته اسپیددام و بالت صنعتی ایمن صنعت"
                className="h-full w-full select-none object-contain"
                style={{
                  WebkitMaskImage: "radial-gradient(ellipse 84% 82% at 50% 50%, #000 62%, transparent 100%)",
                  maskImage: "radial-gradient(ellipse 84% 82% at 50% 50%, #000 62%, transparent 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 58%, #20252B 100%)" }} />

              <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox="0 0 600 450" fill="none">
                <line x1="20" y1="36" x2="580" y2="36" stroke="#697681" strokeOpacity="0.16" />
                <line x1="20" y1="414" x2="580" y2="414" stroke="#697681" strokeOpacity="0.16" />
                <path d="M52 28v16M44 36h16" stroke="#697681" strokeOpacity="0.45" strokeWidth="1.2" />
                <path d="M52 406v16M44 414h16" stroke="#697681" strokeOpacity="0.45" strokeWidth="1.2" />
                {[
                  "322,126 356,92 384,92",
                  "366,348 402,388 424,388",
                  "210,368 176,406 146,406",
                ].map((pts, i) => (
                  <polyline
                    key={pts}
                    points={pts}
                    stroke="#9CA3AF"
                    strokeOpacity="0.85"
                    strokeWidth="1.25"
                    className="draw-line"
                    style={{ ["--dash-len" as string]: "220", animationDelay: `${700 + i * 220}ms` }}
                  />
                ))}
                {callouts.map((c) => (
                  <circle key={c.label} cx={c.x} cy={c.y} r="3.5" fill="#20252B" stroke="#F2C230" strokeWidth="1.8" />
                ))}
              </svg>

              {callouts.map((c) => (
                <span
                  key={c.label}
                  dir="ltr"
                  className={cn(
                    "absolute z-20 text-[11px] font-semibold whitespace-nowrap text-gray-200 drop-shadow sm:text-xs",
                    c.anchor === "left" ? "text-left" : "text-right",
                  )}
                  style={{ left: c.lx, top: c.ly }}
                >
                  {c.label}
                </span>
              ))}

              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-lg border border-white/10 bg-brand-graphite/80 px-2.5 py-1.5 font-mono text-[10px] text-gray-300 backdrop-blur" dir="ltr">
                <span className="rec-blink h-2 w-2 rounded-full bg-red-500" />
                REC {clock || "--:--:--"}
              </div>
            </div>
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
                  className="group relative flex h-full w-full flex-col items-center rounded-2xl border border-gray-200 bg-white p-5 text-center transition hover:border-brand-yellow hover:shadow-industrial"
                >
                  <span className="absolute top-3 left-3 text-xs font-extrabold text-brand-steel/60 transition group-hover:text-brand-yellow">{cat.index}</span>
                  <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-xl bg-brand-light transition-transform duration-300 group-hover:scale-105">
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
              className="text-2xl font-black text-brand-graphite sm:text-4xl"
            />
            <p className="mt-2 text-sm text-brand-steel sm:text-base">
              راهکارهای نظارتی مهندسی‌شده بر اساس نوع کاربری، نور محیط و سطح امنیت مورد نیاز
            </p>
          </Reveal>
          <ActionLink variant="outline" onClick={() => navigate(ROUTES.solutions)}>
            مقایسه همه راهکارها
          </ActionLink>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.id} delay={i * 60} className={cn("group relative flex flex-col justify-end overflow-hidden rounded-2xl p-6 shadow-industrial", spans[i], i === 6 && "bg-brand-graphite border-2 border-brand-yellow sm:p-7")}>
              {i === 6 ? (
                <>
                  <div className="flex items-center justify-between">
                    <Chip tone="yellow">اقتصادی و به‌صرفه</Chip>
                    <span className="text-xs font-bold text-brand-yellow">تخفیف تا ۲۰٪</span>
                  </div>
                  <div className="my-4">
                    <h3 className="text-xl font-black text-white sm:text-2xl">دوربین مداربسته ارزان</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-300">{s.intro}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-xs text-gray-400">
                      شروع قیمت پکیج از <strong className="tnum text-sm text-white">۴,۹۰۰,۰۰۰ تومان</strong>
                    </span>
                    <button
                      onClick={() => navigate(ROUTES.packages)}
                      className="rounded-xl bg-brand-yellow px-4 py-2 text-xs font-bold text-brand-graphite transition hover:bg-brand-yellow-hover"
                    >
                      مشاهده راهکارها
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Img
                    src={s.image}
                    alt={s.title}
                    fallbackText={s.en}
                    className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite via-brand-graphite/65 to-brand-graphite/20" />
                  <span className="absolute top-5 right-5 rounded-lg border border-white/15 bg-brand-graphite/85 px-3 py-1 text-xs font-bold text-brand-yellow backdrop-blur">
                    {s.badge}
                  </span>
                  <div className="relative z-10 max-w-lg">
                    <h3 className="text-lg font-black text-white sm:text-2xl">{s.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-gray-200 sm:text-sm">{s.intro}</p>
                    <button
                      onClick={() => navigate(`${ROUTES.solutions}#${s.id}`)}
                      className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-bold text-brand-graphite transition hover:bg-brand-yellow-hover sm:text-sm"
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
        <Reveal className="mx-auto mb-10 max-w-3xl text-center">
          <SectionKicker>{`همخوانی کامل تجهیزات — ${toFa(PACKAGES.length)} پکیج آماده اجرا`}</SectionKicker>
          <MaskedHeading
            lines={["پکیج‌های دوربین مداربسته؛", "امنیت کامل، بدون پیچیدگی"]}
            className="mt-2 text-2xl font-black text-brand-graphite sm:text-4xl"
          />
          <p className="mt-3 text-sm text-brand-steel sm:text-base">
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
            <div className="mt-3 flex items-center justify-between px-1 text-xs text-gray-400">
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
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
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
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="w-full rounded-xl border border-white/15 bg-brand-surface px-4 py-3 text-sm text-white focus:border-brand-yellow focus:outline-none"
      >
        <option value="مسکونی">نوع پروژه: مسکونی / ویلا</option>
        <option value="تجاری">نوع پروژه: مغازه / تجاری</option>
        <option value="اداری">نوع پروژه: شرکت / اداری</option>
        <option value="صنعتی">نوع پروژه: کارخانه / سوله صنعتی</option>
      </select>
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
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border-r-4 border-brand-yellow bg-brand-graphite p-6 shadow-2xl sm:p-10">
        <div className="bg-arch-fine pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-brand-yellow/10 blur-3xl" />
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
    <section className="border-y border-gray-200 bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 70} className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-graphite text-brand-yellow">
              <it.icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-brand-graphite">{it.t}</span>
              <span className="mt-1 block text-xs leading-6 text-brand-steel">{it.d}</span>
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
