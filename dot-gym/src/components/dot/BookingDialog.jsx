import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, CheckCircle2, Clock, X } from "lucide-react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { createEntity } from "@/api/joorchin";
import { isValidIranPhone, normalizeDigits } from "@/data/dotGym";

export function BookingDialog({ open, onClose, context }) {
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleClose() {
    setError("");
    setSubmitted(false);
    onClose();
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setError("");
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError("لطفاً نام و نام خانوادگی خود را کامل وارد کنید.");
      return;
    }
    if (!isValidIranPhone(phone)) {
      setError("لطفاً یک شماره موبایل معتبر وارد کنید (مثلاً 09333305509).");
      return;
    }
    if (!configured) {
      setError("برای ثبت واقعی رزرو، سایت باید در جورچین بارگذاری شده باشد.");
      return;
    }

    setPending(true);
    try {
      await createEntity("trial_booking", {
        fullName: trimmedName,
        phone: normalizeDigits(phone).replace(/[\s\-()]/g, ""),
        requestType: context?.requestType || "trial_session",
        ...(context?.programTitle ? { programTitle: context.programTitle } : {}),
        ...(context?.dayName ? { dayName: context.dayName } : {}),
        ...(context?.timeSlot ? { timeSlot: context.timeSlot } : {}),
        ...(notes.trim() ? { notes: notes.trim() } : {}),
      });
      setSubmitted(true);
      setFullName("");
      setPhone("");
      setNotes("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-dialog-title"
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#0F0E0D]/85"
          />

          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md rounded-lg border border-neon-amber/50 bg-dark-surface-container-low p-6 md:p-7"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-block h-0.5 w-5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    {context?.eyebrow || "رزرو آنلاین"}
                  </span>
                </div>
                <h2
                  id="booking-dialog-title"
                  className="font-headline text-[20px] font-bold text-dark-on-surface"
                >
                  {context?.heading || "رزرو جلسه اول"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="بستن پنجره رزرو"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface hover:border-neon-amber transition-colors duration-150 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {context?.programTitle || context?.dayName || context?.timeSlot ? (
              <div className="mb-5 rounded-md border border-dark-outline-variant bg-dark-surface p-3.5 flex flex-col gap-1.5 text-[13px]">
                {context.programTitle ? (
                  <div className="font-headline font-bold text-dark-on-surface">
                    {context.programTitle}
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-4 text-dark-on-surface-variant">
                  {context.dayName ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-dark-accent-text" aria-hidden="true" />
                      <span>{context.dayName}</span>
                    </span>
                  ) : null}
                  {context.timeSlot ? (
                    <span className="inline-flex items-center gap-1.5" dir="ltr">
                      <Clock className="h-3.5 w-3.5 text-dark-orange-text" aria-hidden="true" />
                      <span className="tabular-nums">{context.timeSlot}</span>
                    </span>
                  ) : null}
                </div>
              </div>
            ) : null}

            {submitted ? (
              <div className="py-6 flex flex-col items-center text-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-neon-lime/15 text-neon-lime border border-neon-lime/40">
                  <CheckCircle2 className="h-6 w-6" />
                </span>
                <h3 className="font-headline text-[18px] font-bold text-dark-on-surface">
                  درخواست رزرو شما ثبت شد
                </h3>
                <p className="font-body text-[14px] text-dark-on-surface-variant leading-relaxed">
                  همکاران باشگاه دات برای تأیید نهایی ساعت حضور در ساعات کاری با شما تماس می‌گیرند.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-primary px-6 font-label text-[14px] font-semibold text-on-primary dg-neon-glow-btn hover:opacity-90 cursor-pointer"
                >
                  متوجه شدم
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                <div>
                  <label
                    htmlFor="booking-full-name"
                    className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                  >
                    نام و نام خانوادگی
                  </label>
                  <input
                    id="booking-full-name"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثلاً سارا احمدی"
                    className="dg-dark-input w-full min-h-[46px] px-3.5 rounded-md text-[14px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                  >
                    شماره موبایل
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09333305509"
                    className="dg-dark-input w-full min-h-[46px] px-3.5 rounded-md text-[14px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                  >
                    هدف تمرینی یا یادداشت (اختیاری)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    maxLength={1000}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثلاً مبتدی هستم و تمایل به مشاوره برنامه قدرتی دارم"
                    className="dg-dark-input w-full px-3.5 py-2.5 rounded-md text-[14px] resize-none"
                  />
                </div>

                {error ? (
                  <p className="font-body text-[13px] text-error" role="alert">
                    {error}
                  </p>
                ) : !configured ? (
                  <p
                    className="font-body text-[12px] text-dark-accent-text rounded-md border border-dark-outline-variant bg-dark-surface px-3 py-2"
                    role="status"
                  >
                    در پیش‌نمایش محلی، اتصال پایگاه داده غیرفعال است؛ پس از بارگذاری در جورچین، ثبت رزرو فعال می‌شود.
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={!configured || pending}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 bg-primary text-on-primary rounded-md font-label text-[15px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow cursor-pointer"
                >
                  <span>{pending ? "در حال ثبت..." : "ثبت درخواست رزرو"}</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </Motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export default BookingDialog;
