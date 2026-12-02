import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { useSite } from "@/lib/pulsefit/data.js";
import { cn } from "@/lib/pulsefit/cn.js";

/** Sticky "Book Now" bar on small screens; hides while the booking form itself is on screen. */
export function MobileBookBar({ hidden }) {
  const { t } = useSite();
  const { requestBooking } = useBooking();
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById("book");
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const show = !hidden && !formVisible;
  return (
    <div className={cn("fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-6 transition-all duration-500 md:hidden", show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0")}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
      <button
        type="button"
        onClick={() => requestBooking()}
        aria-label={t.mobileBar.aria}
        className="relative flex h-14 w-full -skew-x-6 items-center justify-between overflow-hidden bg-blaze ps-5 pe-1.5 text-black shadow-[0_12px_40px_-6px_rgba(255,95,31,0.75)] active:scale-[0.98]"
      >
        <span className="flex skew-x-6 items-center gap-3">
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-black/60" />
            <span className="relative size-2.5 rounded-full bg-black" />
          </span>
          <span className="text-start leading-none">
            <span className="block font-display text-[22px] tracking-wide">{t.mobileBar.title}</span>
            <span className="mt-0.5 block font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-black/70">{t.mobileBar.sub}</span>
          </span>
        </span>
        <span className="grid h-11 w-12 skew-x-6 place-items-center bg-black text-blaze">
          <ArrowRight className="size-5 rtl:-scale-x-100" strokeWidth={2.75} />
        </span>
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-shine bg-gradient-to-r from-transparent via-white/45 to-transparent" />
      </button>
    </div>
  );
}
