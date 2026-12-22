import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Instagram,
  MapPin,
  Phone,
} from "lucide-react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { createEntity } from "@/api/joorchin";
import {
  CONTACT_ACCESS_NOTES,
  CONTACT_QUICK_FAQ,
  DOT_BRAND,
  STUDIO_SHIFT_BANDS,
  WEEKLY_DAYS,
  isValidIranPhone,
  normalizeDigits,
} from "@/data/dotGym";
import DotPageShell from "@/components/dot/DotPageShell";
import { HairlineDraw, ScrollGlide } from "@/components/dot/motion/pageMotions";
import {
  DG_EASE_OUT,
  DG_EASE_SNAP,
  DG_SPRING_SNAPPY,
  DG_VIEWPORT,
  asymmetricDelay,
} from "@/components/dot/motion/motionTokens";

function getTehranOpenStatus() {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Tehran",
      hour: "2-digit",
      hour12: false,
    });
    const hour = Number(formatter.format(new Date()));
    const isOpen = hour >= 8 && hour < 22;
    return {
      isOpen,
      label: isOpen ? "همین حالا باز است" : "خارج از ساعات کاری",
      sub: isOpen ? "تا ساعت ۲۲:۰۰ پذیرای شما هستیم" : "شروع فعالیت از ساعت ۸:۰۰ صبح",
    };
  } catch {
    return {
      isOpen: true,
      label: "ساعات کاری: همه‌روزه ۸ تا ۲۲",
      sub: "سانس اختصاصی بانوان در لاهیجان",
    };
  }
}

export default function Contact() {
  const reduce = useReducedMotion();
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const openStatus = useMemo(() => getTehranOpenStatus(), []);

  // Copy feedback
  const [copiedKey, setCopiedKey] = useState(null);

  // Dual-tab concierge form
  const [mode, setMode] = useState("visit"); // "visit" | "message"
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dayName, setDayName] = useState("شنبه");
  const [timeSlot, setTimeSlot] = useState("عصر (۱۶:۰۰ – ۱۹:۰۰)");
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleCopy(key, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      setCopiedKey(null);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }

    if (mode === "visit") {
      if (!isValidIranPhone(phone)) {
        setError("لطفاً شماره موبایل معتبر وارد کنید (مثلاً 09333305509).");
        return;
      }
    } else if (notes.trim().length < 5) {
      setError("لطفاً متن پیام یا پرسش خود را بنویسید.");
      return;
    }

    if (!configured) {
      setError("برای ثبت واقعی پیام، سایت باید در جورچین بارگذاری شده باشد.");
      return;
    }

    setPending(true);
    try {
      if (mode === "visit") {
        await createEntity("trial_booking", {
          fullName: trimmedName,
          phone: normalizeDigits(phone).replace(/[\s\-()]/g, ""),
          requestType: "trial_session",
          programTitle: "هماهنگی بازدید حضوری از صفحه تماس",
          dayName,
          timeSlot,
          ...(notes.trim() ? { notes: notes.trim() } : {}),
        });
        setSuccess(
          "درخواست بازدید حضوری شما ثبت شد. پذیرش باشگاه دات برای تأیید ساعت دقیق با شما تماس می‌گیرد.",
        );
      } else {
        const phonePart = phone.trim()
          ? ` (شماره تماس: ${normalizeDigits(phone).replace(/[\s\-()]/g, "")})`
          : "";
        await createEntity("inquiry", {
          name: trimmedName,
          message: `${notes.trim()}${phonePart}`,
        });
        setSuccess(
          "پیام شما با موفقیت ثبت شد. تیم پشتیبانی باشگاه دات در اولین فرصت پاسخ می‌دهد.",
        );
      }
      setName("");
      setPhone("");
      setNotes("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "ثبت اطلاعات انجام نشد. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <DotPageShell
      title="آدرس و تماس | باشگاه بدنسازی دات"
      description="نشانی، نقشه دسترسی، ساعات کاری و فرم هماهنگی بازدید حضوری از باشگاه بدنسازی دات در لاهیجان."
    >
      {() => (
        <>
          {/* 1. CONCIERGE HEADER & QUICK ACTIONS */}
          <section className="bg-dark-surface border-b border-dark-outline-variant pt-12 pb-10 md:pt-18 md:pb-12">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[11px] font-semibold text-dark-on-surface">
                      <span
                        className={`dg-beacon-dot ${
                          openStatus.isOpen ? "text-neon-lime" : "text-neon-amber dg-beacon-urgent"
                        }`}
                        aria-hidden="true"
                      >
                        <span className="dg-beacon-core" />
                      </span>
                      <span>{openStatus.label}</span>
                    </span>
                    <span className="font-body text-[12px] text-dark-on-surface-variant">
                      {openStatus.sub}
                    </span>
                  </div>
                  <Motion.h1
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: DG_EASE_SNAP }}
                    className="font-display text-[36px] md:text-[54px] font-extrabold leading-[1.15] text-dark-on-surface"
                  >
                    میز پذیرش و <span className="text-dark-accent-text">مسیریابی.</span>
                  </Motion.h1>
                  <Motion.p
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.44, delay: 0.12, ease: DG_EASE_OUT }}
                    className="mt-4 font-body text-[15px] md:text-[17px] leading-[1.8] text-dark-on-surface-variant max-w-[56ch]"
                  >
                    برای بازدید حضوری از فضا، استعلام ظرفیت کلاس‌ها یا پرسیدن هر سؤال درباره شروع تمرین، با ما در ارتباط باشید.
                  </Motion.p>
                </div>

                {/* One-click Action Pills with tactile check morph */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={DOT_BRAND.phoneHref}
                    className="dg-sheen-btn inline-flex items-center gap-2 min-h-[44px] px-4 rounded-md bg-primary text-on-primary font-label text-[13px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.97] transition-[opacity,transform]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span dir="ltr" className="tabular-nums">{DOT_BRAND.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", "09333305509")}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-md border border-dark-outline-variant bg-dark-surface-container-low font-label text-[13px] font-semibold text-dark-on-surface hover:border-neon-amber active:scale-[0.97] transition-[border-color,transform] cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedKey === "phone" ? (
                        <Motion.span
                          key="phone-copied"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.16, ease: DG_EASE_OUT }}
                          className="inline-flex items-center gap-1.5 text-neon-lime"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>شماره کپی شد</span>
                        </Motion.span>
                      ) : (
                        <Motion.span
                          key="phone-copy"
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-4 w-4 text-dark-accent-text" aria-hidden="true" />
                          <span>کپی شماره</span>
                        </Motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy("address", DOT_BRAND.address)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-md border border-dark-outline-variant bg-dark-surface-container-low font-label text-[13px] font-semibold text-dark-on-surface hover:border-neon-amber active:scale-[0.97] transition-[border-color,transform] cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedKey === "address" ? (
                        <Motion.span
                          key="addr-copied"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.16, ease: DG_EASE_OUT }}
                          className="inline-flex items-center gap-1.5 text-neon-lime"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>نشانی کپی شد</span>
                        </Motion.span>
                      ) : (
                        <Motion.span
                          key="addr-copy"
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <MapPin className="h-4 w-4 text-dark-orange-text" aria-hidden="true" />
                          <span>کپی نشانی</span>
                        </Motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>

              {/* Studio Hours Visual Rhythm Bar — Sequential GPU charge */}
              <div className="mt-10 pt-7 border-t border-dark-outline-variant">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="inline-flex items-center gap-2 font-label text-[12px] font-semibold text-dark-on-surface-variant">
                    <Clock className="h-4 w-4 text-dark-accent-text" aria-hidden="true" />
                    <span>ریتم روزانه فعالیت سالن (همه‌روزه)</span>
                  </span>
                  <span dir="ltr" className="font-stat text-[12px] font-bold text-dark-on-surface tabular-nums">
                    08:00 — 22:00
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                  {STUDIO_SHIFT_BANDS.map((band, idx) => {
                    const barColor =
                      band.tone === "orange"
                        ? "bg-primary"
                        : band.tone === "yellow"
                          ? "bg-neon-yellow"
                          : "bg-dark-outline";
                    return (
                      <div key={band.id} className="flex flex-col gap-1.5">
                        <div className="h-1.5 w-full rounded-full bg-dark-surface-container-high overflow-hidden">
                          <Motion.div
                            className={`h-full w-full rounded-full ${barColor}`}
                            style={{ transformOrigin: "right center" }}
                            initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={DG_VIEWPORT}
                            transition={{
                              duration: reduce ? 0 : 0.88,
                              delay: reduce ? 0 : 0.12 + idx * 0.2,
                              ease: DG_EASE_SNAP,
                            }}
                          />
                        </div>
                        <div className="flex items-baseline justify-between gap-2 text-[12px]">
                          <span className="font-label font-semibold text-dark-on-surface">
                            {band.label}
                          </span>
                          <span dir="ltr" className="font-stat text-[11px] text-dark-on-surface-variant tabular-nums">
                            {band.range}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 2. ASYMMETRIC SPLIT: ARCHITECTURAL WAYFINDING MAP + CONCIERGE DESK */}
          <section className="py-12 md:py-20 bg-dark-surface-container-low border-b border-dark-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Architectural Wayfinding Map — Scroll-synced glide */}
              <ScrollGlide fromX={42} fromY={24} className="lg:col-span-6 flex">
              <div className="flex flex-col w-full rounded-xl border border-dark-outline-variant bg-dark-surface overflow-hidden">
                <div className="p-5 md:p-6 border-b border-dark-outline-variant flex items-center justify-between gap-3">
                  <div>
                    <span dir="ltr" className="font-latin text-[10px] font-bold tracking-[0.18em] text-dark-orange-text">
                      LAHIJAN · WAYFINDING SCHEMATIC
                    </span>
                    <h2 className="mt-1 font-headline text-[19px] font-bold text-dark-on-surface">
                      نقشه دسترسی به باشگاه دات
                    </h2>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-accent-text">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bespoke SVG Architectural Street Map */}
                <div className="relative flex-1 min-h-[290px] bg-[#0B0A09] p-4 flex items-center justify-center">
                  <svg
                    viewBox="0 0 600 360"
                    className="w-full h-full max-h-[340px]"
                    role="img"
                    aria-label="نقشه شماتیک نشانی باشگاه بدنسازی دات در لاهیجان، کمربندی، نبش ترمینال جدید"
                  >
                    <defs>
                      <pattern id="dg-map-dots" width="24" height="24" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="#2E2A25" />
                      </pattern>
                      <radialGradient id="dg-beacon" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.55" />
                        <stop offset="60%" stopColor="#FFE600" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#FF8A00" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <rect width="600" height="360" fill="url(#dg-map-dots)" />

                    {/* City blocks */}
                    <rect x="40" y="34" width="170" height="105" rx="6" fill="#171513" stroke="#2B2723" />
                    <rect x="258" y="34" width="150" height="105" rx="6" fill="#171513" stroke="#2B2723" />
                    <rect x="442" y="34" width="120" height="105" rx="6" fill="#171513" stroke="#2B2723" />
                    <rect x="40" y="210" width="170" height="110" rx="6" fill="#171513" stroke="#2B2723" />
                    <rect x="258" y="210" width="304" height="110" rx="6" fill="#171513" stroke="#2B2723" />

                    {/* Main Highway: کمربندی لاهیجان */}
                    <line x1="0" y1="175" x2="600" y2="175" stroke="#2E2A25" strokeWidth="36" />
                    <line x1="0" y1="175" x2="600" y2="175" stroke="#645E57" strokeWidth="1.5" strokeDasharray="10 10" />

                    {/* Vertical side avenue */}
                    <line x1="234" y1="0" x2="234" y2="360" stroke="#25221E" strokeWidth="20" />

                    {/* Alley into Dot Gym — Live animated flowing route */}
                    <line x1="425" y1="0" x2="425" y2="175" stroke="#25221E" strokeWidth="14" />
                    <path
                      d="M360 175 L425 175 L425 104 L478 104"
                      fill="none"
                      stroke="#FFE600"
                      strokeWidth="2.5"
                      className="dg-map-route"
                    />

                    {/* Terminal landmark */}
                    <rect x="278" y="232" width="160" height="62" rx="6" fill="#201D1A" stroke="#645E57" />
                    <text x="358" y="261" textAnchor="middle" fill="#FAF7F2" fontSize="14" fontWeight="700" fontFamily="Estedad, Vazirmatn, sans-serif">
                      ترمینال جدید لاهیجان
                    </text>
                    <text x="358" y="280" textAnchor="middle" fill="#C7BEB4" fontSize="11" fontFamily="Vazirmatn, sans-serif">
                      نقطه شاخص مسیر
                    </text>

                    {/* Street Labels */}
                    <text x="115" y="180" textAnchor="middle" fill="#FAF7F2" fontSize="13" fontWeight="700" fontFamily="Estedad, Vazirmatn, sans-serif">
                      کمربندی لاهیجان
                    </text>
                    <text x="425" y="26" textAnchor="middle" fill="#C7BEB4" fontSize="11" fontFamily="Vazirmatn, sans-serif">
                      کوچه باشگاه
                    </text>

                    {/* Glowing Beacon + Concentric Radar Waves for DOT GYM */}
                    <circle cx="486" cy="104" r="56" fill="url(#dg-beacon)" />
                    <circle
                      cx="486"
                      cy="104"
                      r="20"
                      fill="none"
                      stroke="#FFE600"
                      strokeWidth="1.5"
                      className="dg-map-radar"
                    />
                    <circle
                      cx="486"
                      cy="104"
                      r="20"
                      fill="none"
                      stroke="#FF8A00"
                      strokeWidth="1.5"
                      className="dg-map-radar dg-map-radar-delayed"
                    />
                    <circle cx="486" cy="104" r="14" fill="#FF8A00" />
                    <circle cx="486" cy="104" r="5.5" fill="#FFE600" />

                    {/* Callout Badge */}
                    <rect x="444" y="42" width="112" height="32" rx="6" fill="#0F0E0D" stroke="#FFE600" strokeWidth="1.5" />
                    <text x="500" y="63" textAnchor="middle" fill="#FFE600" fontSize="13" fontWeight="800" fontFamily="Estedad, Vazirmatn, sans-serif">
                      باشگاه دات
                    </text>
                  </svg>
                </div>

                <div className="p-5 md:p-6 border-t border-dark-outline-variant flex flex-col gap-2.5 bg-dark-surface-container-low/50">
                  <div className="flex items-start gap-2.5 text-[14px]">
                    <MapPin className="h-4 w-4 text-dark-accent-text shrink-0 mt-1" aria-hidden="true" />
                    <span className="font-body text-dark-on-surface leading-[1.7]">
                      {DOT_BRAND.address}
                    </span>
                  </div>
                  <p className="font-body text-[12px] text-dark-on-surface-variant pr-6">
                    دسترسی سریع از کمربندی با جای پارک در خیابان‌های اطراف ترمینال جدید. ورودی کاملاً مستقل ویژه بانوان.
                  </p>
                </div>
              </div>
              </ScrollGlide>

              {/* Dual-Mode Concierge Form — Scroll-synced opposite glide */}
              <ScrollGlide fromX={-42} fromY={28} className="lg:col-span-6 flex">
              <div className="dg-edge-trace w-full rounded-xl border border-dark-outline-variant bg-dark-surface p-6 md:p-9 flex flex-col">
                <div
                  role="tablist"
                  aria-label="نوع درخواست"
                  className="flex items-center gap-6 border-b border-dark-outline-variant mb-6"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "visit"}
                    onClick={() => {
                      setMode("visit");
                      setError("");
                      setSuccess("");
                    }}
                    className={`relative pb-3 font-label text-[14px] font-bold transition-colors cursor-pointer ${
                      mode === "visit"
                        ? "text-neon-yellow"
                        : "text-dark-on-surface-variant hover:text-dark-on-surface"
                    }`}
                  >
                    هماهنگی بازدید حضوری
                    {mode === "visit" ? (
                      <Motion.span
                        layoutId="contact-mode-underline"
                        transition={DG_SPRING_SNAPPY}
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-neon-yellow rounded-full"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === "message"}
                    onClick={() => {
                      setMode("message");
                      setError("");
                      setSuccess("");
                    }}
                    className={`relative pb-3 font-label text-[14px] font-bold transition-colors cursor-pointer ${
                      mode === "message"
                        ? "text-neon-yellow"
                        : "text-dark-on-surface-variant hover:text-dark-on-surface"
                    }`}
                  >
                    ارسال پیام و پرسش
                    {mode === "message" ? (
                      <Motion.span
                        layoutId="contact-mode-underline"
                        transition={DG_SPRING_SNAPPY}
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-neon-yellow rounded-full"
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                      >
                        نام و نام خانوادگی
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={120}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="مثلاً سارا احمدی"
                        className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                      >
                        {mode === "visit" ? "شماره موبایل" : "شماره موبایل (اختیاری)"}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        dir="ltr"
                        required={mode === "visit"}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09333305509"
                        className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                      />
                    </div>
                  </div>

                  <AnimatePresence initial={false} mode="wait">
                    {mode === "visit" ? (
                      <Motion.div
                        key="visit-fields"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                      >
                        <div>
                          <label
                            htmlFor="contact-day"
                            className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                          >
                            روز پیشنهادی
                          </label>
                          <select
                            id="contact-day"
                            value={dayName}
                            onChange={(e) => setDayName(e.target.value)}
                            className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px] cursor-pointer"
                          >
                            {WEEKLY_DAYS.map((d) => (
                              <option key={d.id} value={d.label}>
                                {d.label}
                              </option>
                            ))}
                            <option value="چهارشنبه">چهارشنبه</option>
                            <option value="پنجشنبه">پنجشنبه</option>
                            <option value="جمعه">جمعه</option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="contact-slot"
                            className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                          >
                            بازه زمانی مناسب
                          </label>
                          <select
                            id="contact-slot"
                            value={timeSlot}
                            onChange={(e) => setTimeSlot(e.target.value)}
                            className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px] cursor-pointer"
                          >
                            <option value="صبح (۰۸:۰۰ – ۱۲:۰۰)">صبح (۰۸:۰۰ – ۱۲:۰۰)</option>
                            <option value="ظهر (۱۲:۰۰ – ۱۶:۰۰)">ظهر (۱۲:۰۰ – ۱۶:۰۰)</option>
                            <option value="عصر (۱۶:۰۰ – ۱۹:۰۰)">عصر (۱۶:۰۰ – ۱۹:۰۰)</option>
                            <option value="شب (۱۹:۰۰ – ۲۲:۰۰)">شب (۱۹:۰۰ – ۲۲:۰۰)</option>
                          </select>
                        </div>
                      </Motion.div>
                    ) : null}
                  </AnimatePresence>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      {mode === "visit" ? "هدف تمرینی یا توضیح کوتاه (اختیاری)" : "متن پیام یا پرسش"}
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      maxLength={1800}
                      required={mode === "message"}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        mode === "visit"
                          ? "مثلاً می‌خواهم درباره شروع بدنسازی مبتدی و ساعت کلاس‌های عصر مشاوره بگیرم"
                          : "سؤال خود درباره شهریه، ظرفیت سانس‌ها یا مربیگری خصوصی را بنویسید..."
                      }
                      className="dg-dark-input w-full px-4 py-3 rounded-md text-[14px] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!configured || pending}
                    className="mt-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-6 bg-primary text-on-primary rounded-md font-label text-[15px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] cursor-pointer"
                  >
                    <span>
                      {pending
                        ? "در حال ثبت..."
                        : mode === "visit"
                          ? "ثبت زمان بازدید حضوری"
                          : "ارسال پیام به پذیرش"}
                    </span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {success ? (
                    <p
                      className="font-body text-[13px] text-dark-accent-text flex items-start gap-2"
                      role="status"
                    >
                      <CheckCircle2 className="h-4 w-4 text-neon-lime shrink-0 mt-0.5" />
                      <span>{success}</span>
                    </p>
                  ) : error ? (
                    <p className="font-body text-[13px] text-error" role="alert">
                      {error}
                    </p>
                  ) : !configured ? (
                    <p className="font-body text-[12px] text-dark-on-surface-variant" role="status">
                      در پیش‌نمایش محلی ارسال فرم غیرفعال است؛ پس از ورود سایت در جورچین فعال می‌شود.
                    </p>
                  ) : null}
                </form>
              </div>
              </ScrollGlide>
            </div>
          </section>

          {/* 3. THREE-LANE DIRECT REACH STRIP — Asymmetric converging reveal */}
          <section className="py-14 md:py-18 bg-dark-surface border-b border-dark-outline-variant overflow-hidden">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              <Motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 34 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                viewport={DG_VIEWPORT}
                transition={{ duration: 0.78, ease: DG_EASE_SNAP }}
                className="pt-5 relative flex flex-col gap-2"
              >
                <HairlineDraw className="h-px bg-dark-outline-variant absolute top-0 right-0 left-0" />
                <MapPin className="h-5 w-5 text-dark-accent-text mb-1" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-bold text-dark-on-surface">
                  مراجعه حضوری
                </h3>
                <p className="font-body text-[14px] leading-[1.75] text-dark-on-surface-variant">
                  {DOT_BRAND.address}
                </p>
              </Motion.div>

              <Motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 32 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={DG_VIEWPORT}
                transition={{ duration: 0.78, delay: 0.14, ease: DG_EASE_SNAP }}
                className="pt-5 relative flex flex-col gap-2"
              >
                <HairlineDraw className="h-px bg-dark-outline-variant absolute top-0 right-0 left-0" />
                <Phone className="h-5 w-5 text-dark-orange-text mb-1" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-bold text-dark-on-surface">
                  پاسخگویی تلفنی
                </h3>
                <a
                  href={DOT_BRAND.phoneHref}
                  dir="ltr"
                  className="font-stat text-[20px] font-bold text-dark-on-surface hover:text-dark-accent-text transition-colors tabular-nums text-right"
                >
                  {DOT_BRAND.phoneDisplay}
                </a>
                <p className="font-body text-[13px] text-dark-on-surface-variant">
                  {DOT_BRAND.hoursLabel}
                </p>
              </Motion.div>

              <Motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: -34 }}
                whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                viewport={DG_VIEWPORT}
                transition={{ duration: 0.78, delay: 0.24, ease: DG_EASE_SNAP }}
                className="pt-5 relative flex flex-col gap-2"
              >
                <HairlineDraw className="h-px bg-dark-outline-variant absolute top-0 right-0 left-0" />
                <Instagram className="h-5 w-5 text-dark-accent-text mb-1" aria-hidden="true" />
                <h3 className="font-headline text-[18px] font-bold text-dark-on-surface">
                  پیام در اینستاگرام
                </h3>
                <a
                  href={DOT_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-stat text-[18px] font-bold text-dark-orange-text hover:text-dark-accent-text transition-colors text-right"
                >
                  {DOT_BRAND.instagramHandle}
                </a>
                <p className="font-body text-[13px] text-dark-on-surface-variant">
                  اطلاع‌رسانی ظرفیت‌های آزاد و رویدادهای باشگاه
                </p>
              </Motion.div>
            </div>
          </section>

          {/* 4. ACCESS NOTES & VISITOR TIPS */}
          <section className="py-14 md:py-18 bg-dark-surface-container-low border-b border-dark-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="mb-10">
                <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                  راهنمای مراجعه
                </span>
                <h2 className="mt-2 font-headline text-[24px] md:text-[32px] font-bold text-dark-on-surface">
                  پیش از آمدن به <span className="text-dark-accent-text">باشگاه دات.</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {CONTACT_ACCESS_NOTES.map((item, idx) => (
                  <Motion.article
                    key={item.code}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 + (idx % 2) * 14 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.22 : 0.72,
                      delay: reduce ? 0 : asymmetricDelay(idx, 0.13),
                      ease: DG_EASE_SNAP,
                    }}
                    className="dg-lift-card rounded-lg border border-dark-outline-variant hover:border-neon-amber/55 bg-dark-surface p-5 flex flex-col gap-2.5"
                  >
                    <span
                      dir="ltr"
                      className="font-stat text-[12px] font-bold tracking-[0.14em] text-dark-orange-text text-right"
                    >
                      NOTE {item.code}
                    </span>
                    <h3 className="font-headline text-[16px] font-bold text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-[13px] leading-[1.75] text-dark-on-surface-variant">
                      {item.detail}
                    </p>
                  </Motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. QUICK CONTACT FAQ */}
          <section className="py-14 md:py-18 bg-dark-surface">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="mb-8">
                <span className="font-label text-[12px] font-semibold text-dark-orange-text">
                  پرسش‌های پرتکرار پذیرش
                </span>
                <h2 className="mt-2 font-headline text-[24px] md:text-[32px] font-bold text-dark-on-surface">
                  پاسخ سریع به <span className="text-dark-accent-text">سؤال‌های رایج.</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CONTACT_QUICK_FAQ.map((faq) => (
                  <div
                    key={faq.q}
                    className="border-t border-dark-outline-variant pt-5 flex flex-col gap-2"
                  >
                    <h3 className="font-headline text-[16px] font-bold text-dark-on-surface">
                      {faq.q}
                    </h3>
                    <p className="font-body text-[14px] leading-[1.8] text-dark-on-surface-variant">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </DotPageShell>
  );
}
