import { useMemo, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  Filler,
  PointElement,
  LineElement,
  RadialLinearScale,
  ArcElement,
} from "chart.js";
import { Calculator, Check, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, toFa } from "@/lib/format";
import { PACKAGES } from "@/data/catalog";
import { FAQS } from "@/data/editorial";
import SystemFinder from "@/components/SystemFinder";
import { PackageGrid } from "@/components/Cards";
import { MaskedHeading, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend, Filler, PointElement, LineElement, RadialLinearScale, ArcElement);

ChartJS.defaults.font.family = "Vazirmatn, sans-serif";
ChartJS.defaults.color = "#697681";

const DAYS: Record<string, number> = {
  "pkg-home": 12,
  "pkg-shop": 20,
  "pkg-smallbiz": 25,
  "pkg-garden": 35,
  "pkg-office": 30,
  "pkg-factory": 45,
};

const SPEC_ROWS: { key: keyof (typeof PACKAGES)[number]["specs"]; label: string }[] = [
  { key: "recorder", label: "دستگاه ضبط" },
  { key: "channels", label: "کانال‌ها" },
  { key: "storage", label: "فضای ذخیره" },
  { key: "night", label: "دید در شب" },
  { key: "cabling", label: "کابل‌کشی" },
  { key: "app", label: "اپلیکیشن" },
  { key: "coverage", label: "پوشش فضا" },
  { key: "warranty", label: "گارانتی" },
];

export default function Packages() {
  const [metric, setMetric] = useState<"days" | "perCamera" | "savings">("days");
  const { pushToast } = useShop();

  const chart = useMemo(() => {
    const values = PACKAGES.map((p) =>
      metric === "days" ? DAYS[p.id] : metric === "perCamera" ? Math.round(p.price / p.cameraCount / 1000) : Math.round(p.savings / 1000),
    );
    return {
      labels: PACKAGES.map((p) => p.cameras.replace("دوربین", "").trim() + " دوربین"),
      data: {
        labels: PACKAGES.map((p) => p.name.replace("پکیج ", "").slice(0, 18)),
        datasets: [
          {
            label:
              metric === "days"
                ? "روزهای ضبط روی هارد"
                : metric === "perCamera"
                  ? "هزینه هر کانال (هزار تومان)"
                  : "صرفه‌جویی نسبت به خرید تفکیکی (هزار تومان)",
            data: values,
            backgroundColor: PACKAGES.map((p) => (p.popular ? "#F2C230" : "#20252B")),
            hoverBackgroundColor: PACKAGES.map((p) => (p.popular ? "#E0B020" : "#2A3038")),
            borderRadius: 8,
            maxBarThickness: 52,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 700 },
        plugins: {
          legend: { display: false },
          tooltip: {
            rtl: true,
            textDirection: "rtl" as const,
            backgroundColor: "#20252B",
            titleFont: { weight: "bold" as const },
            padding: 12,
            displayColors: false,
            callbacks: {
              label: (ctx: { parsed: { y: number } }) =>
                metric === "days" ? `${toFa(ctx.parsed.y)} روز` : `${faNumber(ctx.parsed.y * 1000)} تومان`,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 } } },
          y: { grid: { color: "rgba(105,118,129,.15)" }, border: { display: false }, ticks: { font: { size: 11 } } },
        },
      },
      raw: values,
    };
  }, [metric]);

  return (
    <>
      <section className="bg-arch-grid relative overflow-hidden pt-24 pb-16 text-white lg:pt-28">
        <div className="pointer-events-none absolute -top-28 right-0 h-[440px] w-[440px] rounded-full bg-brand-yellow/10 blur-3xl" />
        <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionKicker tone="light">کاتالوگ ۰۳ — ست‌های مهندسی‌شده</SectionKicker>
              <MaskedHeading
                lines={["پکیج‌های آماده ایمن صنعت", <span key="a" className="text-brand-yellow">یک خرید، یک سیستم هماهنگ</span>]}
                className="mt-3 text-3xl leading-[1.22] font-black sm:text-4xl lg:text-[46px]"
              />
              <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                هر پکیج بر اساس تعداد دوربین، پهنای باند دستگاه ضبط، حجم هارد و نوع کابل انتخاب شده است. نتیجه: بدون
                عدم‌سازگاری، بدون هزینه پنهان، ۱۰ تا ۲۰٪ ارزان‌تر از خرید تفکیکی.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-brand-surface/70 p-5">
                <div className="flex items-center gap-2 text-brand-yellow">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-sm font-bold">چرا پکیج؟</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-gray-300">
                  {[
                    "تطبیق کانال DVR/NVR با تعداد دوربین و بیت‌ریت",
                    "هارد بنفش اصلی با سایز محاسبه‌شده برای روزهای ضبط",
                    "کافی بودن آمپر منبع تغذیه و متر کابل",
                    "گارانتی یکپارچه ۳۶ ماهه روی کل سیستم",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-20 -mt-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SystemFinder compact />
        </div>
      </section>

      {/* ------------------------------ package grid ------------------------------ */}
      <section id="packages" className="scroll-mt-28 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PackageGrid />
        </div>
      </section>

      {/* --------------------------- chart + compare table ------------------------- */}
      <section className="bg-arch-grid-light bg-brand-light py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionKicker>تحلیل عددی پکیج‌ها</SectionKicker>
              <h2 className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl">مقایسه روزهای ضبط، هزینه هر کانال و صرفه‌جویی</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { key: "days", label: "روزهای ضبط" },
                { key: "perCamera", label: "هزینه هر کانال" },
                { key: "savings", label: "صرفه‌جویی" },
              ].map((m) => (
                <button
                  key={m.key}
                  onClick={() => setMetric(m.key as typeof metric)}
                  className={cn(
                    "rounded-xl px-4 py-2 text-xs font-bold transition",
                    metric === m.key ? "bg-brand-graphite text-brand-yellow" : "bg-white text-brand-graphite hover:bg-gray-200",
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="rounded-2xl border border-gray-200 bg-white p-5 shadow-industrial sm:p-7">
            <div className="h-[320px]">
              <Bar data={chart.data as never} options={chart.options as never} />
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-brand-steel">
              <Calculator className="h-4 w-4 text-brand-yellow" />
              ارقام بر مبنای ضبط پیوسته با فشرده‌سازی H.265+ و بیت‌ریت استاندارد هر رزولوشن محاسبه شده‌اند.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-industrial">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-right text-xs">
                <thead>
                  <tr className="bg-brand-graphite text-white">
                    <th className="p-4 font-bold">مشخصه فنی</th>
                    {PACKAGES.map((p) => (
                      <th key={p.id} className={cn("p-4 font-black", p.popular && "text-brand-yellow")}>
                        {p.name.replace("پکیج ", "")}
                        {p.oldPrice && <span className="tnum mt-1 block text-[10px] font-medium text-gray-400 line-through">{faNumber(p.oldPrice)}</span>}
                        <span className="tnum mt-0.5 block text-[11px] text-brand-yellow">{faNumber(p.price)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SPEC_ROWS.map((row, i) => (
                    <tr key={row.key} className={cn("border-t border-gray-100", i % 2 === 1 && "bg-brand-light/50")}>
                      <td className="p-4 font-bold text-brand-steel">{row.label}</td>
                      {PACKAGES.map((p) => (
                        <td key={p.id} className="p-4 text-brand-graphite">
                          {p.specs[row.key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-gray-200 bg-brand-light">
                    <td className="p-4 font-bold text-brand-steel">فضای پیشنهادی</td>
                    {PACKAGES.map((p) => (
                      <td key={p.id} className="flex flex-wrap gap-1 p-4">
                        {p.ideal.slice(0, 2).map((x) => (
                          <span key={x} className="rounded bg-white px-2 py-1 text-[10px] font-bold text-brand-graphite ring-1 ring-gray-200">
                            {x}
                          </span>
                        ))}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------- faq ---------------------------------- */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <SectionKicker>سوال‌های پرتکرار درباره پکیج‌ها</SectionKicker>
            <h2 className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl">قبل از خرید پکیج بخوانید</h2>
          </Reveal>
          <div className="space-y-3">
            {FAQS.slice(0, 5).map((f, i) => (
              <FaqItem key={f.q} {...f} index={i} onAsk={pushToast} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqItem({ q, a, index, onAsk }: { q: string; a: string; index: number; onAsk?: (m: string, t?: "info") => void }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className={cn("overflow-hidden rounded-2xl border bg-white transition-colors", open ? "border-brand-yellow" : "border-gray-200 hover:border-brand-steel/40")}>
      <button onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-4 p-4 text-right">
        <span className="flex items-center gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-light font-mono text-[11px] font-black text-brand-graphite" dir="ltr">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm font-bold text-brand-graphite">{q}</span>
        </span>
        <span className={cn("shrink-0 text-lg text-brand-steel transition-transform duration-300", open && "rotate-45 text-brand-yellow")}>+</span>
      </button>
      <div className={cn("grid transition-all duration-300", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden">
          <p className="px-4 pb-2 pl-14 text-xs leading-7 text-brand-steel sm:text-sm">{a}</p>
          <div className="px-4 pb-4 pl-14">
            <button
              onClick={() => onAsk?.("پاسخ کارشناس فنی برای این سوال در مسیر چت پشتیبانی ارسال شد.", "info")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-[11px] font-bold text-brand-graphite transition hover:border-brand-yellow hover:bg-brand-light"
            >
              پرسیدن از کارشناس
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
