import { createElement, useState } from "react";
import { Link } from "react-router-dom";
import { MotionConfig, motion as M } from "framer-motion";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  ChevronLeft,
  Clock,
  Minus,
  Palette,
  ShoppingBag,
  Wrench,
  Car,
} from "lucide-react";
import ApexHeader from "@/components/ApexHeader";
import { image } from "@/lib/images";
import { formatPrice, interiorBundles } from "@/data/apexData";
import "@/styles/apex.css";

const CART_STORAGE_KEY = "apex_motor_cart_v1";

const STITCH_COLORS = [
  { id: "orange", name: "نارنجی اپکس", hex: "#FF5A1F" },
  { id: "red", name: "قرمز مسابقه‌ای", hex: "#EF4444" },
  { id: "yellow", name: "زرد GT", hex: "#EAB308" },
  { id: "white", name: "سفید یخی", hex: "#E4E4E7" },
];

const COMPARISON_ROWS = [
  {
    label: "نورپردازی محیطی ۶۴ رنگ هوشمند",
    street: true,
    apex: true,
    club: true,
  },
  {
    label: "کفپوش سه‌بعدی و نظم‌دهنده صندوق",
    street: true,
    apex: false,
    club: false,
  },
  {
    label: "فرمان D-Cut کربن خشک + شیفت‌لایت LED",
    street: false,
    apex: true,
    club: true,
  },
  {
    label: "تریم داخلی فیبرکربن اتوکلاو (۲×۲ یا فورج)",
    street: false,
    apex: true,
    club: true,
  },
  {
    label: "پدال اسپرت و شیفتر مگنتی کربن",
    street: false,
    apex: true,
    club: true,
  },
  {
    label: "جفت صندلی باکت پوسته کربن و چرم ناپا",
    street: false,
    apex: false,
    club: true,
  },
  {
    label: "پوشش کامل سقف و ستون آلکانترا ایتالیایی",
    street: false,
    apex: false,
    club: true,
  },
  {
    label: "نصب تخصصی در مرکز مهندسی اپکس",
    street: "۲ ساعت",
    apex: "۴ ساعت (رایگان)",
    club: "۲ روز کاری (VIP)",
  },
  {
    label: "گارانتی اصالت و فیت فابریک",
    street: "۱۲ ماه",
    apex: "۲۴ ماه",
    club: "۳۶ ماه VIP",
  },
];

const PROCESS_STEPS = [
  {
    step: "۰۱",
    icon: Palette,
    title: "انتخاب پکیج و رنگ دوخت",
    desc: "پکیج متناسب با سبک رانندگی خود را انتخاب کرده و رنگ دوخت هماهنگ با کابین را مشخص کنید.",
  },
  {
    step: "۰۲",
    icon: CalendarCheck,
    title: "تطابق مدل خودرو و رزرو وقت",
    desc: "کارشناسان فنی ما بر اساس مدل و سال ساخت خودرو، قطعات را آماده و زمان نصب را با شما هماهنگ می‌کنند.",
  },
  {
    step: "۰۳",
    icon: Wrench,
    title: "نصب فابریک و تحویل نهایی",
    desc: "نصب کاملاً سوکت‌به‌سوکت بدون آسیب به سیم‌کشی انجام شده و خودرو همراه با کارت گارانتی تحویل می‌شود.",
  },
];

const EASE = [0.22, 1, 0.36, 1];

function readCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function TuningPackages() {
  const [selectedStitch, setSelectedStitch] = useState(STITCH_COLORS[0]);
  const [addedPkgId, setAddedPkgId] = useState(null);
  const [cartCount, setCartCount] = useState(() =>
    readCart().reduce((sum, item) => sum + (Number(item?.quantity) || 1), 0)
  );

  const handleAddPackage = (pkg) => {
    const variantLabel = `دوخت ${selectedStitch.name} • ${pkg.installTime}`;
    const itemId = `bundle-${pkg.id}-${selectedStitch.id}`;
    const current = readCart();
    const existingIndex = current.findIndex((item) => item.id === itemId);

    const next =
      existingIndex >= 0
        ? current.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: (Number(item.quantity) || 1) + 1 }
              : item
          )
        : [
            ...current,
            {
              id: itemId,
              title: pkg.name,
              brand: "Apex Motor",
              category: "پکیج کابین",
              variant: variantLabel,
              price: pkg.price,
              quantity: 1,
              imageKey: pkg.imageKey,
            },
          ];

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("storage"));
    } catch {
      // Ignore storage quota or private browsing errors
    }

    setCartCount(next.reduce((sum, item) => sum + (Number(item?.quantity) || 1), 0));
    setAddedPkgId(pkg.id);
    window.setTimeout(() => {
      setAddedPkgId((curr) => (curr === pkg.id ? null : curr));
    }, 1800);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="apex-app min-h-screen bg-[#070709] text-white selection:bg-[#FF5A1F]/30"
        style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
      >
        <ApexHeader cartCount={cartCount} />

        {/* HERO SECTION */}
        <section className="relative pt-16 pb-14 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[280px] rounded-full bg-[#FF5A1F]/14 blur-[140px]"
          />

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 text-center">
            {/* Breadcrumb */}
            <nav className="inline-flex items-center gap-2 text-xs text-zinc-400 mb-6">
              <Link to="/" className="hover:text-white transition-colors">
                صفحه اصلی
              </Link>
              <ChevronLeft className="w-3.5 h-3.5 text-zinc-600" />
              <span className="text-[#FF5A1F] font-medium">
                پکیج‌های تیونینگ کابین
              </span>
            </nav>

            {/* Eyebrow */}
            <div className="flex items-center justify-center gap-3 text-xs font-semibold text-[#FF5A1F] mb-4">
              <span className="w-8 h-[2px] bg-[#FF5A1F]" />
              <span>پکیج‌های آماده تیونینگ کابین</span>
              <span className="w-8 h-[2px] bg-[#FF5A1F]" />
            </div>

            <M.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4"
            >
              ارتقای هماهنگ و اقتصادی فضای داخلی
            </M.h1>

            <M.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto mb-8"
            >
              پکیج‌های مهندسی‌شده اپکس با هارمونی کامل متریال و رنگ دوخت، تا ۱۸٪
              اقتصادی‌تر از خرید تکی قطعات.
            </M.p>

            {/* Interactive Stitch Color Selector */}
            <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-[#111114] border border-white/[0.08]">
              <span className="text-xs text-zinc-400 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#FF5A1F]" />
                انتخاب رنگ دوخت و تریم:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {STITCH_COLORS.map((color) => {
                  const active = selectedStitch.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedStitch(color)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        active
                          ? "bg-white/[0.08] border-white/30 text-white"
                          : "bg-transparent border-white/[0.06] text-zinc-400 hover:text-white"
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3-TIER PACKAGES GRID */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {interiorBundles.map((pkg, idx) => {
              const isAdded = addedPkgId === pkg.id;
              return (
                <M.article
                  key={pkg.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE }}
                  className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all ${
                    pkg.featured
                      ? "bg-gradient-to-b from-[#171210] via-[#111114] to-[#111114] border border-[#FF5A1F]/70 shadow-[0_0_50px_rgba(255,90,31,0.16)] lg:-translate-y-3"
                      : "bg-[#111114] border border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  <div>
                    {/* Top Meta Row */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-bold ${
                          pkg.featured
                            ? "bg-[#FF5A1F] text-white shadow-[0_4px_16px_rgba(255,90,31,0.4)]"
                            : "bg-white/[0.06] text-zinc-200 border border-white/10"
                        }`}
                      >
                        {pkg.badge}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                        <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
                        {pkg.installTime}
                      </span>
                    </div>

                    {/* Image Preview */}
                    <div className="relative rounded-2xl overflow-hidden bg-black aspect-[16/10] mb-6 border border-white/[0.06]">
                      <img
                        src={image(pkg.imageKey)}
                        alt={pkg.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] text-zinc-200">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: selectedStitch.hex }}
                        />
                        دوخت: {selectedStitch.name}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h2 className="text-xl sm:text-2xl font-black text-white mb-1.5">
                      {pkg.name}
                    </h2>
                    <p className="text-xs text-zinc-400 mb-6">{pkg.subtitle}</p>

                    {/* Feature Checklist */}
                    <ul className="space-y-3 mb-8">
                      {pkg.items.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-200 leading-relaxed"
                        >
                          <span className="mt-1 w-4 h-4 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/40 flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 text-[#FF5A1F] stroke-[3]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing & CTA */}
                  <div className="pt-5 border-t border-white/[0.07]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-zinc-500 line-through">
                        {formatPrice(pkg.originalPrice)}
                      </span>
                      <span className="text-[#FF7A45] font-semibold">
                        صرفه‌جویی {formatPrice(pkg.savings)}
                      </span>
                    </div>

                    <div className="text-2xl font-black text-white mb-5">
                      {formatPrice(pkg.price)}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddPackage(pkg)}
                      className={`w-full h-12 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isAdded
                          ? "bg-emerald-500 text-white"
                          : pkg.featured
                            ? "bg-[#FF5A1F] hover:bg-[#ff6d38] text-white shadow-[0_8px_28px_rgba(255,90,31,0.35)]"
                            : "bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>به سبد خرید اضافه شد</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>افزودن پکیج به سبد</span>
                        </>
                      )}
                    </button>
                  </div>
                </M.article>
              );
            })}
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                مقایسه دقیق پکیج‌ها
              </h2>
              <p className="text-sm text-zinc-400">
                تمامی تجهیزات، زمان نصب و سطح گارانتی در یک نگاه
              </p>
            </div>

            <div className="overflow-x-auto rounded-3xl bg-[#111114] border border-white/[0.08]">
              <table className="w-full text-right border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/[0.08] text-xs text-zinc-400">
                    <th className="py-4 px-6 font-semibold">امکانات و جزئیات</th>
                    <th className="py-4 px-4 text-center font-bold text-white">
                      استریت اسپرت
                    </th>
                    <th className="py-4 px-4 text-center font-bold text-[#FF5A1F] bg-[#FF5A1F]/[0.05]">
                      کربن لوکس APEX
                    </th>
                    <th className="py-4 px-4 text-center font-bold text-white">
                      کلاب‌اسپرت GT
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-6 text-zinc-300 font-medium">
                        {row.label}
                      </td>
                      {[row.street, row.apex, row.club].map((val, i) => (
                        <td
                          key={i}
                          className={`py-4 px-4 text-center ${
                            i === 1 ? "bg-[#FF5A1F]/[0.03]" : ""
                          }`}
                        >
                          {typeof val === "boolean" ? (
                            val ? (
                              <Check className="w-4 h-4 text-[#FF5A1F] mx-auto" />
                            ) : (
                              <Minus className="w-4 h-4 text-zinc-600 mx-auto" />
                            )
                          ) : (
                            <span className="text-xs font-semibold text-zinc-200">
                              {val}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3-STEP INSTALLATION PROCESS */}
        <section className="py-20 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
                فرآیند سفارش تا نصب در مرکز اپکس
              </h2>
              <p className="text-sm text-zinc-400">
                ساده، شفاف و کاملاً مهندسی‌شده برای خودروی شما
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROCESS_STEPS.map(({ step, icon, title, desc }) => (
                <div
                  key={step}
                  className="p-6 rounded-3xl bg-[#111114] border border-white/[0.08]"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#FF5A1F]/10 border border-[#FF5A1F]/25 flex items-center justify-center">
                      {createElement(icon, { className: "w-5 h-5 text-[#FF5A1F]" })}
                    </div>
                    <span className="font-mono text-2xl font-black text-white/15">
                      {step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOM BESPOKE BUILD CTA */}
        <section className="pb-24 px-5 sm:px-8">
          <div className="max-w-5xl mx-auto p-8 sm:p-10 rounded-3xl bg-gradient-to-l from-[#1a110d] via-[#111114] to-[#111114] border border-[#FF5A1F]/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FF5A1F]/15 border border-[#FF5A1F]/35 flex items-center justify-center shrink-0">
                <Car className="w-6 h-6 text-[#FF5A1F]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white mb-1.5">
                  پکیج اختصاصی برای خودروی خود می‌خواهید؟
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400">
                  مدل خودروی خود را ارسال کنید تا تیم مهندسی اپکس یک ترکیب
                  سفارشی با تخفیف پکیج برای شما طراحی کند.
                </p>
              </div>
            </div>

            <Link
              to="/about#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs sm:text-sm font-bold shrink-0 transition-colors shadow-[0_8px_28px_rgba(255,90,31,0.35)]"
            >
              <span>درخواست مشاوره اختصاصی</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
