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
            className="absolute inset-0 bg-[#0F0E0D]/92"
          />

          <Motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-4xl flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className="font-latin text-[13px] font-bold tracking-[0.12em] text-dark-accent-text tabular-nums"
                dir="ltr"
              >
                {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن گالری"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-neon-amber transition-colors duration-150 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-lg border border-neon-amber/50 bg-dark-surface-container-low">
              <img
                src={image(current.imageKey)}
                alt={current.alt}
                className={`max-h-[72vh] w-full object-contain bg-dark-surface ${
                  current.warmFilter ? "dg-photo-warm" : ""
                }`}
              />

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                aria-label="تصویر قبلی"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-neon-amber transition-colors duration-150 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="تصویر بعدی"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-neon-amber transition-colors duration-150 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            <p className="font-body text-[14px] text-dark-on-surface-variant text-center">
              {current.caption}
            </p>
          </Motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export default GalleryLightbox;
