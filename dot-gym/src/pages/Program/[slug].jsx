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
import { COACHES, PROGRAMS, toPersianDigits } from "@/data/dotGym";
import DotHeader from "@/components/dot/DotHeader";
import DotFooter from "@/components/dot/DotFooter";
import BookingDialog from "@/components/dot/BookingDialog";
import MemberPortalDialog from "@/components/dot/MemberPortalDialog";

export default function ProgramDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const program = PROGRAMS.find((item) => item.slug === slug) || null;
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
      <div className="min-h-screen flex flex-col bg-surface text-on-surface" dir="rtl">
        <DotHeader
          onOpenMemberPortal={() => setMemberPortalOpen(true)}
          onOpenBooking={() =>
            setBookingContext({
              eyebrow: "رزرو آنلاین",
              heading: "رزرو جلسه معارفه",
              requestType: "trial_session",
            })
          }
        />
        <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center gap-4">
          <p className="font-headline text-[24px] font-bold">این برنامه پیدا نشد</p>
          <p className="font-body text-[15px] text-on-surface-variant">
            برنامه انتخابی ممکن است جابه‌جا شده باشد.
          </p>
          <Link
            to="/#programs"
            className="mt-2 inline-flex items-center gap-2 min-h-[46px] px-6 rounded-lg bg-primary text-on-primary font-label text-[14px] font-semibold hover:opacity-90"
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
    <div className="min-h-screen flex flex-col bg-surface text-on-surface" dir="rtl">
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
        <section className="border-b border-outline-variant bg-surface">
          <div className="max-w-[1216px] mx-auto px-4 md:px-8 py-10 md:py-16">
            <Link
              to="/#programs"
              className="inline-flex items-center gap-2 font-label text-[13px] font-semibold text-champagne hover:text-on-surface transition-colors mb-8"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>بازگشت به همه برنامه‌ها</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-px bg-champagne" aria-hidden="true" />
                  <span dir="ltr" className="font-editorial italic text-[20px] text-champagne">
                    {program.englishLabel}
                  </span>
                </div>

                <h1 className="font-display text-[32px] md:text-[46px] font-bold leading-[1.2] text-on-surface">
                  {program.title}
                </h1>

                <p className="font-body text-[16px] leading-[1.85] text-on-surface-variant max-w-[60ch]">
                  {program.fullDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-on-surface">
                    <Clock className="h-4 w-4 text-champagne" aria-hidden="true" />
                    {program.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-on-surface">
                    <Flame className="h-4 w-4 text-rose-ink" aria-hidden="true" />
                    شدت: {program.intensity}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3.5 py-1.5 font-label text-[13px] font-semibold text-on-surface">
                    <MapPin className="h-4 w-4 text-champagne" aria-hidden="true" />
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
                    className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 bg-primary text-on-primary rounded-lg font-label text-[15px] font-semibold hover:opacity-90 active:scale-[0.985] transition-[opacity,transform] cursor-pointer"
                  >
                    <span>رزرو این برنامه</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <Link
                    to="/#membership"
                    className="inline-flex items-center justify-center min-h-[50px] px-6 bg-surface-container border border-outline-variant text-on-surface rounded-lg font-label text-[14px] font-semibold hover:border-champagne transition-colors"
                  >
                    مشاهده تعرفه عضویت
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-outline-variant aspect-[4/5]">
                  <img
                    src={image(program.imageKey)}
                    alt={program.imageAlt}
                    className="h-full w-full object-cover dg-photo-editorial"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits & Equipment */}
        <section className="py-12 md:py-18 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-[1216px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-2xl p-6 md:p-8">
              <h2 className="font-headline text-[21px] font-bold text-on-surface mb-5">
                دستاوردهای این برنامه
              </h2>
              <ul className="grid grid-cols-1 gap-3.5">
                {program.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-rose-ink border border-primary/30">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-body text-[15px] leading-[1.7] text-on-surface-variant">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-surface border border-outline-variant rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Dumbbell className="h-5 w-5 text-champagne" aria-hidden="true" />
                  <h2 className="font-headline text-[19px] font-bold text-on-surface">
                    تجهیزات مورد استفاده
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {program.equipment.map((eq) => (
                    <span
                      key={eq}
                      className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline-variant font-label text-[13px] font-semibold text-champagne"
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>

              {coach ? (
                <div className="bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high border border-outline-variant font-headline text-[17px] font-bold text-champagne">
                      {coach.initials}
                    </span>
                    <div>
                      <div className="font-label text-[12px] font-bold text-champagne">
                        مربی مسئول
                      </div>
                      <div className="font-headline text-[18px] font-bold text-on-surface">
                        {coach.name}
                      </div>
                    </div>
                  </div>
                  <p className="font-body text-[14px] leading-[1.7] text-on-surface-variant">
                    {coach.bio}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Weekly Sessions for this program */}
        <section className="py-12 md:py-18 bg-surface border-b border-outline-variant">
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <h2 className="font-headline text-[24px] font-bold text-on-surface mb-6">
              سانس‌های فعال <span className="text-rose-ink">{program.title}</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {program.scheduleSummary.map((slot) => (
                <div
                  key={`${slot.day}-${slot.time}`}
                  className="rounded-2xl border border-outline-variant bg-surface-container-low p-5 flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-label text-[14px] font-bold text-champagne">
                        <Calendar className="h-4 w-4" aria-hidden="true" />
                        {slot.day}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high border border-outline-variant font-label text-[12px] font-bold text-on-surface tabular-nums">
                        {toPersianDigits(slot.spotsLeft)} ظرفیت خالی
                      </span>
                    </div>
                    <div
                      dir="ltr"
                      className="font-headline text-[20px] font-bold text-on-surface tabular-nums text-right"
                    >
                      {slot.time}
                    </div>
                    <div className="font-body text-[13px] text-on-surface-variant">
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
                    className="w-full min-h-[44px] rounded-lg border border-outline-variant bg-surface-container font-label text-[13px] font-semibold text-on-surface hover:border-champagne transition-colors cursor-pointer"
                  >
                    رزرو این سانس
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Programs */}
        <section className="py-12 md:py-16 bg-surface-container-low">
          <div className="max-w-[1216px] mx-auto px-4 md:px-8">
            <h2 className="font-headline text-[22px] font-bold text-on-surface mb-6">
              سایر برنامه‌های باشگاه دات
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {otherPrograms.map((other) => (
                <Link
                  key={other.slug}
                  to={`/program/${other.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-outline-variant bg-surface p-3.5 hover:border-champagne transition-colors"
                >
                  <img
                    src={image(other.imageKey)}
                    alt={other.imageAlt}
                    className="h-16 w-16 rounded-lg object-cover dg-photo-editorial shrink-0"
                  />
                  <div className="min-w-0">
                    <div
                      dir="ltr"
                      className="font-editorial italic text-[14px] text-champagne text-right"
                    >
                      {other.englishLabel}
                    </div>
                    <div className="font-headline text-[16px] font-bold text-on-surface truncate group-hover:text-champagne transition-colors">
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
        onGoToMembership={() => navigate("/#membership")}
      />
    </div>
  );
}
