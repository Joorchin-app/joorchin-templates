import { useEffect } from "react";
import { Phone, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { DOT_BRAND } from "@/data/dotGym";
import DotLogo from "./DotLogo";

export function MemberPortalDialog({ open, onClose, onGoToMembership }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-portal-title"
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-outline-variant bg-surface-container-low p-6 md:p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <DotLogo showPersianDivider={false} size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface hover:border-champagne transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-champagne" aria-hidden="true" />
              <span className="font-label text-[12px] font-bold text-champagne">پنل اعضا</span>
            </div>

            <h2
              id="member-portal-title"
              className="font-headline text-[20px] font-bold text-on-surface mb-2"
            >
              ورود اعضای باشگاه دات
            </h2>
            <p className="font-body text-[14px] text-on-surface-variant leading-relaxed mb-6">
              ورود آنلاین با شماره موبایل پس از فعال‌سازی افزونه احراز هویت در دسترس قرار می‌گیرد. تا آن زمان می‌توانید اشتراک خود را ثبت کنید یا برای پیگیری عضویت با پذیرش باشگاه تماس بگیرید.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToMembership?.();
                }}
                className="flex-1 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-primary px-4 font-label text-[14px] font-semibold text-on-primary hover:opacity-90 cursor-pointer"
              >
                مشاهده پلن‌ها
              </button>
              <a
                href={DOT_BRAND.phoneHref}
                className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container px-4 font-label text-[14px] font-semibold text-on-surface hover:border-champagne transition-colors"
              >
                <Phone className="h-4 w-4 text-champagne" aria-hidden="true" />
                <span dir="ltr" className="tabular-nums">{DOT_BRAND.phoneDisplay}</span>
              </a>
            </div>
          </Motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export default MemberPortalDialog;
