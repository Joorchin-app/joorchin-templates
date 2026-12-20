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
  Maximize2,
  Phone,
  ShieldCheck,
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
import DotHero from "@/components/dot/DotHero";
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
      heading: "رزرو جلسه اول",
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

  function openPlanInquiry(plan) {
    setBookingContext({
      eyebrow: "استعلام و ثبت‌نام",
      heading: plan.title,
      requestType: "consultation",
      programTitle: `${plan.fullTitle} — شروع از ${plan.monthlyFormatted} تومان / ماهانه`,
    });
  }

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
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
        message: `درخواست مشاوره و هماهنگی جلسه اول — شماره تماس: ${normalizedPhone}`,
      });
      setContactSuccess(
        "درخواست شما ثبت شد. همکاران ما در ساعات کاری با شما تماس می‌گیرند.",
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
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface" dir="rtl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-primary focus:text-on-primary focus:px-4 focus:py-2 focus:rounded-md font-label text-[13px] font-semibold"
      >
        رفتن به محتوای اصلی
      </a>

      <DotHeader
        onOpenMemberPortal={() => setMemberPortalOpen(true)}
        onOpenBooking={openGeneralBooking}
      />

      <main id="main-content" className="flex-1">
        {/* 1. HERO SECTION — PRESERVED UNCHANGED */}
        <DotHero
          onStartMembership={() => scrollToSection("membership")}
          onViewGallery={() => scrollToSection("gallery")}
        />

        {/* 2. STATS BAND */}
        <section
          aria-label="آمار و مشخصات باشگاه"
          className="bg-dark-surface-container-low border-b border-dark-outline-variant"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-dark-outline-variant">
              {STATS.map((stat) => {
                const Icon = STAT_ICONS[stat.icon] || Clock;
                const iconColor =
                  stat.tone === "yellow" ? "text-dark-accent-text" : "text-dark-orange-text";
                return (
                  <div
                    key={stat.id}
                    className="py-6 px-4 flex items-center gap-4"
                  >
                    <Icon className={`h-6 w-6 ${iconColor} shrink-0`} aria-hidden="true" />
                    <div>
                      <div
                        dir="ltr"
                        className="font-stat text-[28px] md:text-[36px] leading-[1.1] font-extrabold text-dark-on-surface tabular-nums"
                      >
                        {stat.value}
                      </div>
                      <div className="font-label text-[12px] font-semibold text-dark-on-surface-variant mt-1">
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
          className="py-14 md:py-22 bg-dark-surface border-b border-dark-outline-variant scroll-mt-[68px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-3 max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    برنامه‌های تمرینی
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-dark-on-surface text-balance">
                  مسیر خودت را <span className="text-dark-accent-text">انتخاب کن.</span>
                </h2>
                <p className="font-body text-[15px] leading-[1.75] text-dark-on-surface-variant text-pretty">
                  از تمرینات پایه قدرتی تا چربی‌سوزی اینتروال و حرکات اصلاحی؛ هر برنامه با توجه به آمادگی بدنی شما تنظیم می‌شود.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="فیلتر برنامه‌های تمرینی"
                className="flex flex-wrap items-center gap-6 border-b border-dark-outline-variant"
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
                      className={`pb-3 font-label text-[15px] font-semibold border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow cursor-pointer ${
                        selected
                          ? "border-neon-yellow text-neon-yellow"
                          : "border-transparent text-dark-on-surface-variant hover:text-dark-on-surface"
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
                {filteredPrograms.map((program) => {
                  const sideBorder =
                    program.accent === "yellow"
                      ? "border-s-2 border-s-neon-yellow"
                      : "border-s-2 border-s-primary";
                  const labelColor =
                    program.labelTone === "orange"
                      ? "text-dark-orange-text"
                      : "text-dark-accent-text";

                  return (
                    <Motion.div
                      layout
                      key={program.slug}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                    >
                      <Link
                        to={`/program/${program.slug}`}
                        className={`group relative overflow-hidden rounded-lg border border-dark-outline-variant ${sideBorder} bg-dark-surface-container-low aspect-[3/4] flex flex-col justify-end p-6 transition-colors duration-220 hover:border-neon-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow`}
                      >
                        <img
                          src={image(program.imageKey)}
                          alt={program.imageAlt}
                          className="absolute inset-0 h-full w-full object-cover dg-photo-warm transition-transform duration-350 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          className="absolute inset-0 dg-card-scrim pointer-events-none"
                          aria-hidden="true"
                        />
                        <div className="relative z-10 flex flex-col gap-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              dir="ltr"
                              className={`font-latin text-[11px] font-bold tracking-[0.14em] ${labelColor}`}
                            >
                              {program.englishLabel}
                            </span>
                            <span className="font-label text-[12px] font-semibold text-dark-on-surface">
                              {program.duration}
                            </span>
                          </div>
                          <h3 className="font-headline text-[20px] font-bold leading-[1.4] text-dark-on-surface">
                            {program.title}
                          </h3>
                          <div className="border-t border-dark-outline-variant pt-2 mt-0.5 flex items-end justify-between gap-2">
                            <p className="font-body text-[13px] leading-[1.65] text-dark-on-surface-variant">
                              {program.shortDescription}
                            </p>
                            <ArrowLeft
                              className="h-4 w-4 text-dark-accent-text shrink-0 transition-transform duration-150 group-hover:-translate-x-1"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </Link>
                    </Motion.div>
                  );
                })}
              </AnimatePresence>
            </Motion.div>

            <div className="mt-8 flex justify-end">
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-dark-accent-text hover:text-dark-orange-text transition-colors duration-150"
              >
                <span>مشاهده فهرست کامل و مقایسه برنامه‌ها</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. WEEKLY TIMETABLE */}
        <section
          id="schedule"
          className="py-14 md:py-22 bg-dark-surface-container-low border-b border-dark-outline-variant scroll-mt-[68px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    برنامه هفتگی
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-dark-on-surface">
                  سانس‌های <span className="text-dark-accent-text">امروز و فردا.</span>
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
                      className={`min-h-[40px] px-4 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow cursor-pointer ${
                        selected
                          ? "bg-primary text-on-primary"
                          : "bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant hover:text-dark-on-surface hover:border-neon-amber/60"
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-dark-surface border border-dark-outline-variant rounded-lg divide-y divide-dark-outline-variant overflow-hidden">
              <AnimatePresence mode="wait">
                <Motion.div
                  key={selectedDay}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="divide-y divide-dark-outline-variant"
                >
                  {daySessions.map((session) => {
                    const percent = Math.min(
                      100,
                      Math.round((session.enrolled / session.capacity) * 100),
                    );
                    const timeDot =
                      session.dotTone === "primary" ? "bg-primary" : "bg-neon-yellow";
                    const barClass =
                      session.barStyle === "primary" ? "bg-primary" : "dg-neon-line";
                    const statusDot =
                      session.statusTone === "lime"
                        ? "bg-neon-lime"
                        : session.statusTone === "amber"
                          ? "bg-neon-amber"
                          : "bg-neon-yellow";

                    return (
                      <div
                        key={session.id}
                        className="p-5 md:p-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4"
                      >
                        <div className="md:col-span-3 lg:col-span-2 flex items-center gap-2.5">
                          <span
                            className={`inline-block w-2 h-2 rounded-full ${timeDot} shrink-0`}
                            aria-hidden="true"
                          />
                          <span
                            dir="ltr"
                            className="font-headline text-[16px] font-semibold text-dark-on-surface tabular-nums"
                          >
                            {session.time}
                          </span>
                        </div>

                        <div className="md:col-span-4">
                          <Link
                            to={`/program/${session.programSlug}`}
                            className="font-headline text-[17px] font-semibold text-dark-on-surface hover:text-dark-accent-text transition-colors duration-150"
                          >
                            {session.title}
                          </Link>
                          <div className="font-body text-[13px] text-dark-on-surface-variant mt-0.5">
                            مربی {session.coach} · {session.hall}
                          </div>
                        </div>

                        <div className="md:col-span-3 lg:col-span-4 flex items-center gap-4">
                          <div className="flex-1 h-1.5 bg-dark-surface-container-high rounded-full overflow-hidden">
                            <div
                              className={`h-full ${barClass} rounded-full transition-[width] duration-300`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <span
                            role="status"
                            className="inline-flex items-center gap-2 min-h-[28px] px-3 py-1 rounded-full bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant shrink-0"
                          >
                            <span
                              className={`inline-block w-2 h-2 rounded-full ${statusDot} shrink-0`}
                              aria-hidden="true"
                            />
                            <span className="font-label text-[12px] font-semibold tabular-nums">
                              {session.statusLabel}
                            </span>
                          </span>
                        </div>

                        <div className="md:col-span-2 flex md:justify-end">
                          <button
                            type="button"
                            onClick={() => openClassBooking(session)}
                            className="inline-flex items-center justify-center min-h-[44px] px-4 bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-md font-label text-[13px] font-semibold hover:border-neon-amber transition-colors duration-150 cursor-pointer"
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

            <div className="mt-6 flex justify-end">
              <Link
                to="/schedule"
                className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-dark-accent-text hover:text-dark-orange-text transition-colors duration-150"
              >
                <span>مشاهده ماتریس کامل هفتگی و فیلتر مربی</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. WHY DOT — ARCHED-MIRROR NEON INTERIOR */}
        <section
          id="why-dot"
          className="py-14 md:py-22 bg-dark-surface border-b border-dark-outline-variant scroll-mt-[68px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden border-2 border-neon-amber/60 dg-neon-arch aspect-[4/3] bg-dark-surface-container-low">
                <img
                  src={image("gym-interior")}
                  alt="آینه‌های قوسی با نورپردازی نئون زرد و نارنجی و دیوار بتنی مات در فضای داخلی باشگاه دات"
                  className="h-full w-full object-cover"
                />
              </div>
            </Motion.div>

            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT }}
              className="lg:col-span-6 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    چرا باشگاه دات
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-dark-on-surface text-balance">
                  نور گرم، تمرین واقعی،{" "}
                  <span className="text-dark-accent-text">بدون حاشیه.</span>
                </h2>
              </div>

              <div className="divide-y divide-dark-outline-variant border-t border-b border-dark-outline-variant">
                {WHY_DOT_REASONS.map((reason) => (
                  <div key={reason.number} className="py-4 flex items-start gap-4">
                    <span
                      dir="ltr"
                      className={`font-headline text-[24px] leading-[1.35] font-bold tabular-nums shrink-0 ${
                        reason.tone === "yellow"
                          ? "text-dark-accent-text"
                          : "text-dark-orange-text"
                      }`}
                    >
                      {reason.number}
                    </span>
                    <div>
                      <h3 className="font-headline text-[17px] font-semibold text-dark-on-surface mb-1">
                        {reason.title}
                      </h3>
                      <p className="font-body text-[13px] md:text-[14px] leading-[1.7] text-dark-on-surface-variant text-pretty">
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
          className="py-14 md:py-22 bg-dark-surface-container-low border-b border-dark-outline-variant scroll-mt-[68px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <div className="flex flex-col gap-3 mb-10">
              <div className="flex items-center gap-3">
                <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                  تیم مربیان
                </span>
              </div>
              <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-dark-on-surface">
                همراهان <span className="text-dark-accent-text">مسیر شما.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {COACHES.map((coach) => {
                const monogramColor =
                  coach.tone === "yellow"
                    ? "text-dark-accent-text"
                    : "text-dark-orange-text";
                const underlineHover =
                  coach.tone === "yellow"
                    ? "group-hover:border-neon-yellow"
                    : "group-hover:border-primary";

                return (
                  <article
                    key={coach.id}
                    className="group bg-dark-surface border border-dark-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6 hover:border-neon-amber/60 transition-colors duration-150"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex items-center justify-center w-12 h-12 rounded-md bg-dark-surface-container-high border border-neon-amber/40 font-headline text-[20px] font-bold ${monogramColor}`}
                        >
                          {coach.initials}
                        </span>
                        <span className="font-label text-[12px] font-semibold text-dark-on-surface-variant">
                          {coach.shift}
                        </span>
                      </div>
                      <div>
                        <h3
                          className={`font-headline text-[20px] font-bold text-dark-on-surface inline-block border-b border-transparent ${underlineHover} transition-colors duration-150`}
                        >
                          {coach.name}
                        </h3>
                        <p className="font-body text-[13px] md:text-[14px] leading-[1.7] text-dark-on-surface-variant mt-2 text-pretty">
                          {coach.bio}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-dark-outline-variant">
                      {coach.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-dark-surface-container text-dark-on-surface-variant font-label text-[12px] font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. GALLERY MOSAIC */}
        <section
          id="gallery"
          className="py-14 md:py-22 bg-dark-surface border-b border-dark-outline-variant scroll-mt-[68px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    فضای باشگاه
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-dark-on-surface">
                  جزئیات <span className="text-dark-accent-text">باشگاه دات.</span>
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-dark-accent-text hover:text-dark-orange-text transition-colors duration-150"
                >
                  <span>ورود به گالری کامل</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={DOT_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-[13px] font-semibold text-dark-orange-text hover:text-dark-accent-text transition-colors duration-150"
                >
                  اینستاگرام {DOT_BRAND.instagramHandle} ←
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`بزرگ‌نمایی: ${item.alt}`}
                  className={`group relative rounded-lg overflow-hidden border transition-colors duration-150 cursor-pointer ${
                    item.featured
                      ? "col-span-2 row-span-2 aspect-square md:aspect-auto border-neon-amber/50 hover:border-neon-yellow"
                      : "aspect-square border-dark-outline-variant hover:border-neon-amber"
                  }`}
                >
                  <img
                    src={image(item.imageKey)}
                    alt={item.alt}
                    className={`h-full w-full object-cover transition-transform duration-350 ease-out group-hover:scale-[1.03] ${
                      item.warmFilter ? "dg-photo-warm" : ""
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0F0E0D]/0 group-hover:bg-[#0F0E0D]/28 transition-colors flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-surface/90 border border-neon-amber/70 text-dark-accent-text">
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 8. WARM-IVORY DAYLIGHT BAND: MEMBER PREVIEW & PLANS */}
        <section
          id="membership"
          className="py-14 md:py-22 bg-light-surface text-light-on-surface border-b border-light-outline-variant scroll-mt-[68px]"
        >
          <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Member Area Preview */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-light-accent-text">
                    حساب کاربری اعضا
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-light-on-surface text-balance">
                  پیگیری جلسات و{" "}
                  <span className="text-light-accent-text">پیشرفت هفتگی.</span>
                </h2>
                <p className="font-body text-[15px] leading-[1.75] text-light-on-surface-variant text-pretty">
                  اعضای باشگاه دات می‌توانند زمان سانس بعدی، تعداد جلسات باقی‌مانده و روند تمرین هفتگی خود را ببینند.
                </p>
              </div>

              <article className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 flex flex-col gap-5">
                <header className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-3.5">
                  <div>
                    <h3 className="font-headline text-[20px] font-bold text-light-on-surface">
                      جلسه بعدی شما
                    </h3>
                    <p className="font-body text-[13px] text-light-on-surface-variant mt-0.5">
                      سه‌شنبه · ۱۸:۳۰
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface font-label text-[12px] font-semibold border border-light-outline-variant">
                    نمونه پنل
                  </span>
                </header>

                <div className="grid grid-cols-2 gap-4 items-center">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                      جلسات باقی‌مانده
                    </span>
                    <div className="font-stat text-[30px] md:text-[34px] font-extrabold leading-[1.1] text-light-on-surface tabular-nums">
                      ۸ از ۱۲
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <svg
                      width="72"
                      height="72"
                      viewBox="0 0 72 72"
                      aria-label="۸ جلسه از ۱۲ جلسه باقی‌مانده"
                    >
                      <circle
                        cx="36"
                        cy="36"
                        r="30"
                        fill="none"
                        stroke="#E8D4B0"
                        strokeWidth="6"
                      />
                      <circle
                        cx="36"
                        cy="36"
                        r="30"
                        fill="none"
                        stroke="#FF8A00"
                        strokeWidth="6"
                        strokeDasharray="188.4"
                        strokeDashoffset="62.8"
                        strokeLinecap="round"
                        transform="rotate(-90 36 36)"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            </div>

            {/* Membership Plans */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-light-accent-text">
                    تعرفه عضویت
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-light-on-surface">
                  ثبت‌نام حضوری و{" "}
                  <span className="text-light-accent-text">شفاف.</span>
                </h2>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg divide-y divide-light-outline-variant">
                {MEMBERSHIP_PLANS.map((plan) => (
                  <div
                    key={plan.code}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-headline text-[20px] font-bold text-light-on-surface">
                        {plan.title}
                      </h3>
                      <p className="font-body text-[13px] md:text-[14px] text-light-on-surface-variant mt-1 leading-[1.65]">
                        {plan.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openPlanInquiry(plan)}
                      className={`inline-flex items-center justify-center min-h-[44px] px-5 rounded-md font-label text-[13px] font-semibold shrink-0 hover:opacity-90 active:scale-[0.985] transition-[opacity,transform] duration-150 cursor-pointer ${
                        plan.featured
                          ? "bg-primary text-on-primary"
                          : "bg-light-secondary text-light-on-secondary"
                      }`}
                    >
                      {plan.buttonLabel}
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-2 font-label text-[13px] font-bold text-light-accent-text hover:opacity-80 transition-opacity"
                >
                  <span>مقایسه پلن‌ها و ثبت‌نام آنلاین</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 9. LOCATION, HOURS & CONTACT */}
        <section id="contact" className="py-14 md:py-22 bg-dark-surface scroll-mt-[68px]">
          <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    آدرس و تماس
                  </span>
                </div>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.28] font-bold text-dark-on-surface">
                  به باشگاه دات{" "}
                  <span className="text-dark-accent-text">سر بزنید.</span>
                </h2>
              </div>

              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-lg divide-y divide-dark-outline-variant">
                <div className="p-5 flex items-start gap-4">
                  <MapPin
                    className="h-5 w-5 text-dark-accent-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-label text-[13px] font-semibold text-dark-on-surface">
                      نشانی
                    </div>
                    <p className="font-body text-[13px] md:text-[14px] text-dark-on-surface-variant mt-0.5">
                      {DOT_BRAND.address}
                    </p>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Clock
                    className="h-5 w-5 text-dark-orange-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-label text-[13px] font-semibold text-dark-on-surface">
                      ساعات کاری
                    </div>
                    <p className="font-body text-[13px] md:text-[14px] text-dark-on-surface-variant mt-0.5">
                      {DOT_BRAND.hoursLabel}
                    </p>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Phone
                    className="h-5 w-5 text-dark-accent-text shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-label text-[13px] font-semibold text-dark-on-surface">
                      تلفن تماس
                    </div>
                    <a
                      href={DOT_BRAND.phoneHref}
                      dir="ltr"
                      className="font-body text-[13px] md:text-[14px] text-dark-on-surface hover:text-dark-accent-text transition-colors duration-150 tabular-nums mt-0.5 inline-block"
                    >
                      {DOT_BRAND.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-dark-accent-text hover:text-dark-orange-text transition-colors duration-150"
                >
                  <span>نقشه دسترسی و میز پذیرش کامل</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-dark-surface-container-low border border-dark-outline-variant rounded-lg p-6 md:p-10">
              <h3 className="font-headline text-[20px] font-bold text-dark-on-surface mb-1.5">
                درخواست مشاوره و رزرو
              </h3>
              <p className="font-body text-[13px] md:text-[14px] text-dark-on-surface-variant mb-6 leading-[1.7]">
                شماره تماس خود را بگذارید تا برای هماهنگی ساعت بازدید و جلسه اول با شما تماس بگیریم.
              </p>

              <form onSubmit={handleContactSubmit} className="flex flex-col gap-4" noValidate>
                <div>
                  <label
                    htmlFor="member-name"
                    className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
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
                    className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="member-phone"
                    className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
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
                    className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!configured || contactPending}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-primary text-on-primary rounded-md font-label text-[15px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow cursor-pointer"
                >
                  <span>{contactPending ? "در حال ثبت..." : "ثبت درخواست تماس"}</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                {contactSuccess ? (
                  <p
                    className="font-body text-[13px] text-dark-accent-text flex items-center gap-1.5"
                    role="status"
                  >
                    <CheckCircle2 className="h-4 w-4 text-neon-lime shrink-0" />
                    {contactSuccess}
                  </p>
                ) : contactError ? (
                  <p className="font-body text-[13px] text-error" role="alert">
                    {contactError}
                  </p>
                ) : !configured ? (
                  <p className="font-body text-[12px] text-dark-on-surface-variant" role="status">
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
