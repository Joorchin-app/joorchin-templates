import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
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

export default function ProgramDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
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
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span
                    dir="ltr"
                    className="font-latin text-[12px] font-bold tracking-[0.14em] text-dark-accent-text"
                  >
                    {program.englishLabel}
                  </span>
                </div>

                <h1 className="font-display text-[34px] md:text-[48px] font-bold leading-[1.2] text-dark-on-surface">
                  {program.title}
                </h1>

                <p className="font-body text-[16px] leading-[1.8] text-dark-on-surface-variant max-w-[60ch]">
                  {program.fullDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-dark-on-surface">
                    <Clock className="h-4 w-4 text-dark-accent-text" aria-hidden="true" />
                    {program.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-dark-on-surface">
                    <Flame className="h-4 w-4 text-dark-orange-text" aria-hidden="true" />
                    شدت: {program.intensity}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-dark-on-surface">
                    <MapPin className="h-4 w-4 text-dark-accent-text" aria-hidden="true" />
                    {program.hall}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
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
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 bg-primary text-on-primary rounded-md font-label text-[15px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.985] transition-[opacity,transform] duration-150 cursor-pointer"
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
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden border-2 border-neon-amber/60 dg-neon-arch aspect-[4/5] bg-dark-surface-container-low">
                  <img
                    src={image(program.imageKey)}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover dg-photo-warm"
                  />
                </div>
              </div>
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
                {program.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neon-yellow/15 text-dark-accent-text border border-neon-amber/40">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-body text-[15px] leading-[1.7] text-dark-on-surface-variant">
                      {benefit}
                    </span>
                  </li>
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
                  {program.equipment.map((eq) => (
                    <span
                      key={eq}
                      className="px-3.5 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-[13px] font-semibold text-dark-on-surface-variant"
                    >
                      {eq}
                    </span>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {extras.sessionFlow.map((step, idx) => (
                    <div
                      key={step.phase}
                      className="rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-5 flex flex-col gap-2"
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
                    </div>
                  ))}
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
              {program.scheduleSummary.map((slot) => (
                <div
                  key={`${slot.day}-${slot.time}`}
                  className="rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-5 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-dark-accent-text">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {slot.day}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-label text-[12px] font-semibold text-dark-on-surface tabular-nums">
                        <span className="w-2 h-2 rounded-full bg-neon-lime shrink-0" aria-hidden="true" />
                        {toPersianDigits(slot.spotsLeft)} ظرفیت خالی
                      </span>
                    </div>
                    <div
                      dir="ltr"
                      className="font-headline text-[20px] font-bold text-dark-on-surface tabular-nums text-right"
                    >
                      {slot.time}
                    </div>
                    <div className="font-body text-[13px] text-dark-on-surface-variant">
                      مربی {slot.coach} · {program.hall}
                    </div>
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
                    className="w-full min-h-[44px] rounded-md border border-dark-outline-variant bg-dark-surface-container font-label text-[13px] font-semibold text-dark-on-surface hover:border-neon-amber transition-colors duration-150 cursor-pointer"
                  >
                    رزرو این سانس
                  </button>
                </div>
              ))}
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
              {otherPrograms.map((other) => (
                <Link
                  key={other.slug}
                  to={`/program/${other.slug}`}
                  className="group flex items-center gap-4 rounded-lg border border-dark-outline-variant bg-dark-surface p-3.5 hover:border-neon-amber transition-colors duration-150"
                >
                  <img
                    src={image(other.imageKey)}
                    alt={other.imageAlt}
                    className="h-16 w-16 rounded-md object-cover dg-photo-warm shrink-0"
                  />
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
