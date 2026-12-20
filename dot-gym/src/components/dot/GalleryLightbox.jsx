import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { image } from "@/lib/images";

export function GalleryLightbox({ items, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") onChangeIndex((activeIndex + 1) % items.length);
      else if (event.key === "ArrowRight")
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {current ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
        >
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          <Motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-editorial italic text-[15px] text-champagne tabular-nums" dir="ltr">
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن گالری"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-champagne transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-outline-variant bg-surface">
              <img
                src={image(current.imageKey)}
                alt={current.alt}
                className="max-h-[72vh] w-full object-contain bg-[#0b0a0c]"
              />

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="تصویر قبلی"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface/80 text-on-surface hover:border-champagne transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="تصویر بعدی"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface/80 text-on-surface hover:border-champagne transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            <p className="font-body text-[14px] text-on-surface-variant text-center">
              {current.caption}
            </p>
          </Motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export default GalleryLightbox;
