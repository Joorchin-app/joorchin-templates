import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion as Motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Dumbbell,
  Flame,
  MapPin,
} from "lucide-react";
import { image } from "@/lib/images";
import { COACHES, PROGRAM_DETAIL_EXTRAS, PROGRAMS, toPersianDigits } from "@/data/dotGym";
import DotHeader from "@/components/dot/DotHeader";
import DotFooter from "@/components/dot/DotFooter";
import BookingDialog from "@/components/dot/BookingDialog";
import MemberPortalDialog from "@/components/dot/MemberPortalDialog";
import LiveCapacityMeter from "@/components/dot/LiveCapacityMeter";
import SeoHead from "@/seo/SeoHead";
import {
  CurtainReveal,
  HairlineDraw,
  ParallaxDrift,
  ScrollProgressRail,
} from "@/components/dot/motion/pageMotions";
import {
  DG_EASE_OUT,
  DG_EASE_SNAP,
  DG_SPRING_SNAPPY,
  DG_VIEWPORT,
  asymmetricDelay,
} from "@/components/dot/motion/motionTokens";

export default function ProgramDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const program = PROGRAMS.find((item) => item.slug === slug) || null;
  const extras = program ? PROGRAM_DETAIL_EXTRAS[program.slug] || null : null;
  const coach = program
    ? COACHES.find((c) => c.id === program.coachId) || COACHES[0]
    : null;
  const otherPrograms = PROGRAMS.filter((item) => item.slug !== slug);

  const [bookingContext, setBookingContext] = useState(null);
  const [memberPortalOpen, setMemberPortalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!program) {
    return (
      <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface" dir="rtl">
        <DotHeader
          onOpenMemberPortal={() => setMemberPortalOpen(true)}
          onOpenBooking={() =>
            setBookingContext({
              eyebrow: "رزرو آنلاین",
              heading: "رزرو جلسه اول",
              requestType: "trial_session",
            })
          }
        />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center gap-4">
          <p className="font-headline text-[24px] font-bold">این برنامه پیدا نشد</p>
          <p className="font-body text-[15px] text-dark-on-surface-variant">
            برنامه انتخابی ممکن است جابه‌جا شده باشد.
          </p>
          <Link
            to="/programs"
            className="mt-2 inline-flex items-center gap-2 min-h-[46px] px-6 rounded-md bg-primary text-on-primary font-label text-[14px] font-semibold dg-neon-glow-btn hover:opacity-90"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>بازگشت به برنامه‌ها</span>
          </Link>
        </main>
        <DotFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface" dir="rtl">
      <SeoHead
        title={`${program.title} | باشگاه بدنسازی دات`}
        description={program.shortDescription}
        ogImage={image(program.imageKey)}
      />
      <ScrollProgressRail />
      <DotHeader
        onOpenMemberPortal={() => setMemberPortalOpen(true)}
        onOpenBooking={() =>
          setBookingContext({
            eyebrow: "رزرو برنامه",
            heading: `رزرو ${program.title}`,
            requestType: "class_booking",
            programTitle: program.title,
          })
        }
      />

      <main className="flex-1">
        {/* Program Hero */}
        <section className="border-b border-dark-outline-variant bg-dark-surface">
          <div className="max-w-[1216px] mx-auto px-4 md:px-10 py-10 md:py-16">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-dark-accent-text hover:text-dark-orange-text transition-colors duration-150 mb-8"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>بازگشت به همه برنامه‌ها</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <HairlineDraw className="w-6 h-0.5 dg-neon-line" duration={0.48} />
                  <Motion.span
                    dir="ltr"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.42, ease: DG_EASE_SNAP }}
                    className="font-latin text-[12px] font-bold tracking-[0.14em] text-dark-accent-text"
                  >
                    {program.englishLabel}
                  </Motion.span>
                </div>

                <Motion.h1
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.52, delay: 0.06, ease: DG_EASE_SNAP }}
                  className="font-display text-[34px] md:text-[48px] font-bold leading-[1.2] text-dark-on-surface"
                >
                  {program.title}
                </Motion.h1>

                <Motion.p
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.14, ease: DG_EASE_OUT }}
                  className="font-body text-[16px] leading-[1.8] text-dark-on-surface-variant max-w-[60ch]"
                >
                  {program.fullDescription}
                </Motion.p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {[
                    { icon: Clock, text: program.duration, color: "text-dark-accent-text" },
                    { icon: Flame, text: `شدت: ${program.intensity}`, color: "text-dark-orange-text" },
                    { icon: MapPin, text: program.hall, color: "text-dark-accent-text" },
                  ].map((chip, idx) => {
                    const ChipIcon = chip.icon;
                    return (
                      <Motion.span
                        key={chip.text}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.34,
                          delay: reduce ? 0 : 0.2 + idx * 0.055,
                          ease: DG_EASE_SNAP,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-dark-on-surface"
                      >
                        <ChipIcon className={`h-4 w-4 ${chip.color}`} aria-hidden="true" />
                        {chip.text}
                      </Motion.span>
                    );
                  })}
                </div>

                <Motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.44, delay: 0.28, ease: DG_EASE_SNAP }}
                  className="flex flex-wrap items-center gap-3 pt-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setBookingContext({
                        eyebrow: "رزرو جلسه آزمایشی",
                        heading: `رزرو ${program.title}`,
                        requestType: "class_booking",
                        programTitle: `${program.title} — مربی ${program.coachName}`,
                      })
                    }
                    className="dg-sheen-btn inline-flex items-center justify-center gap-2 min-h-[52px] px-7 bg-primary text-on-primary rounded-md font-label text-[15px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.97] transition-[opacity,transform] duration-150 cursor-pointer"
                  >
                    <span>رزرو این برنامه</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <Link
                    to="/membership"
                    className="inline-flex items-center justify-center min-h-[52px] px-6 bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-md font-label text-[14px] font-semibold hover:border-neon-amber transition-colors duration-150"
                  >
                    مشاهده تعرفه عضویت
                  </Link>
                </Motion.div>
              </div>

              <ParallaxDrift offset={20} className="lg:col-span-5">
                <CurtainReveal scrub={false} direction="diagonal" duration={0.96} scaleFrom={1.08}>
                  <div className="overflow-hidden border-2 border-neon-amber/60 dg-neon-arch aspect-[4/5] bg-dark-surface-container-low">
                    <img
                      src={image(program.imageKey)}
                      alt={program.imageAlt}
                      className="h-full w-full object-cover dg-photo-warm"
                    />
                  </div>
                </CurtainReveal>
              </ParallaxDrift>
            </div>
          </div>
        </section>

        {/* Benefits & Equipment */}
        <section className="py-12 md:py-18 bg-dark-surface-container-low border-b border-dark-outline-variant">
          <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-dark-surface border border-dark-outline-variant rounded-lg p-6 md:p-8">
              <h2 className="font-headline text-[21px] font-bold text-dark-on-surface mb-5">
                دستاوردهای این برنامه
              </h2>
              <ul className="grid grid-cols-1 gap-3.5">
                {program.benefits.map((benefit, idx) => (
                  <Motion.li
                    key={benefit}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: 28 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.2 : 0.68,
                      delay: reduce ? 0 : asymmetricDelay(idx, 0.13),
                      ease: DG_EASE_SNAP,
                    }}
                    className="flex items-start gap-3"
                  >
                    <Motion.span
                      initial={reduce ? { scale: 1 } : { scale: 0.65 }}
                      whileInView={{ scale: 1 }}
                      viewport={DG_VIEWPORT}
                      transition={{ ...DG_SPRING_SNAPPY, delay: reduce ? 0 : 0.12 + idx * 0.11 }}
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neon-yellow/15 text-dark-accent-text border border-neon-amber/40"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </Motion.span>
                    <span className="font-body text-[15px] leading-[1.7] text-dark-on-surface-variant">
                      {benefit}
                    </span>
                  </Motion.li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-dark-surface border border-dark-outline-variant rounded-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Dumbbell className="h-5 w-5 text-dark-accent-text" aria-hidden="true" />
                  <h2 className="font-headline text-[19px] font-bold text-dark-on-surface">
                    تجهیزات مورد استفاده
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {program.equipment.map((eq, idx) => (
                    <Motion.span
                      key={eq}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: 10 }}
                      whileInView={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                      viewport={DG_VIEWPORT}
                      transition={{
                        duration: 0.48,
                        delay: reduce ? 0 : idx * 0.09,
                        ease: DG_EASE_OUT,
                      }}
                      className="dg-pill-tilt px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant hover:border-neon-amber/60 hover:text-dark-on-surface font-label text-[13px] font-semibold text-dark-on-surface-variant cursor-default"
                    >
                      {eq}
                    </Motion.span>
                  ))}
                </div>
              </div>

              {coach ? (
                <div className="bg-dark-surface border border-dark-outline-variant rounded-lg p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-md bg-dark-surface-container-high border border-neon-amber/40 font-headline text-[18px] font-bold ${
                        coach.tone === "yellow"
                          ? "text-dark-accent-text"
                          : "text-dark-orange-text"
                      }`}
                    >
                      {coach.initials}
                    </span>
                    <div>
                      <div className="font-label text-[12px] font-semibold text-dark-accent-text">
                        مربی مسئول
                      </div>
                      <div className="font-headline text-[18px] font-bold text-dark-on-surface">
                        {coach.name}
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-[14px] leading-[1.7] text-dark-on-surface-variant">
                    {coach.bio}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Session Flow, Audience & Checklist */}
        {extras ? (
          <section className="py-12 md:py-16 bg-dark-surface border-b border-dark-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 flex flex-col gap-10">
              <div>
                <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                  ساختار هر جلسه
                </span>
                <h2 className="mt-2 font-headline text-[24px] font-bold text-dark-on-surface mb-6">
                  چهار مرحله در کلاس <span className="text-dark-accent-text">{program.title}</span>
                </h2>
                <div className="relative">
                  <div className="hidden lg:block absolute top-0 right-0 left-0 h-[2px] bg-dark-outline-variant/60" aria-hidden="true">
                    <HairlineDraw className="h-full w-full dg-neon-line" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:pt-6">
                    {extras.sessionFlow.map((step, idx) => (
                      <Motion.div
                        key={step.phase}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 + (idx % 2) * 18 }}
                        whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                        viewport={DG_VIEWPORT}
                        transition={{
                          duration: reduce ? 0.22 : 0.74,
                          delay: reduce ? 0 : asymmetricDelay(idx, 0.14),
                          ease: DG_EASE_SNAP,
                        }}
                        className="dg-lift-card rounded-lg border border-dark-outline-variant hover:border-neon-amber/55 bg-dark-surface-container-low p-5 flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            dir="ltr"
                            className="font-stat text-[12px] font-bold text-dark-orange-text tabular-nums"
                          >
                            0{idx + 1}
                          </span>
                          <span className="font-label text-[12px] font-semibold text-dark-accent-text tabular-nums">
                            {step.duration}
                          </span>
                        </div>
                        <h3 className="font-headline text-[16px] font-bold text-dark-on-surface">
                          {step.phase}
                        </h3>
                        <p className="font-body text-[13px] leading-[1.75] text-dark-on-surface-variant">
                          {step.detail}
                        </p>
                      </Motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-6">
                  <h3 className="font-headline text-[18px] font-bold text-dark-on-surface mb-4">
                    مناسب برای چه کسانی؟
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {extras.bestFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-neon-yellow shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-body text-[14px] leading-[1.75] text-dark-on-surface-variant">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-6 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-headline text-[18px] font-bold text-dark-on-surface mb-4">
                      وسایل پیشنهادی برای جلسه
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {extras.bringItems.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-full bg-dark-surface border border-dark-outline-variant font-label text-[12px] font-semibold text-dark-on-surface-variant"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="pt-4 border-t border-dark-outline-variant font-body text-[13px] leading-[1.75] text-dark-accent-text">
                    نکته مربی: «{extras.coachNote}»
                  </p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {/* Weekly Sessions for this program */}
        <section className="py-12 md:py-18 bg-dark-surface border-b border-dark-outline-variant">
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <h2 className="font-headline text-[24px] font-bold text-dark-on-surface mb-6">
              سانس‌های فعال{" "}
              <span className="text-dark-accent-text">{program.title}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {program.scheduleSummary.map((slot, idx) => {
                const slotCapacity = 8;
                const slotEnrolled = Math.max(1, slotCapacity - slot.spotsLeft);
                const statusTone = slot.spotsLeft <= 2 ? "amber" : "lime";
                const barStyle = slot.spotsLeft <= 2 ? "primary" : "lime";
                return (
                  <Motion.div
                    key={`${slot.day}-${slot.time}`}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.22 : 0.72,
                      delay: reduce ? 0 : asymmetricDelay(idx, 0.14),
                      ease: DG_EASE_SNAP,
                    }}
                    className="dg-meter-row dg-lift-card rounded-lg border border-dark-outline-variant hover:border-neon-amber/55 bg-dark-surface-container-low p-5 flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-dark-accent-text">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          {slot.day}
                        </span>
                        <span className="font-body text-[12px] text-dark-on-surface-variant">
                          {program.hall}
                        </span>
                      </div>
                      <div
                        dir="ltr"
                        className="font-headline text-[20px] font-bold text-dark-on-surface tabular-nums text-right"
                      >
                        {slot.time}
                      </div>
                      <div className="font-body text-[13px] text-dark-on-surface-variant">
                        مربی {slot.coach}
                      </div>
                      <LiveCapacityMeter
                        enrolled={slotEnrolled}
                        capacity={slotCapacity}
                        statusLabel={`${toPersianDigits(slot.spotsLeft)} ظرفیت خالی`}
                        statusTone={statusTone}
                        barStyle={barStyle}
                        compact
                        delay={0.12 + idx * 0.09}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setBookingContext({
                          eyebrow: "رزرو سانس",
                          heading: program.title,
                          requestType: "class_booking",
                          programTitle: `${program.title} — مربی ${slot.coach}`,
                          dayName: slot.day,
                          timeSlot: slot.time,
                        })
                      }
                      className="dg-row-cta dg-sheen-btn w-full min-h-[44px] rounded-md border border-dark-outline-variant bg-dark-surface-container font-label text-[13px] font-semibold text-dark-on-surface hover:border-neon-amber active:scale-[0.97] transition-[border-color,transform] duration-150 cursor-pointer"
                    >
                      رزرو این سانس
                    </button>
                  </Motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Other Programs */}
        <section className="py-12 md:py-16 bg-dark-surface-container-low">
          <div className="max-w-[1216px] mx-auto px-4 md:px-10">
            <h2 className="font-headline text-[22px] font-bold text-dark-on-surface mb-6">
              سایر برنامه‌های باشگاه دات
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherPrograms.map((other, idx) => (
                <Motion.div
                  key={other.slug}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, x: 28 }}
                  whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                  viewport={DG_VIEWPORT}
                  transition={{
                    duration: 0.62,
                    delay: reduce ? 0 : idx * 0.12,
                    ease: DG_EASE_SNAP,
                  }}
                >
                  <Link
                    to={`/program/${other.slug}`}
                    className="dg-lift-card group flex items-center gap-4 rounded-lg border border-dark-outline-variant bg-dark-surface p-3.5 hover:border-neon-amber transition-colors duration-150"
                  >
                    <div className="h-16 w-16 rounded-md overflow-hidden shrink-0">
                      <img
                        src={image(other.imageKey)}
                        alt={other.imageAlt}
                        className="h-full w-full object-cover dg-photo-warm transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0">
                      <div
                        dir="ltr"
                        className={`font-latin text-[11px] font-bold tracking-[0.14em] text-right ${
                          other.labelTone === "orange"
                            ? "text-dark-orange-text"
                            : "text-dark-accent-text"
                        }`}
                      >
                        {other.englishLabel}
                      </div>
                      <div className="font-headline text-[16px] font-bold text-dark-on-surface truncate group-hover:text-dark-accent-text transition-colors duration-150">
                        {other.title}
                      </div>
                    </div>
                  </Link>
                </Motion.div>
              ))}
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
        onGoToMembership={() => navigate("/membership")}
      />
    </div>
  );
}
