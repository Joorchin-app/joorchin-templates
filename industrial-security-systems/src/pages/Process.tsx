import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BadgeCheck, ClipboardCheck, Hammer, HardDrive, Ruler, ScanLine, Wrench } from "lucide-react";
import { cn } from "@/utils/cn";
import { toFa, toman } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { IMG } from "@/data/catalog";
import { CASE_STUDIES, INSTALL_STANDARDS, PROCESS_STEPS } from "@/data/editorial";
import { ActionLink, Chip, Img, MaskedHeading, PageHero, Reveal, SectionKicker } from "@/components/ui";
import { ConsultationForm } from "./Home";
import { useShop } from "@/store/shop";

const COST_ROWS = [
  { k: "تجهیزات (دوربین، ضبط، هارد)", v: 62, color: "bg-brand-graphite" },
  { k: "کابل‌کشی و متعلقات", v: 14, color: "bg-brand-yellow" },
  { k: "نیروی نصب و اجرا", v: 17, color: "bg-brand-steel" },
  { k: "پیکربندی و پشتیبانی", v: 7, color: "bg-brand-yellow-hover" },
];

const STEP_ICONS = [ClipboardCheck, Ruler, Wrench, BadgeCheck];

export default function Process() {
  const navigate = useNavigate();
  const { pushToast } = useShop();
  const [active, setActive] = useState(0);

  return (
    <>
      <PageHero
        index="06"
        kicker="Delivery & installation"
        title={["مراحل اجرا", <span key="y" className="text-brand-yellow">از بازدید تا ۳۶ ماه همراهی</span>]}
        lead="یک پروژه دوربین مداربسته فقط خرید دوربین نیست. مسیر اجرای ایمن صنعت در چهار مرحله شفاف، با زمان‌بندی مشخص و تحویل مکتوب تعریف شده است."
        bullets={[
          { k: "SURVEY", v: "همان روز" },
          { k: "DESIGN", v: "۲۴–۴۸ ساعت" },
          { k: "INSTALL", v: "۱–۴ روز" },
          { k: "WARRANTY", v: "۳۶ ماه" },
        ]}
        image={IMG.controlDesk}
      />

      {/* --------------------------- timeline --------------------------- */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="lg:col-span-4">
            <div className="sticky top-32">
              <SectionKicker>نقشه راه پروژه</SectionKicker>
              <MaskedHeading lines={["چهار مرحله، بدون ابهام"]} className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl" />
              <div className="mt-6 space-y-2">
                {PROCESS_STEPS.map((s, i) => (
                  <button
                    key={s.index}
                    onClick={() => setActive(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-3 text-right transition-all duration-300",
                      active === i ? "border-brand-yellow bg-brand-graphite text-white" : "border-gray-200 bg-white text-brand-graphite hover:border-brand-steel/50",
                    )}
                  >
                    <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-black", active === i ? "bg-brand-yellow text-brand-graphite" : "bg-brand-light text-brand-steel")}>
                      {s.index}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-bold">{s.title}</span>
                      <span className={cn("block text-[11px]", active === i ? "text-brand-yellow" : "text-brand-steel")}>{s.duration}</span>
                    </span>
                  </button>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-brand-light p-5">
                <p className="text-xs leading-6 text-brand-steel">
                  در پایان هر مرحله، خروجی مکتوب تحویل می‌گیرید: برآورد، نقشه جانمایی، گزارش نصب و چک‌لیست ۲۴ موردی تحویل.
                </p>
                <button
                  onClick={() => pushToast("چک‌لیست تحویل پروژه برای شما پیامک شد.", "success")}
                  className="mt-3 text-xs font-bold text-brand-graphite hover:text-brand-yellow-hover"
                >
                  دریافت نمونه چک‌لیست تحویل
                </button>
              </div>
            </div>
          </aside>

          <div className="space-y-8 lg:col-span-8">
            {PROCESS_STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <Reveal key={s.index} delay={i * 60}>
                  <article
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 sm:p-8",
                      active === i ? "border-brand-yellow shadow-industrial" : "border-gray-200",
                    )}
                  >
                    <span className="pointer-events-none absolute -top-6 -left-2 font-mono text-[110px] leading-none font-black text-brand-light select-none" dir="ltr">
                      {s.index}
                    </span>
                    <div className="relative">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-graphite text-brand-yellow">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h2 className="text-lg font-black text-brand-graphite sm:text-xl">{s.title}</h2>
                          <p className="font-mono text-[11px] tracking-[0.14em] text-brand-steel uppercase" dir="ltr">
                            {s.en} · {s.duration}
                          </p>
                        </div>
                      </div>
                      <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-steel">{s.desc}</p>
                      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <h3 className="mb-2 text-xs font-black tracking-wide text-brand-graphite uppercase">خروجی این مرحله</h3>
                          <ul className="space-y-2 text-xs text-brand-steel">
                            {s.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2">
                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" /> {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="mb-2 text-xs font-black tracking-wide text-brand-graphite uppercase">آنچه انجام می‌شود</h3>
                          <ul className="space-y-2 text-xs text-brand-steel">
                            {s.tools.map((d) => (
                              <li key={d} className="flex items-start gap-2">
                                <ScanLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-steel" /> {d}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------ standards + cost ------------------------ */}
      <section className="bg-arch-grid py-16 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <SectionKicker tone="light">استاندارد فنی ایمن صنعت</SectionKicker>
            <MaskedHeading lines={["عدد و متر، نه حدس"]} className="mt-2 text-2xl font-black sm:text-3xl" />
            <div className="mt-6 grid grid-cols-2 gap-3">
              {INSTALL_STANDARDS.map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-brand-surface p-4 transition hover:border-brand-yellow/50">
                  <div className="text-[11px] text-brand-steel">{s.label}</div>
                  <div className="tnum mt-1 text-base font-black text-brand-yellow">{s.value}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["داکت ضد UV", "لوله فلکسی", "باکس ضدآب", "UPS", "برچسب‌گذاری کابل‌ها", "تسترها"].map((t) => (
                <Chip key={t} tone="dark">
                  {t}
                </Chip>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-brand-surface p-6">
              <h3 className="flex items-center gap-2 text-sm font-black text-white">
                <Hammer className="h-4 w-4 text-brand-yellow" /> ساختار شفاف قیمت یک پروژه ۴ دوربین
              </h3>
              <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-brand-graphite">
                {COST_ROWS.map((r) => (
                  <span key={r.k} className={cn("h-full transition-all duration-700", r.color)} style={{ width: `${r.v}%` }} />
                ))}
              </div>
              <ul className="mt-5 space-y-3 text-xs">
                {COST_ROWS.map((r) => (
                  <li key={r.k} className="flex items-center justify-between gap-3 border-b border-white/5 pb-2">
                    <span className="flex items-center gap-2 text-gray-300">
                      <span className={cn("h-2.5 w-2.5 rounded-sm", r.color)} /> {r.k}
                    </span>
                    <span className="tnum font-black text-brand-yellow">{toFa(r.v)}٪</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-brand-graphite p-4">
                  <div className="text-brand-steel">پکیج ۴ دوربین فروشگاهی</div>
                  <div className="tnum mt-1 text-base font-black text-white">{toman(13500000)}</div>
                </div>
                <div className="rounded-xl bg-brand-graphite p-4">
                  <div className="flex items-center gap-1.5 text-brand-steel">
                    <HardDrive className="h-3.5 w-3.5 text-brand-yellow" /> هارد ۱ ترابایت بنفش
                  </div>
                  <div className="tnum mt-1 text-base font-black text-white">{toman(5400000)}</div>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-6 text-gray-400">
                در برآورد نهایی، هزینه بازدید و طراحی نقشه برای پروژه‌های بالای ۶ دوربین رایگان محاسبه می‌شود.
              </p>
              <div className="mt-5">
                <ActionLink onClick={() => navigate(ROUTES.consultation)}>دریافت برآورد اختصاصی</ActionLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------- executed work --------------------------- */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <SectionKicker>خروجی مراحل اجرا</SectionKicker>
            <MaskedHeading lines={["پروژه‌هایی که این مسیر را طی کرده‌اند"]} className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl" />
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CASE_STUDIES.map((c, i) => (
              <Reveal key={c.id} delay={i * 90}>
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-brand-light transition hover:shadow-industrial">
                  <div className="relative h-40 overflow-hidden">
                    <Img src={c.image} alt={c.title} fallbackText={c.city} className="h-full w-full object-cover transition-transform duration-[1400ms] hover:scale-110" />
                    <span className="absolute top-3 right-3 rounded-md bg-brand-graphite/85 px-2 py-1 font-mono text-[10px] text-brand-yellow" dir="ltr">
                      {c.city} / {c.year}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-sm font-black text-brand-graphite">{c.title}</h3>
                    <p className="mt-1 text-xs text-brand-steel">{c.scope}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3 text-[11px]">
                      {c.metrics.slice(0, 2).map((m) => (
                        <span key={m.k} className="text-center">
                          <span className="tnum block text-sm font-black text-brand-graphite">{m.v}</span>
                          <span className="text-brand-steel">{m.k}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------- cta ------------------------------- */}
      <section className="bg-brand-light px-4 py-14 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border-r-4 border-brand-yellow bg-brand-graphite p-6 shadow-2xl sm:p-10">
          <div className="bg-arch-fine pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-xl font-black text-white sm:text-2xl">پروژه شما از کدام مرحله شروع می‌شود؟</h2>
              <p className="mt-2 text-sm leading-7 text-gray-400">
                شماره تماس را بگذارید؛ کارشناس بازدید در همان روز با شما تماس می‌گیرد و برآورد مکتوب ظرف ۲۴ ساعت صادر
                می‌شود.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
