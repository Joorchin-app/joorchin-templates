import { useMemo, useState } from "react";
import { Bar, Radar } from "react-chartjs-2";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Tooltip,
} from "chart.js";
import { BrainCircuit, Database, Eye, Moon, Radio, ShieldCheck, Sparkles, Speaker, Sun, ThermometerSnowflake, Wifi } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, toFa } from "@/lib/format";
import { IMG } from "@/data/catalog";
import { RESOLUTIONS, SYSTEM_COMPARE, TECHNOLOGIES } from "@/data/editorial";
import CompareSlider from "@/components/CompareSlider";
import { ActionLink, Chip, Img, MaskedHeading, PageHero, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";

ChartJS.register(ArcElement, BarElement, CategoryScale, Filler, Legend, LinearScale, LineElement, PointElement, RadialLinearScale, Tooltip);
ChartJS.defaults.font.family = "Vazirmatn, sans-serif";
ChartJS.defaults.color = "#9CA3AF";

const ICONS = {
  brain: BrainCircuit,
  shield: ShieldCheck,
  eye: Eye,
  moon: Moon,
  wifi: Wifi,
  database: Database,
  audio: Speaker,
  thermal: ThermometerSnowflake,
} as const;

const NIGHT_TABLE = [
  { tech: "IR معمولی (850nm)", image: "سیاه‌وسفید", range: "۲۰ تا ۴۰ متر", best: "انبار، پارکینگ", glow: "نور قرمز نامحسوس" },
  { tech: "EXIR / Smart IR", image: "سیاه‌وسفید یکنواخت", range: "۴۰ تا ۸۰ متر", best: "محوطه و درب", glow: "بدون اشباع چهره" },
  { tech: "Starlight", image: "رنگی در نور کم", range: "۳۰ تا ۶۰ متر", best: "خیابان با نور کم", glow: "نیاز به نور محیط" },
  { tech: "ColorVu", image: "رنگی واقعی", range: "۳۰ متر نور سفید", best: "منزل، فروشگاه", glow: "تشخیص رنگ لباس/خودرو" },
];

export default function Technology() {
  const { pushToast } = useShop();
  const [cameras, setCameras] = useState(4);
  const [res, setRes] = useState("4mp");
  const [hours, setHours] = useState(24);
  const [motion, setMotion] = useState(60);

  const calc = useMemo(() => {
    const bitrate = RESOLUTIONS.find((r) => r.key === res)!.bitrate; // Mbps
    const activeRatio = motion / 100;
    const gbPerDay = cameras * bitrate * 0.108 * hours * activeRatio; // H.265 baseline
    const compressed = gbPerDay * 0.62; // H.265+
    const days30 = compressed * 30;
    const hdd = days30 <= 600 ? 1 : days30 <= 1200 ? 2 : days30 <= 2500 ? 4 : 6;
    return { bitrate, gbPerDay: Math.round(compressed), retention: Math.round(days30 / Math.max(compressed, 1)), hdd, days30: Math.round(days30 / 1024) };
  }, [cameras, res, hours, motion]);

  const chartData = useMemo(
    () => ({
      labels: ["۲ دوربین", "۴ دوربین", "۶ دوربین", "۸ دوربین", "۱۶ دوربین"],
      datasets: [
        {
          label: "حجم روزانه (GB)",
          data: [2, 4, 6, 8, 16].map((n) => Math.round(n * calc.bitrate * 0.108 * hours * (motion / 100) * 0.62)),
          backgroundColor: "#F2C230",
          borderRadius: 6,
          maxBarThickness: 44,
        },
      ],
    }),
    [calc.bitrate, hours, motion],
  );

  const radar = useMemo(
    () => ({
      labels: SYSTEM_COMPARE.map((r) => r.feature),
      datasets: [
        {
          label: "دوربین تحت شبکه IP",
          data: SYSTEM_COMPARE.map((r) => r.ip),
          backgroundColor: "rgba(242,194,48,.22)",
          borderColor: "#F2C230",
          pointBackgroundColor: "#F2C230",
          borderWidth: 2,
        },
        {
          label: "آنالوگ HD (Turbo)",
          data: SYSTEM_COMPARE.map((r) => r.analog),
          backgroundColor: "rgba(105,118,129,.18)",
          borderColor: "#9CA3AF",
          pointBackgroundColor: "#9CA3AF",
          borderWidth: 2,
        },
      ],
    }),
    [],
  );

  return (
    <>
      <PageHero
        index="05"
        kicker="Technology deep dive"
        title={["فناوری‌ها", <span key="y" className="text-brand-yellow">پشت هر تصویر باکیفیت</span>]}
        lead="از دیافراگم F1.0 و هوش مصنوعی تا استاندارد IP67 و فشرده‌سازی H.265+. همه آنچه در انتخاب دوربین برای محیط شما تعیین‌کننده است، به زبان مهندسی و عدد."
        bullets={[
          { k: "COLORVU", v: "0.001 Lux" },
          { k: "AI FILTER", v: "−۹۵٪ آلارم" },
          { k: "H.265+", v: "−۵۰٪ فضا" },
          { k: "RATING", v: "IP67 / IK10" },
        ]}
        image={IMG.controlRoom}
      />

      {/* ------------------------------- slider ------------------------------- */}
      <section className="bg-brand-graphite py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <CompareSlider base={IMG.night} overlay={IMG.night} className="aspect-[16/10]" />
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-gray-400">
                <span>دستگیره زرد را بکشید یا با کلیدهای جهت‌دار جابه‌جا کنید</span>
                <span className="font-mono text-brand-yellow" dir="ltr">
                  F1.0 Super Aperture
                </span>
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5 space-y-4">
              <SectionKicker tone="light">دید در شب رنگی</SectionKicker>
              <MaskedHeading lines={["شب، بدون سیاه‌وسفید"]} className="text-2xl font-black sm:text-3xl" />
              <p className="text-sm leading-7 text-gray-400">
                در دوربین‌های معمولی، IR فقط بازتاب‌ها را برمی‌گرداند؛ رنگ لباس، رنگ خودرو و چهره در شب از بین می‌رود.
                ColorVu با دیافراگم F1.0، سنسور بزرگ‌تر و نور سفید هوشمند، تصویر رنگی واقعی ثبت می‌کند — همان چیزی که
                برای شناسایی در بازجویی لازم دارید.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Sun, k: "حداقل نور", v: "0.001 Lux" },
                  { icon: Moon, k: "برد نور سفید", v: "۳۰ متر" },
                  { icon: Sparkles, k: "تشخیص رنگ", v: "۱۰۰٪" },
                  { icon: ShieldCheck, k: "مصرف", v: "کمتر از ۸W" },
                ].map(({ icon: Icon, k, v }) => (
                  <div key={k} className="rounded-xl border border-white/10 bg-brand-surface p-4">
                    <Icon className="h-4 w-4 text-brand-yellow" />
                    <div className="mt-2 text-[11px] text-brand-steel">{k}</div>
                    <div className="tnum text-sm font-black text-white">{v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------- tech grid ------------------------------ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-12 max-w-2xl">
            <SectionKicker>۰۸ فناوری کلیدی</SectionKicker>
            <MaskedHeading lines={["هر ویژگی، یک تصمیم مهندسی"]} className="mt-2 text-2xl font-black text-brand-graphite sm:text-4xl" />
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNOLOGIES.map((t, i) => {
              const Icon = ICONS[t.icon] ?? Radio;
              return (
                <Reveal key={t.id} delay={i * 60}>
                  <div className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow hover:shadow-industrial">
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-graphite text-brand-yellow transition group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.14em] text-brand-steel uppercase" dir="ltr">
                        {t.en}
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm leading-6 font-extrabold text-brand-graphite">{t.name}</h3>
                    <p className="mt-2 flex-1 text-xs leading-6 text-brand-steel">{t.desc}</p>
                    <div className="mt-4 flex items-center justify-between rounded-lg bg-brand-light px-3 py-2">
                      <span className="text-[11px] text-brand-steel">{t.metric.label}</span>
                      <span className="tnum text-sm font-black text-brand-graphite">{t.metric.value}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-[11px] text-brand-steel">
                      {t.points.map((p) => (
                        <li key={p} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-yellow" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------- IP vs analog chart ------------------------- */}
      <section className="bg-arch-grid-light bg-brand-light py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            <SectionKicker>مقایسه سیستم‌ها</SectionKicker>
            <MaskedHeading lines={["IP یا آنالوگ HD؟"]} className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl" />
            <p className="mt-4 text-sm leading-7 text-brand-steel">
              امتیازها بر پایه تجربه اجرایی ایمن صنعت در ۱,۵۰۰ پروژه بین ۱ تا ۱۰۰ نرمال‌سازی شده‌اند. اگر پروژه تازه است و
              به هوش مصنوعی نیاز دارید، IP جلو می‌گیرد؛ اگر کابل‌کشی کواکسیال آماده دارید، آنالوگ هزینه را نصف می‌کند.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white">
              {SYSTEM_COMPARE.map((r, i) => (
                <div key={r.feature} className={cn("flex items-center justify-between gap-4 border-b border-gray-100 p-4 last:border-0", i % 2 === 1 && "bg-brand-light/50")}>
                  <div>
                    <div className="text-xs font-bold text-brand-graphite">{r.feature}</div>
                    <div className="mt-1 flex gap-3 text-[10px] text-brand-steel">
                      <span>آنالوگ: {r.noteA}</span>
                      <span>IP: {r.noteB}</span>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="tnum rounded bg-brand-steel/15 px-1.5 py-0.5 text-[10px] font-bold text-brand-graphite" dir="ltr">
                      {r.analog}
                    </span>
                    <span className="tnum rounded bg-brand-yellow px-1.5 py-0.5 text-[10px] font-black text-brand-graphite" dir="ltr">
                      {r.ip}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-industrial sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-black text-brand-graphite">نمودار راداری مقایسه دو معماری</h3>
                <Chip>۶ محور</Chip>
              </div>
              <div className="h-[380px]">
                <Radar data={radar as never} options={{ maintainAspectRatio: false, plugins: { legend: { position: "bottom", rtl: true, labels: { boxWidth: 12, padding: 16 } } }, scales: { r: { min: 0, max: 100, ticks: { display: false }, grid: { color: "rgba(105,118,129,.2)" }, angleLines: { color: "rgba(105,118,129,.2)" }, pointLabels: { font: { size: 11 } } } } } as never} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------- storage calculator ------------------------- */}
      <section className="bg-brand-graphite py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <SectionKicker tone="light">ابزار مهندسی</SectionKicker>
            <MaskedHeading lines={["محاسبه‌گر فضای هارد", <span key="y" className="text-brand-yellow">چند روز فیلم نگه می‌دارید؟</span>]} className="mt-2 text-2xl font-black sm:text-4xl" />
            <p className="mt-3 text-sm leading-7 text-gray-400">
              تعداد دوربین، رزولوشن، ساعت ضبط فعال و درصد زمان‌های پرتحرک را تنظیم کنید تا حجم روزانه، روزهای ضبط روی
              هارد ۱ و ۲ ترابایت و سایز هارد پیشنهادی را ببینید.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal className="rounded-2xl border border-white/10 bg-brand-surface p-5 lg:col-span-5 sm:p-7">
              <div className="space-y-6">
                <Slider label="تعداد دوربین" value={cameras} min={1} max={32} onChange={setCameras} suffix=" دوربین" />
                <div>
                  <p className="mb-2 text-xs text-gray-400">رزولوشن هر دوربین</p>
                  <div className="grid grid-cols-4 gap-2">
                    {RESOLUTIONS.map((r) => (
                      <button
                        key={r.key}
                        onClick={() => setRes(r.key)}
                        className={cn(
                          "rounded-xl border px-2 py-2.5 text-[11px] font-bold transition",
                          res === r.key ? "border-brand-yellow bg-brand-yellow text-brand-graphite" : "border-white/15 text-gray-300 hover:border-brand-yellow/60",
                        )}
                      >
                        {r.label.replace(" مگاپیکسل", "MP").replace("مگاپیکسل", "MP")}
                      </button>
                    ))}
                  </div>
                </div>
                <Slider label="ساعت ضبط در روز" value={hours} min={6} max={24} onChange={setHours} suffix=" ساعت" />
                <Slider label="درصد زمان‌های پرتحرک (ضبط با تشخیص حرکت)" value={motion} min={20} max={100} onChange={setMotion} suffix="٪" />
              </div>

              <dl className="mt-7 grid grid-cols-2 gap-3">
                {[
                  { k: "حجم روزانه", v: `${faNumber(calc.gbPerDay)} گیگ` },
                  { k: "روزهای ضبط (هارد ۱TB)", v: `${toFa(Math.max(1, Math.floor(1024 / calc.gbPerDay)))} روز` },
                  { k: "روزهای ضبط (هارد ۲TB)", v: `${toFa(Math.max(1, Math.floor(2048 / calc.gbPerDay)))} روز` },
                  { k: "هارد پیشنهادی", v: `${toFa(calc.hdd)} TB بنفش` },
                ].map((x) => (
                  <div key={x.k} className="rounded-xl border border-white/10 bg-brand-graphite p-4">
                    <dt className="text-[11px] text-brand-steel">{x.k}</dt>
                    <dd className="tnum mt-1 text-lg font-black text-brand-yellow">{x.v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5">
                <ActionLink
                  onClick={() => {
                    pushToast(`هارد پیشنهادی: ${toFa(calc.hdd)} ترابایت بنفش — محصول مرتبط در کاتالوگ اضافه شد.`, "success");
                  }}
                >
                  خرید هارد پیشنهادی
                </ActionLink>
              </div>
            </Reveal>

            <Reveal delay={120} className="rounded-2xl border border-white/10 bg-brand-surface p-5 lg:col-span-7 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black text-white">حجم روزانه بر حسب تعداد دوربین — {RESOLUTIONS.find((r) => r.key === res)?.label}</h3>
                <span className="font-mono text-[10px] text-brand-steel" dir="ltr">
                  {calc.bitrate} Mbps / CH
                </span>
              </div>
              <div className="h-[300px]">
                <Bar data={chartData as never} options={{ maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { rtl: true, textDirection: "rtl" as const, callbacks: { label: (c: { parsed: { y: number } }) => `${toFa(c.parsed.y)} گیگابایت در روز` } } }, scales: { x: { grid: { display: false } }, y: { grid: { color: "rgba(105,118,129,.18)" } } } } as never} />
              </div>
              <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
                <table className="w-full text-right text-[11px]">
                  <thead className="bg-brand-graphite text-brand-yellow">
                    <tr>
                      <th className="p-3 font-bold">فناوری شب</th>
                      <th className="p-3 font-bold">خروجی تصویر</th>
                      <th className="p-3 font-bold">برد</th>
                      <th className="p-3 font-bold">بهترین کاربرد</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    {NIGHT_TABLE.map((r, i) => (
                      <tr key={r.tech} className={cn("border-t border-white/10", i % 2 === 1 && "bg-white/[0.02]")}>
                        <td className="p-3 font-bold text-white">{r.tech}</td>
                        <td className="p-3">{r.image}</td>
                        <td className="p-3">{r.range}</td>
                        <td className="p-3">
                          <span className="rounded bg-white/10 px-2 py-0.5">{r.best}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------- ambient -------------------------------- */}
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <Img src={IMG.controlTeam} alt="اتاق کنترل نظارت تصویری" fallbackText="CONTROL ROOM" className="h-72 w-full rounded-2xl object-cover shadow-industrial" />
          </Reveal>
          <Reveal delay={120}>
            <SectionKicker>اتاق کنترل</SectionKicker>
            <MaskedHeading lines={["نظارت متمرکز برای تیم‌های حرفه‌ای"]} className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl" />
            <p className="mt-3 text-sm leading-7 text-brand-steel">
              برای مجتمع‌ها، کارخانه‌ها و شهرداری‌ها: دیوار ویدئو، نرم‌افزار مدیریت رویداد، نقشه زنده، و اتصال دوربین‌ها به
              سیستم دسترسی و اعلام حریق. همه با سطح دسترسی تفکیک‌شده برای حراست، مدیر فنی و بازرس.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["VMS مرکزی", "نقشه زنده", "گزارش‌گیری تردد", "اتصال به BMS", "پشتیبان‌گیری ابری"].map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs text-gray-400">{label}</p>
        <span className="tnum rounded-md bg-brand-yellow px-2 py-0.5 text-xs font-black text-brand-graphite">
          {toFa(value)}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-brand-yellow"
      />
    </div>
  );
}
