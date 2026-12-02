import { useEffect, useState } from "react";
import { Check, ShieldCheck, X } from "lucide-react";
import { navigate } from "@/lib/router";
import { useStore } from "@/lib/store";
import { fmt, useT } from "@/lib/i18n";
import { image } from "@/lib/images";
import { discountPct, type Course } from "@/data/courses";
import { Button, Chip, GuaranteeBadge, PriceTag } from "@/components/ui";

export function EnrollModal({ course, onClose }: { course: Course | null; onClose: () => void }) {
  const { t, l, n, money } = useT();
  const { enroll, notify } = useStore();
  const [step, setStep] = useState<"summary" | "success">("summary");

  useEffect(() => {
    if (course) setStep("summary");
  }, [course]);

  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [course, onClose]);

  if (!course) return null;

  const title = l(course.title);
  const pct = n(discountPct(course));

  const confirm = () => {
    enroll(course.slug);
    setStep("success");
    notify(fmt(t("course.toastEnrolled"), { title }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="enroll-title">
      <div className="anim-fade-in absolute inset-0 bg-ink-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="anim-modal relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[2rem] border-2 border-ink-100 bg-white shadow-lift">
        <button
          type="button"
          onClick={onClose}
          className="absolute end-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-ink-500 shadow-soft transition-colors hover:bg-ink-100 hover:text-ink-900"
          aria-label={t("a11y.close")}
        >
          <X size={18} />
        </button>
        {step === "summary" ? (
          <div>
            <div className="relative aspect-[16/7] bg-brand-50">
              <img src={image(course.thumbnail)} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
            </div>
            <div className="-mt-6 px-6 pb-6">
              <Chip tone="brand">{t("course.summary")}</Chip>
              <h3 id="enroll-title" className="mt-2 text-xl font-extrabold leading-snug text-ink-900">
                {title}
              </h3>
              <div className="mt-4 space-y-2 rounded-2xl bg-ink-50 p-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-ink-500">{t("course.priceRow")}</span>
                  <span className="tabular font-bold text-ink-400 line-through">{money(course.originalPrice)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-ink-500">{fmt(t("course.discountRow"), { pct })}</span>
                  <span className="tabular font-bold text-brand-700">−{money(course.originalPrice - course.price)}</span>
                </div>
                <div className="flex items-center justify-between gap-3 border-t-2 border-dashed border-ink-200 pt-2 text-base">
                  <span className="font-extrabold text-ink-900">{t("course.total")}</span>
                  <PriceTag price={course.price} />
                </div>
              </div>
              <Button size="lg" full className="mt-5" onClick={confirm}>
                {t("course.confirm")}
              </Button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-ink-400">
                <ShieldCheck size={14} /> {t("course.demo")}
              </p>
            </div>
          </div>
        ) : (
          <div className="px-6 pb-8 pt-10 text-center">
            <div className="anim-check mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-500 text-ink-900 shadow-[0_6px_0_0_var(--color-brand-700)]">
              <Check size={40} strokeWidth={3} />
            </div>
            <h3 id="enroll-title" className="mt-6 text-2xl font-extrabold text-ink-900">
              {t("course.successTitle")}
            </h3>
            <p className="mt-2 leading-relaxed text-ink-500">{fmt(t("course.successText"), { title })}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                size="lg"
                full
                onClick={() => {
                  onClose();
                  navigate("/dashboard");
                }}
              >
                {t("course.goDashboard")}
              </Button>
              <Button variant="secondary" full onClick={onClose}>
                {t("course.keep")}
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-sun-50 p-3 text-start text-xs font-semibold leading-relaxed text-ink-700">
              <GuaranteeBadge size={44} />
              <span>{t("course.covered")}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
