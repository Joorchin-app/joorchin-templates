import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Flame, Sparkles } from "lucide-react";
import { image } from "@/lib/images";
import {
  COACHES,
  FIRST_VISIT_STEPS,
  PROGRAM_GOALS,
  PROGRAM_METRICS,
  PROGRAMS,
  toPersianDigits,
} from "@/data/dotGym";
import DotPageShell from "@/components/dot/DotPageShell";
import {
  HairlineDraw,
  ParallaxDrift,
} from "@/components/dot/motion/pageMotions";
import {
  DG_EASE_OUT,
  DG_EASE_SNAP,
  DG_SPRING_SNAPPY,
  DG_VIEWPORT,
  asymmetricDelay,
} from "@/components/dot/motion/motionTokens";

const EASE_OUT = DG_EASE_SNAP;

function DotScale({ value, tone = "yellow", label, animateKey = "static" }) {
  const reduce = useReducedMotion();
  const filledClass = tone === "orange" ? "bg-primary" : "bg-neon-yellow";
  return (
    <div
      className="flex items-center gap-1.5"
      aria-label={`${label}: ${toPersianDigits(value)} از ۵`}
    >
      {[1, 2, 3, 4, 5].map((step) => {
        const active = step <= value;
        return (
          <Motion.span
            key={`${animateKey}-${step}`}
            initial={
              reduce
                ? { opacity: active ? 1 : 0.4 }
                : { opacity: active ? 0.2 : 0.4, scale: active ? 0.55 : 0.9 }
            }
            whileInView={
              reduce
                ? { opacity: active ? 1 : 0.4 }
                : { opacity: 1, scale: 1 }
            }
            viewport={DG_VIEWPORT}
            transition={{
              duration: reduce ? 0.12 : 0.48,
              delay: reduce ? 0 : (step - 1) * 0.09,
              ease: DG_EASE_OUT,
            }}
            className={`inline-block h-2 w-2 rounded-full transition-colors ${
              active
                ? filledClass
                : "bg-dark-surface-container-high border border-dark-outline-variant"
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

export default function Programs() {
  const reduce = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState(PROGRAMS[0].slug);
  const [selectedGoal, setSelectedGoal] = useState(null);

  const activeProgram = useMemo(
    () => PROGRAMS.find((p) => p.slug === activeSlug) || PROGRAMS[0],
    [activeSlug],
  );
  const activeMetrics = PROGRAM_METRICS[activeProgram.slug] || PROGRAM_METRICS["strength-sculpt"];
  const recommendedSlug = selectedGoal
    ? PROGRAM_GOALS.find((g) => g.id === selectedGoal)?.programSlug
    : null;

  function handleGoalSelect(goal) {
    if (selectedGoal === goal.id) {
      setSelectedGoal(null);
      return;
    }
    setSelectedGoal(goal.id);
    setActiveSlug(goal.programSlug);
  }

  return (
    <DotPageShell
      title="برنامه‌های تمرینی | باشگاه بدنسازی دات"
      description="مقایسه برنامه‌های تخصصی قدرتی، چربی‌سوزی (HIIT)، کُر و اصلاحی در باشگاه بدنسازی دات لاهیجان."
    >
      {({ openBooking }) => (
        <>
          {/* 1. EDITORIAL MASTHEAD — Parallax watermark + staggered masked title */}
          <section className="relative overflow-hidden border-b border-dark-outline-variant bg-dark-surface pt-12 pb-10 md:pt-20 md:pb-14">
            <ParallaxDrift
              offset={36}
              className="pointer-events-none select-none absolute -top-6 left-4 md:left-12"
            >
              <Motion.span
                dir="ltr"
                aria-hidden="true"
                initial={reduce ? { opacity: 0.4 } : { opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.85, ease: DG_EASE_SNAP }}
                className="block font-stat text-[140px] md:text-[260px] font-black leading-none text-dark-surface-container-low/90"
              >
                04
              </Motion.span>
            </ParallaxDrift>

            <div className="relative z-10 max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <HairlineDraw className="w-8 h-0.5 dg-neon-line" duration={0.55} />
                    <Motion.span
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1, ease: DG_EASE_SNAP }}
                      className="font-label text-[12px] font-semibold text-dark-accent-text"
                    >
                      فهرست تخصصی برنامه‌ها · DOT CURRICULUM
                    </Motion.span>
                  </div>
                  <Motion.h1
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.56, delay: 0.08, ease: DG_EASE_SNAP }}
                    className="font-display text-[36px] md:text-[56px] font-extrabold leading-[1.15] text-dark-on-surface text-balance"
                  >
                    چهار مسیر تمرینی،{" "}
                    <span className="text-dark-accent-text">یک استاندارد واقعی.</span>
                  </Motion.h1>
                  <Motion.p
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: 0.18, ease: DG_EASE_OUT }}
                    className="mt-5 font-body text-[15px] md:text-[17px] leading-[1.85] text-dark-on-surface-variant max-w-[60ch]"
                  >
                    اینجا لیست کلاس‌های شلوغ نیست؛ چهار دیسیپلین طراحی‌شده برای بدن بانوان است. روی هر برنامه مکث کنید تا ساختار جلسه، شدت، مربی و تجهیزات آن را در لحظه ببینید.
                  </Motion.p>
                </div>

                <Motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.46, delay: 0.22, ease: DG_EASE_SNAP }}
                  className="flex flex-wrap items-center gap-3 shrink-0"
                >
                  <Link
                    to="/schedule"
                    className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-md border border-dark-outline-variant bg-dark-surface-container-low font-label text-[14px] font-semibold text-dark-on-surface hover:border-neon-amber transition-colors"
                  >
                    <Calendar className="h-4 w-4 text-dark-accent-text" aria-hidden="true" />
                    <span>مشاهده تقویم هفتگی</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        eyebrow: "مشاوره انتخاب برنامه",
                        heading: "هماهنگی ارزیابی اولیه",
                        requestType: "consultation",
                        programTitle: "مشاوره رایگان برای انتخاب مسیر تمرینی مناسب",
                      })
                    }
                    className="dg-sheen-btn inline-flex items-center gap-2 min-h-[48px] px-6 rounded-md bg-primary text-on-primary font-label text-[14px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] cursor-pointer"
                  >
                    <span>مشاوره انتخاب مسیر</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Motion.div>
              </div>

              {/* Goal Matcher Ribbon with gliding lock-on border */}
              <div className="mt-10 pt-7 border-t border-dark-outline-variant">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-4 w-4 text-dark-orange-text" aria-hidden="true" />
                  <span className="font-label text-[13px] font-semibold text-dark-on-surface-variant">
                    هدفتان چیست؟ روی یکی بزنید تا برنامه پیشنهادی برجسته شود:
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {PROGRAM_GOALS.map((goal, idx) => {
                    const isSelected = selectedGoal === goal.id;
                    return (
                      <Motion.button
                        key={goal.id}
                        type="button"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.36,
                          delay: reduce ? 0 : 0.24 + asymmetricDelay(idx, 0.055),
                          ease: DG_EASE_SNAP,
                        }}
                        onClick={() => handleGoalSelect(goal)}
                        className={`relative text-right px-4 py-3.5 border transition-colors cursor-pointer rounded-md dg-lift-card ${
                          isSelected
                            ? "border-transparent bg-dark-surface-container text-dark-on-surface"
                            : "border-dark-outline-variant bg-dark-surface-container-low/70 text-dark-on-surface-variant hover:border-neon-amber/60 hover:text-dark-on-surface"
                        }`}
                      >
                        {isSelected ? (
                          <Motion.span
                            layoutId="programs-goal-lock"
                            transition={DG_SPRING_SNAPPY}
                            className="pointer-events-none absolute inset-0 rounded-md border border-neon-yellow dg-neon-frame"
                            aria-hidden="true"
                          />
                        ) : null}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="font-headline text-[14px] font-bold">
                            {goal.label}
                          </span>
                          <span
                            className={`h-2 w-2 rounded-full shrink-0 ${
                              isSelected ? "bg-neon-yellow dg-live-marker" : "bg-dark-outline"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                        <p className="relative z-10 mt-1 font-body text-[12px] text-dark-on-surface-variant leading-[1.6]">
                          {goal.subtitle}
                        </p>
                      </Motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 2. ASYMMETRIC SPLIT INDEX & STICKY LOOKBOOK PREVIEW */}
          <section className="py-12 md:py-20 bg-dark-surface-container-low border-b border-dark-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Hairline Editorial Ledger */}
              <div className="lg:col-span-7 border-t border-dark-outline-variant divide-y divide-dark-outline-variant">
                {PROGRAMS.map((program, idx) => {
                  const isActive = activeSlug === program.slug;
                  const isRecommended = recommendedSlug === program.slug;
                  const metrics = PROGRAM_METRICS[program.slug];
                  const coach = COACHES.find((c) => c.id === program.coachId);
                  const accentText =
                    program.labelTone === "orange"
                      ? "text-dark-orange-text"
                      : "text-dark-accent-text";

                  return (
                    <article
                      key={program.slug}
                      onMouseEnter={() => setActiveSlug(program.slug)}
                      className={`py-7 transition-colors ${
                        isActive ? "bg-dark-surface/60 px-4 md:px-6 -mx-4 md:-mx-6 rounded-md" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveSlug(program.slug)}
                        aria-expanded={isActive}
                        className="w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow rounded-sm"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4 md:gap-6 min-w-0">
                            <span
                              dir="ltr"
                              className={`font-stat text-[28px] md:text-[36px] font-black leading-none tabular-nums shrink-0 transition-colors ${
                                isActive ? accentText : "text-dark-outline"
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                                <span
                                  dir="ltr"
                                  className={`font-latin text-[11px] font-bold tracking-[0.14em] ${accentText}`}
                                >
                                  {program.englishLabel}
                                </span>
                                {isRecommended ? (
                                  <span className="px-2 py-0.5 rounded-full bg-neon-lime/15 text-neon-lime border border-neon-lime/40 font-label text-[11px] font-semibold">
                                    پیشنهاد هدف شما
                                  </span>
                                ) : null}
                              </div>
                              <h2 className="font-headline text-[24px] md:text-[30px] font-bold text-dark-on-surface leading-[1.25]">
                                {program.title}
                              </h2>
                              <p className="mt-2 font-body text-[14px] md:text-[15px] text-dark-on-surface-variant leading-[1.75]">
                                {program.shortDescription}
                              </p>
                            </div>
                          </div>

                          <div className="hidden sm:flex flex-col items-end gap-1 shrink-0 pt-1">
                            <span className="font-label text-[13px] font-semibold text-dark-on-surface tabular-nums">
                              {program.duration}
                            </span>
                            <span className="font-body text-[12px] text-dark-on-surface-variant">
                              {program.hall}
                            </span>
                          </div>
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive ? (
                          <Motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <div className="pt-5 mt-5 border-t border-dark-outline-variant/80 pr-0 sm:pr-[60px] flex flex-col gap-5">
                              {/* Mobile inline image */}
                              <div className="lg:hidden overflow-hidden rounded-lg border border-neon-amber/50 aspect-[16/10]">
                                <img
                                  src={image(program.imageKey)}
                                  alt={program.imageAlt}
                                  className="h-full w-full object-cover dg-photo-warm"
                                />
                              </div>

                              <p className="font-body text-[14px] leading-[1.85] text-dark-on-surface-variant">
                                {program.fullDescription}
                              </p>

                              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
                                <span className="inline-flex items-center gap-1.5 text-dark-on-surface">
                                  <Clock className="h-4 w-4 text-dark-accent-text" aria-hidden="true" />
                                  <span>{program.duration} · {program.level}</span>
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-dark-on-surface">
                                  <Flame className="h-4 w-4 text-dark-orange-text" aria-hidden="true" />
                                  <span>حدود {metrics?.calories} کالری</span>
                                </span>
                                {coach ? (
                                  <span className="text-dark-on-surface-variant">
                                    مربی مسئول: <strong className="text-dark-on-surface font-semibold">{coach.name}</strong>
                                  </span>
                                ) : null}
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {program.equipment.map((eq) => (
                                  <span
                                    key={eq}
                                    className="px-3 py-1 rounded-full bg-dark-surface border border-dark-outline-variant font-label text-[12px] font-medium text-dark-on-surface-variant"
                                  >
                                    {eq}
                                  </span>
                                ))}
                              </div>

                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Link
                                  to={`/program/${program.slug}`}
                                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-md bg-primary text-on-primary font-label text-[13px] font-semibold dg-neon-glow-btn hover:opacity-90"
                                >
                                  <span>جزئیات کامل و سانس‌ها</span>
                                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                                </Link>
                                <button
                                  type="button"
                                  onClick={() =>
                                    openBooking({
                                      eyebrow: "رزرو برنامه",
                                      heading: `رزرو ${program.title}`,
                                      requestType: "class_booking",
                                      programTitle: `${program.title} — مربی ${program.coachName}`,
                                    })
                                  }
                                  className="inline-flex items-center min-h-[44px] px-5 rounded-md border border-dark-outline-variant bg-dark-surface-container font-label text-[13px] font-semibold text-dark-on-surface hover:border-neon-amber cursor-pointer"
                                >
                                  رزرو جلسه آزمایشی
                                </button>
                              </div>
                            </div>
                          </Motion.div>
                        ) : null}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>

              {/* Sticky Arch-Framed Monolith Preview (Desktop) — Vertical curtain wipe */}
              <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[96px]">
                <div className="relative overflow-hidden border-2 border-neon-amber/60 dg-neon-arch aspect-[4/5] bg-dark-surface">
                  <AnimatePresence mode="wait">
                    <Motion.img
                      key={activeProgram.slug}
                      src={image(activeProgram.imageKey)}
                      alt={activeProgram.imageAlt}
                      initial={
                        reduce
                          ? { opacity: 0.2 }
                          : {
                              opacity: 0.35,
                              scale: 1.07,
                              clipPath: "inset(100% 0% 0% 0%)",
                            }
                      }
                      animate={
                        reduce
                          ? { opacity: 1 }
                          : {
                              opacity: 1,
                              scale: 1,
                              clipPath: "inset(0% 0% 0% 0%)",
                            }
                      }
                      exit={
                        reduce
                          ? { opacity: 0 }
                          : {
                              opacity: 0.25,
                              scale: 0.98,
                              clipPath: "inset(0% 0% 100% 0%)",
                            }
                      }
                      transition={{ duration: reduce ? 0.16 : 0.48, ease: EASE_OUT }}
                      className="h-full w-full object-cover dg-photo-warm"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 dg-card-scrim pointer-events-none" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-7 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="font-latin text-[11px] font-bold tracking-[0.16em] text-dark-accent-text">
                        {activeProgram.englishLabel}
                      </span>
                      <span className="font-label text-[12px] font-semibold text-dark-on-surface tabular-nums">
                        {toPersianDigits(activeProgram.scheduleSummary.length)} سانس هفتگی
                      </span>
                    </div>
                    <AnimatePresence mode="wait">
                      <Motion.div
                        key={`title-${activeProgram.slug}`}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: DG_EASE_SNAP }}
                        className="font-headline text-[24px] font-bold text-dark-on-surface"
                      >
                        {activeProgram.title}
                      </Motion.div>
                    </AnimatePresence>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-dark-outline-variant/70 text-[12px]">
                      <div className="flex items-center justify-between">
                        <span className="text-dark-on-surface-variant">قدرتی</span>
                        <DotScale
                          animateKey={`s-${activeProgram.slug}`}
                          value={activeMetrics.strength}
                          tone="yellow"
                          label="بار قدرتی"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-dark-on-surface-variant">قلبی</span>
                        <DotScale
                          animateKey={`c-${activeProgram.slug}`}
                          value={activeMetrics.cardio}
                          tone="orange"
                          label="شدت قلبی"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </section>

          {/* 3. INTENSITY & PROFILE MATRIX (Pure hairline ledger) */}
          <section className="py-14 md:py-20 bg-dark-surface border-b border-dark-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                    <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                      مقایسه فنی
                    </span>
                  </div>
                  <h2 className="font-headline text-[26px] md:text-[36px] font-bold text-dark-on-surface">
                    پروفایل شدت و <span className="text-dark-accent-text">فشار تمرینی.</span>
                  </h2>
                </div>
                <p className="font-body text-[13px] text-dark-on-surface-variant max-w-sm">
                  مقیاس ۱ تا ۵ بر اساس طراحی استاندارد جلسات در باشگاه بدنسازی دات.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse">
                  <thead>
                    <tr className="border-b border-dark-outline text-right">
                      <th className="py-4 pl-4 font-label text-[13px] font-semibold text-dark-on-surface-variant">
                        برنامه
                      </th>
                      <th className="py-4 px-3 font-label text-[13px] font-semibold text-dark-on-surface-variant">
                        بار قدرتی
                      </th>
                      <th className="py-4 px-3 font-label text-[13px] font-semibold text-dark-on-surface-variant">
                        فشار قلبی
                      </th>
                      <th className="py-4 px-3 font-label text-[13px] font-semibold text-dark-on-surface-variant">
                        دقت تکنیک
                      </th>
                      <th className="py-4 px-3 font-label text-[13px] font-semibold text-dark-on-surface-variant">
                        مناسب مبتدی
                      </th>
                      <th className="py-4 pr-3 font-label text-[13px] font-semibold text-dark-on-surface-variant text-left">
                        انرژی تقریبی
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-outline-variant">
                    {PROGRAMS.map((program, idx) => {
                      const m = PROGRAM_METRICS[program.slug];
                      return (
                        <Motion.tr
                          key={program.slug}
                          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 30 }}
                          whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                          viewport={DG_VIEWPORT}
                          transition={{
                            duration: reduce ? 0.2 : 0.72,
                            delay: reduce ? 0 : asymmetricDelay(idx, 0.14),
                            ease: DG_EASE_SNAP,
                          }}
                          className="hover:bg-dark-surface-container-low/70 transition-colors"
                        >
                          <td className="py-5 pl-4">
                            <Link
                              to={`/program/${program.slug}`}
                              className="font-headline text-[16px] font-bold text-dark-on-surface hover:text-dark-accent-text transition-colors"
                            >
                              {program.title}
                            </Link>
                            <div dir="ltr" className="font-latin text-[11px] font-semibold tracking-[0.1em] text-dark-on-surface-variant text-right mt-0.5">
                              {program.englishLabel}
                            </div>
                          </td>
                          <td className="py-5 px-3">
                            <DotScale animateKey={`m-str-${program.slug}`} value={m.strength} tone="yellow" label="بار قدرتی" />
                          </td>
                          <td className="py-5 px-3">
                            <DotScale animateKey={`m-car-${program.slug}`} value={m.cardio} tone="orange" label="فشار قلبی" />
                          </td>
                          <td className="py-5 px-3">
                            <DotScale animateKey={`m-tec-${program.slug}`} value={m.technique} tone="yellow" label="دقت تکنیک" />
                          </td>
                          <td className="py-5 px-3">
                            <DotScale animateKey={`m-beg-${program.slug}`} value={m.beginner} tone="orange" label="مناسب مبتدی" />
                          </td>
                          <td className="py-5 pr-3 text-left font-stat text-[14px] font-bold text-dark-on-surface tabular-nums">
                            {m.calories} <span className="font-label text-[12px] font-medium text-dark-on-surface-variant">kcal</span>
                          </td>
                        </Motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4. FIRST VISIT HORIZONTAL JOURNEY */}
          <section className="py-14 md:py-20 bg-dark-surface-container-low">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div>
                  <span className="font-label text-[12px] font-semibold text-dark-orange-text">
                    شروع بدون استرس
                  </span>
                  <h2 className="mt-2 font-headline text-[26px] md:text-[34px] font-bold text-dark-on-surface">
                    از اولین ورود تا <span className="text-dark-accent-text">ریتم منظم.</span>
                  </h2>
                </div>
                <Link
                  to="/membership"
                  className="font-label text-[13px] font-semibold text-dark-accent-text hover:text-dark-orange-text transition-colors"
                >
                  بررسی تعرفه‌ها و ثبت‌نام ←
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
                {FIRST_VISIT_STEPS.map((step, idx) => (
                  <Motion.div
                    key={step.number}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 34 + idx * 14 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.24 : 0.78,
                      delay: reduce ? 0 : asymmetricDelay(idx, 0.15),
                      ease: DG_EASE_SNAP,
                    }}
                    className="relative pt-6 border-t-2 border-dark-outline-variant"
                  >
                    <HairlineDraw
                      className={`absolute -top-[2px] right-0 h-[2px] w-24 ${
                        step.tone === "yellow" ? "bg-neon-yellow" : "bg-primary"
                      }`}
                    />
                    <div
                      dir="ltr"
                      className={`font-stat text-[40px] font-black leading-none tabular-nums text-right ${
                        step.tone === "yellow" ? "text-dark-accent-text" : "text-dark-orange-text"
                      }`}
                    >
                      {step.number}
                    </div>
                    <h3 className="mt-4 font-headline text-[20px] font-bold text-dark-on-surface">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-body text-[14px] leading-[1.8] text-dark-on-surface-variant">
                      {step.detail}
                    </p>
                  </Motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </DotPageShell>
  );
}
