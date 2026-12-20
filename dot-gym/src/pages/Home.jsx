import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Dumbbell,
  MapPin,
  Phone,
  Play,
  ShieldCheck,
  Maximize2,
} from "lucide-react";
import { createEntity } from "@/api/joorchin";
import { image } from "@/lib/images";
import {
  COACHES,
  DOT_BRAND,
  GALLERY_ITEMS,
  MEMBERSHIP_PLANS,
  PROGRAM_FILTERS,
  PROGRAMS,
  SCHEDULE_BY_DAY,
  STATS,
  WEEKLY_DAYS,
  WHY_DOT_REASONS,
  isValidIranPhone,
  normalizeDigits,
} from "@/data/dotGym";
import DotHeader from "@/components/dot/DotHeader";
import DotFooter from "@/components/dot/DotFooter";
import BookingDialog from "@/components/dot/BookingDialog";
import MemberPortalDialog from "@/components/dot/MemberPortalDialog";
import GalleryLightbox from "@/components/dot/GalleryLightbox";

const STAT_ICONS = {
  clock: Clock,
  calendar: CalendarDays,
  dumbbell: Dumbbell,
  shield: ShieldCheck,
};

const EASE_OUT = [0.16, 1, 0.3, 1];

export default function Home() {
  const location = useLocation();
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  // Programs filter
  const [programFilter, setProgramFilter] = useState("all");
  const filteredPrograms = useMemo(
    () =>
      programFilter === "all"
        ? PROGRAMS
        : PROGRAMS.filter((item) => item.category === programFilter),
    [programFilter],
  );

  // Schedule day selector
  const [selectedDay, setSelectedDay] = useState("sat");
  const daySessions = SCHEDULE_BY_DAY[selectedDay] || [];
  const activeDayLabel =
    WEEKLY_DAYS.find((d) => d.id === selectedDay)?.label || "شنبه";

  // Membership billing cycle & checkout selection
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [selectedPlanCode, setSelectedPlanCode] = useState("signature-dot");
  const selectedPlan =
    MEMBERSHIP_PLANS.find((p) => p.code === selectedPlanCode) ||
    MEMBERSHIP_PLANS[1];

  // Checkout form state
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [purchasePending, setPurchasePending] = useState(false);
  const [purchaseError, setPurchaseError] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState("");

  // Contact form state
  const [memberName, setMemberName] = useState("");
  const [memberPhone, setMemberPhone] = useState("");
  const [contactPending, setContactPending] = useState(false);
  const [contactError, setContactError] = useState("");
  const [contactSuccess, setContactSuccess] = useState("");

  // Modals & lightbox
  const [bookingContext, setBookingContext] = useState(null);
  const [memberPortalOpen, setMemberPortalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.hash]);

  function openGeneralBooking() {
    setBookingContext({
      eyebrow: "شروع مسیر",
      heading: "رزرو جلسه معارفه",
      requestType: "trial_session",
      programTitle: "بازدید و ارزیابی اولیه رایگان در باشگاه دات",
    });
  }

  function openClassBooking(session) {
    setBookingContext({
      eyebrow: "رزرو سانس گروهی",
      heading: "ثبت درخواست حضور در سانس",
      requestType: "class_booking",
      programTitle: `${session.title} — مربی ${session.coach}`,
      dayName: activeDayLabel,
      timeSlot: session.time,
    });
  }

  function selectPlanAndScroll(planCode) {
    setSelectedPlanCode(planCode);
    setPurchaseError("");
    setPurchaseSuccess("");
    const el = document.getElementById("plan-checkout");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handlePlanPurchase(event) {
    event.preventDefault();
    setPurchaseError("");
    setPurchaseSuccess("");

    const trimmedName = buyerName.trim();
    if (trimmedName.length < 2) {
      setPurchaseError("لطفاً نام و نام خانوادگی خود را کامل وارد کنید.");
      return;
    }
    if (!isValidIranPhone(buyerPhone)) {
      setPurchaseError("لطفاً شماره موبایل معتبر وارد کنید (مثلاً 09333305509).");
      return;
    }
    if (!configured) {
      setPurchaseError("برای ثبت واقعی سفارش، سایت باید در جورچین بارگذاری شده باشد.");
      return;
    }

    const priceToman =
      billingCycle === "monthly"
        ? selectedPlan.monthlyPrice
        : selectedPlan.quarterlyPrice;

    setPurchasePending(true);
    try {
      await createEntity("membership_order", {
        fullName: trimmedName,
        phone: normalizeDigits(buyerPhone).replace(/[\s\-()]/g, ""),
        planCode: selectedPlan.code,
        planTitle: selectedPlan.fullTitle,
        billingCycle,
        priceToman,
        status: "pending",
      });
      setPurchaseSuccess(
        `درخواست اشتراک «${selectedPlan.title}» ثبت شد. همکاران ما لینک پرداخت امن و جزئیات کارت عضویت را برای شما ارسال می‌کنند.`,
      );
      setBuyerName("");
      setBuyerPhone("");
    } catch (err) {
      setPurchaseError(
        err instanceof Error ? err.message : "ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setPurchasePending(false);
    }
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setContactError("");
    setContactSuccess("");

    const trimmedName = memberName.trim();
    if (trimmedName.length < 2) {
      setContactError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (!isValidIranPhone(memberPhone)) {
      setContactError("لطفاً شماره موبایل معتبر وارد کنید (مثلاً 09333305509).");
      return;
    }
    if (!configured) {
      setContactError("برای ثبت واقعی درخواست، سایت باید در جورچین بارگذاری شده باشد.");
      return;
    }

    const normalizedPhone = normalizeDigits(memberPhone).replace(/[\s\-()]/g, "");
    setContactPending(true);
    try {
      await createEntity("inquiry", {
        name: trimmedName,
        message: `درخواست مشاوره و هماهنگی جلسه معارفه — شماره تماس: ${normalizedPhone}`,
      });
      setContactSuccess(
        "درخواست شما با موفقیت ثبت شد. همکاران ما در ساعات کاری با شما تماس می‌گیرند.",
      );
      setMemberName("");
      setMemberPhone("");
    } catch (err) {
      setContactError(
        err instanceof Error ? err.message : "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setContactPending(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface" dir="rtl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-primary focus:text-on-primary focus:px-4 focus:py-2 focus:rounded-lg font-label text-[13px] font-semibold"
      >
        رفتن به محتوای اصلی
      </a>

      <DotHeader
        onOpenMemberPortal={() => setMemberPortalOpen(true)}
        onOpenBooking={openGeneralBooking}
      />

      <main id="main-content" className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="hero"
          className="relative overflow-hidden bg-surface border-b border-outline-variant"
        >
          <div className="max-w-[1408px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[600px] lg:min-h-[680px] items-stretch">
            {/* Hero Copy */}
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="lg:col-span-6 relative z-10 flex flex-col justify-center px-4 md:px-10 py-14 lg:py-20 gap-6"
            >
              <div
                className="hidden md:block absolute top-8 right-8 w-28 h-28 dg-dot-matrix pointer-events-none"
                aria-hidden="true"
              />

              <div className="flex items-center gap-2.5">
                <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                <span className="font-label text-[12px] font-bold text-champagne">
                  باشگاه تخصصی بانوان · {DOT_BRAND.city}
                </span>
              </div>

              <h1 className="font-display text-[36px] leading-[1.28] md:text-[54px] md:leading-[1.18] font-bold text-on-surface text-balance">
                قدرت تمرین.
                <span className="block text-rose-ink mt-1">ظرافتِ حضور.</span>
              </h1>

              <p className="font-body text-[16px] md:text-[17px] leading-[1.85] text-on-surface-variant max-w-[52ch] text-pretty">
                دات؛ جایی که قدرت بدنی و ظرافت زنانه کنار هم معنا می‌شوند. تمرین اصولی قدرتی و فرم‌دهی با مربیان حرفه‌ای در فضایی آرام و اختصاصی برای بانوان.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={openGeneralBooking}
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 bg-primary text-on-primary rounded-lg font-label text-[15px] font-semibold hover:opacity-90 active:scale-[0.985] transition-[opacity,transform] cursor-pointer"
                >
                  <span>رزرو جلسه معارفه</span>
                  <ArrowLeft className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("gallery")}
                  className="inline-flex items-center justify-center gap-3 min-h-[52px] px-3 text-on-surface rounded-lg font-label text-[15px] font-semibold hover:text-champagne transition-colors cursor-pointer"
                >
                  <span
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-champagne text-champagne"
                    aria-hidden="true"
                  >
                    <Play className="h-4 w-4 fill-champagne/20" />
                  </span>
                  <span>تماشای فضای باشگاه</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-5 border-t border-outline-variant">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-success" aria-hidden="true" />
                  <span className="font-body text-[14px] text-on-surface-variant">
                    امروز باز است: {DOT_BRAND.hoursShort}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-champagne shrink-0" aria-hidden="true" />
                  <span className="font-body text-[14px] text-on-surface-variant">
                    لاهیجان، کمربندی، نبش ترمینال جدید
                  </span>
                </div>
              </div>
            </Motion.div>

            {/* Hero Media */}
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-full overflow-hidden">
              <img
                src={image("hero-barbell")}
                alt="تمرین با هالتر و دست‌های آغشته به گچ ورزشی در فضای آرام و حرفه‌ای باشگاه بانوان دات"
                className="h-full w-full object-cover dg-photo-editorial"
              />
              <div className="absolute inset-0 dg-hero-scrim pointer-events-none" aria-hidden="true" />

              <div className="absolute bottom-6 left-6 z-10 bg-surface-container-low/95 backdrop-blur-sm border border-outline-variant rounded-full px-4 py-1.5 flex items-center gap-2.5">
                <span className="inline-block w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
                <span dir="ltr" className="font-editorial italic text-[16px] text-champagne">
                  Strength &amp; Grace · Lahijan
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STATS BAND */}
        <section
          aria-label="آمار و مشخصات باشگاه"
          className="bg-surface-container-low border-b border-outline-variant"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-outline-variant">
              {STATS.map((stat) => {
                const Icon = STAT_ICONS[stat.icon] || Clock;
                return (
                  <div
                    key={stat.id}
                    className="py-6 px-4 flex items-center gap-4"
                  >
                    <Icon className="h-6 w-6 text-champagne shrink-0" aria-hidden="true" />
                    <div>
                      <div
                        dir="ltr"
                        className="font-stat text-[30px] md:text-[42px] leading-[1.1] font-bold text-on-surface tabular-nums"
                      >
                        {stat.value}
                      </div>
                      <div className="font-label text-[12px] font-bold text-on-surface-variant mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. PROGRAMS SECTION */}
        <section
          id="programs"
          className="py-14 md:py-22 bg-surface border-b border-outline-variant scroll-mt-[72px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-2.5 max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-champagne">
                    برنامه‌های تمرینی
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-on-surface text-balance">
                  مسیر خودت را <span className="text-rose-ink">انتخاب کن.</span>
                </h2>
                <p className="font-body text-[15px] md:text-[16px] leading-[1.75] text-on-surface-variant text-pretty">
                  از تمرینات پایه قدرتی تا چربی‌سوزی اینتروال و حرکات اصلاحی؛ هر برنامه با توجه به تناسب و آمادگی بدنی شما تنظیم می‌شود.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="فیلتر برنامه‌های تمرینی"
                className="flex flex-wrap items-center gap-6 border-b border-outline-variant"
              >
                {PROGRAM_FILTERS.map((filter) => {
                  const selected = programFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setProgramFilter(filter.id)}
                      className={`pb-2.5 font-label text-[15px] font-semibold border-b-2 transition-colors cursor-pointer ${
                        selected
                          ? "border-primary text-on-surface"
                          : "border-transparent text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
            >
              <AnimatePresence mode="popLayout">
                {filteredPrograms.map((program) => (
                  <Motion.div
                    layout
                    key={program.slug}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                  >
                    <Link
                      to={`/program/${program.slug}`}
                      className="group relative overflow-hidden rounded-2xl border border-outline-variant bg-surface-container-low aspect-[3/4] flex flex-col justify-end p-6 hover:border-champagne transition-colors"
                    >
                      <img
                        src={image(program.imageKey)}
                        alt={program.imageAlt}
                        className="absolute inset-0 h-full w-full object-cover dg-photo-editorial transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 dg-editorial-scrim pointer-events-none"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            dir="ltr"
                            className="font-editorial italic text-[17px] text-champagne"
                          >
                            {program.englishLabel}
                          </span>
                          <span className="font-label text-[12px] font-bold text-on-surface">
                            {program.duration}
                          </span>
                        </div>
                        <h3 className="font-headline text-[20px] font-bold text-on-surface">
                          {program.title}
                        </h3>
                        <div className="border-t border-outline-variant/80 pt-2 mt-0.5 flex items-end justify-between gap-2">
                          <p className="font-body text-[13px] leading-[1.6] text-on-surface-variant">
                            {program.shortDescription}
                          </p>
                          <ArrowLeft
                            className="h-4 w-4 text-champagne shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </Link>
                  </Motion.div>
                ))}
              </AnimatePresence>
            </Motion.div>
          </div>
        </section>

        {/* 4. WEEKLY TIMETABLE */}
        <section
          id="schedule"
          className="py-14 md:py-22 bg-surface-container-low border-b border-outline-variant scroll-mt-[72px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-champagne">
                    برنامه هفتگی
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-on-surface">
                  سانس‌های <span className="text-rose-ink">امروز و هفته.</span>
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-2"
                role="tablist"
                aria-label="انتخاب روز هفته"
              >
                {WEEKLY_DAYS.map((day) => {
                  const selected = selectedDay === day.id;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedDay(day.id)}
                      className={`px-4 py-2 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container text-on-surface-variant border border-outline-variant hover:text-on-surface hover:border-champagne/60"
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-surface border border-outline-variant rounded-2xl divide-y divide-outline-variant overflow-hidden">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={selectedDay}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="divide-y divide-outline-variant"
                >
                  {daySessions.map((session) => {
                    const percent = Math.min(
                      100,
                      Math.round((session.enrolled / session.capacity) * 100),
                    );
                    const dotColor =
                      session.statusTone === "success"
                        ? "bg-success"
                        : session.statusTone === "warning"
                          ? "bg-warning"
                          : "bg-primary";
                    const barColor =
                      session.statusTone === "warning" ? "bg-warning" : "bg-primary";

                    return (
                      <div
                        key={session.id}
                        className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4"
                      >
                        <div className="md:col-span-3 lg:col-span-2 flex items-center gap-2.5">
                          <span
                            className="inline-block w-2 h-2 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span
                            dir="ltr"
                            className="font-headline text-[16px] font-bold text-on-surface tabular-nums"
                          >
                            {session.time}
                          </span>
                        </div>

                        <div className="md:col-span-4">
                          <Link
                            to={`/program/${session.programSlug}`}
                            className="font-headline text-[17px] font-bold text-on-surface hover:text-champagne transition-colors"
                          >
                            {session.title}
                          </Link>
                          <div className="font-body text-[13px] text-on-surface-variant mt-0.5">
                            مربی {session.coach} · {session.hall}
                          </div>
                        </div>

                        <div className="md:col-span-3 lg:col-span-4 flex items-center gap-4">
                          <div className="flex-1 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                            <div
                              className={`h-full ${barColor} rounded-full transition-[width] duration-300`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <span className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface border border-outline-variant shrink-0">
                            <span
                              className={`inline-block w-2 h-2 rounded-full ${dotColor} shrink-0`}
                              aria-hidden="true"
                            />
                            <span className="font-label text-[12px] font-bold tabular-nums">
                              {session.statusLabel}
                            </span>
                          </span>
                        </div>

                        <div className="md:col-span-2 flex md:justify-end">
                          <button
                            type="button"
                            onClick={() => openClassBooking(session)}
                            className="inline-flex items-center justify-center min-h-[42px] px-4 bg-surface-container text-on-surface border border-outline-variant rounded-lg font-label text-[13px] font-semibold hover:border-champagne transition-colors cursor-pointer"
                          >
                            رزرو سانس
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </Motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 5. WHY DOT */}
        <section
          id="why-dot"
          className="py-14 md:py-22 bg-surface border-b border-outline-variant scroll-mt-[72px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl overflow-hidden border border-outline-variant aspect-[4/3]">
                <img
                  src={image("gym-interior")}
                  alt="فضای داخلی سالن بدنسازی دات با نورپردازی حرفه‌ای و تجهیزات مشکی"
                  className="h-full w-full object-cover dg-photo-editorial"
                />
              </div>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-6 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-champagne">
                    چرا باشگاه دات
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-on-surface">
                  آرامش، نظم و <span className="text-rose-ink">نتیجه واقعی.</span>
                </h2>
              </div>

              <div className="divide-y divide-outline-variant border-t border-b border-outline-variant">
                {WHY_DOT_REASONS.map((reason) => (
                  <div key={reason.number} className="py-4 flex items-start gap-4">
                    <span
                      dir="ltr"
                      className="font-editorial italic text-[32px] leading-none text-champagne tabular-nums shrink-0 mt-0.5"
                    >
                      {reason.number}
                    </span>
                    <div>
                      <h3 className="font-headline text-[17px] font-bold text-on-surface mb-1">
                        {reason.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[1.7] text-on-surface-variant text-pretty">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Motion.div>
          </div>
        </section>

        {/* 6. COACHES SECTION */}
        <section
          id="coaches"
          className="py-14 md:py-22 bg-surface-container-low border-b border-outline-variant scroll-mt-[72px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <div className="flex flex-col gap-2.5 mb-10">
              <div className="flex items-center gap-2.5">
                <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                <span className="font-label text-[12px] font-bold text-champagne">
                  تیم مربیان
                </span>
              </div>
              <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-on-surface">
                همراهان <span className="text-rose-ink">مسیر شما.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {COACHES.map((coach) => (
                <article
                  key={coach.id}
                  className="group bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-champagne transition-colors"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-high border border-outline-variant font-headline text-[18px] font-bold text-champagne">
                        {coach.initials}
                      </span>
                      <span className="font-label text-[12px] font-bold text-on-surface-variant">
                        {coach.shift}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline text-[20px] font-bold text-on-surface inline-block border-b border-transparent group-hover:border-primary transition-colors">
                        {coach.name}
                      </h3>
                      <p className="font-body text-[14px] leading-[1.7] text-on-surface-variant mt-2 text-pretty">
                        {coach.bio}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-outline-variant">
                    {coach.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-surface-container text-champagne font-label text-[12px] font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. GALLERY MOSAIC */}
        <section
          id="gallery"
          className="py-14 md:py-22 bg-surface border-b border-outline-variant scroll-mt-[72px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-champagne">
                    فضای باشگاه
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-on-surface">
                  جزئیات <span className="text-rose-ink">باشگاه دات.</span>
                </h2>
              </div>
              <a
                href={DOT_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[13px] font-semibold text-champagne hover:text-on-surface transition-colors"
              >
                تصاویر بیشتر در اینستاگرام ←
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`بزرگ‌نمایی: ${item.alt}`}
                  className={`group relative rounded-2xl overflow-hidden border border-outline-variant hover:border-champagne transition-colors cursor-pointer ${
                    item.featured
                      ? "col-span-2 row-span-2 aspect-square md:aspect-auto"
                      : "aspect-square"
                  }`}
                >
                  <img
                    src={image(item.imageKey)}
                    alt={item.alt}
                    className="h-full w-full object-cover dg-photo-editorial transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface/85 border border-champagne/50 text-champagne">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. SILK IVORY BAND: MONTHLY PLANS & ONLINE PURCHASE */}
        <section
          id="membership"
          className="py-14 md:py-22 bg-ivory-surface text-ivory-on-surface border-b border-ivory-border scroll-mt-[72px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-8 flex flex-col gap-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col gap-2.5 max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-6 h-px bg-primary" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-primary">
                    عضویت و خرید آنلاین پلن
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-ivory-on-surface text-balance">
                  پلن ماهانه خودت را{" "}
                  <span className="text-primary">انتخاب و فعال کن.</span>
                </h2>
                <p className="font-body text-[15px] md:text-[16px] leading-[1.75] text-ivory-muted text-pretty">
                  بدون پیچیدگی؛ پلن متناسب با هدف تمرینی خود را انتخاب کنید و عضویت خود را همین حالا ثبت نمایید.
                </p>
              </div>

              <div
                className="inline-flex items-center p-1 rounded-full bg-ivory-surface border border-ivory-border self-start lg:self-auto"
                role="tablist"
                aria-label="مدت زمان عضویت"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={billingCycle === "monthly"}
                  onClick={() => setBillingCycle("monthly")}
                  className={`px-5 py-2.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                    billingCycle === "monthly"
                      ? "bg-primary text-on-primary"
                      : "text-ivory-muted hover:text-ivory-on-surface"
                  }`}
                >
                  اشتراک ۱ ماهه
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={billingCycle === "quarterly"}
                  onClick={() => setBillingCycle("quarterly")}
                  className={`px-5 py-2.5 rounded-full font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                    billingCycle === "quarterly"
                      ? "bg-primary text-on-primary"
                      : "text-ivory-muted hover:text-ivory-on-surface"
                  }`}
                >
                  ۳ ماهه (۱۵٪ تخفیف)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {MEMBERSHIP_PLANS.map((plan) => {
                const isSelected = plan.code === selectedPlanCode;
                const priceText =
                  billingCycle === "monthly"
                    ? plan.monthlyFormatted
                    : plan.quarterlyFormatted;
                const periodLabel =
                  billingCycle === "monthly" ? "/ ماهانه" : "/ ۳ ماهه";

                return (
                  <article
                    key={plan.code}
                    className={`bg-ivory-surface rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 transition-colors ${
                      plan.featured
                        ? "border-2 border-primary"
                        : isSelected
                          ? "border-2 border-ivory-on-surface"
                          : "border border-ivory-border"
                    }`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          dir="ltr"
                          className="font-editorial italic text-[19px] font-semibold text-primary"
                        >
                          {plan.englishLabel}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full font-label text-[12px] font-bold ${
                            plan.featured
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "border border-ivory-border text-ivory-muted"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-headline text-[20px] font-bold text-ivory-on-surface">
                          {plan.title}
                        </h3>
                        <p className="font-body text-[14px] text-ivory-muted mt-1 leading-[1.6]">
                          {plan.subtitle}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-ivory-border flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span
                          className={`font-stat text-[28px] xl:text-[30px] font-bold tabular-nums whitespace-nowrap ${
                            plan.featured ? "text-primary" : "text-ivory-on-surface"
                          }`}
                        >
                          {priceText}
                        </span>
                        <span className="font-label text-[12px] font-bold text-ivory-muted whitespace-nowrap">
                          تومان
                        </span>
                        <span className="font-body text-[13px] text-ivory-muted whitespace-nowrap">
                          {periodLabel}
                        </span>
                      </div>

                      <ul className="flex flex-col gap-2.5 pt-1">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2.5 font-body text-[14px] text-ivory-on-surface"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectPlanAndScroll(plan.code)}
                      className={`w-full min-h-[48px] px-5 rounded-lg font-label text-[15px] font-semibold hover:opacity-90 active:scale-[0.985] transition-[opacity,transform] cursor-pointer ${
                        plan.featured
                          ? "bg-primary text-on-primary"
                          : "bg-ivory-on-surface text-ivory-surface"
                      }`}
                    >
                      {isSelected ? "انتخاب‌شده · تکمیل خرید" : "انتخاب و خرید پلن"}
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Interactive Quick Checkout Panel */}
            <div
              id="plan-checkout"
              className="bg-ivory-surface border border-ivory-border rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center scroll-mt-[96px]"
            >
              <div className="lg:col-span-5 flex flex-col gap-2.5">
                <span className="font-label text-[12px] font-bold text-primary">
                  سبد خرید اشتراک
                </span>
                <h3 className="font-headline text-[20px] font-bold text-ivory-on-surface">
                  {selectedPlan.fullTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full border border-ivory-border font-label text-[12px] font-bold text-ivory-muted">
                    {billingCycle === "monthly" ? "دوره ۱ ماهه" : "دوره ۳ ماهه (۱۵٪ تخفیف)"}
                  </span>
                  <span className="font-stat text-[22px] font-bold text-primary tabular-nums">
                    {billingCycle === "monthly"
                      ? selectedPlan.monthlyFormatted
                      : selectedPlan.quarterlyFormatted}{" "}
                    تومان
                  </span>
                </div>
                <p className="font-body text-[14px] text-ivory-muted leading-[1.65]">
                  پس از ثبت اطلاعات، لینک پرداخت امن و کارت عضویت دیجیتال برای شما ارسال می‌شود.
                </p>
              </div>

              <form
                onSubmit={handlePlanPurchase}
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-end"
                noValidate
              >
                <div>
                  <label
                    htmlFor="buyer-name"
                    className="block font-label text-[13px] font-semibold text-ivory-on-surface mb-1.5"
                  >
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    required
                    maxLength={120}
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="مثلاً مریم کریمی"
                    className="dg-ivory-input w-full min-h-[48px] px-4 rounded-lg text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="buyer-phone"
                    className="block font-label text-[13px] font-semibold text-ivory-on-surface mb-1.5"
                  >
                    شماره موبایل
                  </label>
                  <input
                    id="buyer-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    placeholder="09333305509"
                    className="dg-ivory-input w-full min-h-[48px] px-4 rounded-lg text-[14px]"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={!configured || purchasePending}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-primary text-on-primary rounded-lg font-label text-[15px] font-semibold hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] cursor-pointer"
                  >
                    <span>
                      {purchasePending ? "در حال ثبت..." : "تکمیل خرید و فعال‌سازی"}
                    </span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {purchaseSuccess ? (
                    <span
                      className="inline-flex items-center gap-1.5 font-body text-[13px] font-medium text-primary"
                      role="status"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {purchaseSuccess}
                    </span>
                  ) : purchaseError ? (
                    <span className="font-body text-[13px] font-medium text-primary" role="alert">
                      {purchaseError}
                    </span>
                  ) : !configured ? (
                    <span className="font-body text-[12px] text-ivory-muted" role="status">
                      ثبت آنلاین سفارش پس از بارگذاری سایت در جورچین فعال می‌شود.
                    </span>
                  ) : null}
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* 9. LOCATION, HOURS & CONTACT */}
        <section id="contact" className="py-14 md:py-22 bg-surface scroll-mt-[72px]">
          <div className="max-w-[1216px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-champagne">
                    آدرس و تماس
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[34px] leading-[1.3] font-bold text-on-surface">
                  به باشگاه دات <span className="text-rose-ink">سر بزنید.</span>
                </h2>
              </div>

              <div className="bg-surface-container-low border border-outline-variant rounded-2xl divide-y divide-outline-variant">
                <div className="p-5 flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-label text-[13px] font-semibold text-on-surface">
                      نشانی
                    </div>
                    <p className="font-body text-[14px] text-on-surface-variant mt-0.5">
                      {DOT_BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Clock className="h-5 w-5 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-label text-[13px] font-semibold text-on-surface">
                      ساعات کاری
                    </div>
                    <p className="font-body text-[14px] text-on-surface-variant mt-0.5">
                      {DOT_BRAND.hoursLabel}
                    </p>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Phone className="h-5 w-5 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="font-label text-[13px] font-semibold text-on-surface">
                      تلفن تماس
                    </div>
                    <a
                      href={DOT_BRAND.phoneHref}
                      dir="ltr"
                      className="font-body text-[14px] text-on-surface hover:text-champagne transition-colors tabular-nums mt-0.5 inline-block"
                    >
                      {DOT_BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant rounded-2xl p-6 md:p-8">
              <h3 className="font-headline text-[21px] font-bold text-on-surface mb-1.5">
                درخواست مشاوره و رزرو
              </h3>
              <p className="font-body text-[14px] text-on-surface-variant mb-6 leading-[1.7]">
                شماره تماس خود را بگذارید تا برای هماهنگی ساعت بازدید و جلسه اول با شما تماس بگیریم.
              </p>

              <form onSubmit={handleContactSubmit} className="flex flex-col gap-4" noValidate>
                <div>
                  <label
                    htmlFor="member-name"
                    className="block font-label text-[13px] font-semibold text-on-surface-variant mb-1.5"
                  >
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="member-name"
                    type="text"
                    required
                    maxLength={120}
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    placeholder="مثلاً سارا احمدی"
                    className="dg-dark-input w-full min-h-[48px] px-4 rounded-lg text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="member-phone"
                    className="block font-label text-[13px] font-semibold text-on-surface-variant mb-1.5"
                  >
                    شماره موبایل
                  </label>
                  <input
                    id="member-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={memberPhone}
                    onChange={(e) => setMemberPhone(e.target.value)}
                    placeholder="09333305509"
                    className="dg-dark-input w-full min-h-[48px] px-4 rounded-lg text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!configured || contactPending}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-on-primary rounded-lg font-label text-[15px] font-semibold hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] cursor-pointer"
                >
                  <span>{contactPending ? "در حال ثبت..." : "ثبت درخواست تماس"}</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                {contactSuccess ? (
                  <p className="font-body text-[13px] text-champagne flex items-center gap-1.5" role="status">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                    {contactSuccess}
                  </p>
                ) : contactError ? (
                  <p className="font-body text-[13px] text-rose-ink" role="alert">
                    {contactError}
                  </p>
                ) : !configured ? (
                  <p className="font-body text-[12px] text-on-surface-variant" role="status">
                    در پیش‌نمایش محلی ارسال فرم غیرفعال است؛ پس از ورود سایت در جورچین فعال می‌شود.
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <DotFooter />

      <BookingDialog
        open={Boolean(bookingContext)}
        onClose={() => setBookingContext(null)}
        context={bookingContext}
      />

      <MemberPortalDialog
        open={memberPortalOpen}
        onClose={() => setMemberPortalOpen(false)}
        onGoToMembership={() => scrollToSection("membership")}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
