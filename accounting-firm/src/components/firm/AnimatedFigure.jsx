import { useEffect, useRef } from "react";

/**
 * Subtle once-only numeric count-up for practice statistics.
 * Updates DOM text directly via ref (no React re-render storm); degrades
 * immediately to the exact string on SSR or prefers-reduced-motion.
 */
export function AnimatedFigure({ value, lang = "en", className }) {
  const ref = useRef(null);
  const raw = String(value ?? "");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = raw;
      return;
    }

    // Only animate clean ASCII numbers like "14+", "98.4%", "420+" in English.
    // Persian strings or non-numeric credentials render crisp immediately.
    const match = lang === "en" ? /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/.exec(raw) : null;
    if (!match || !("IntersectionObserver" in window)) {
      el.textContent = raw;
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const decimals = (numStr.split(".")[1] || "").length;
    if (!Number.isFinite(target) || target === 0) {
      el.textContent = raw;
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const duration = 700;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          el.textContent = `${prefix}${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`;
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            el.textContent = raw;
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [raw, lang]);

  return (
    <span ref={ref} className={className}>
      {raw}
    </span>
  );
}

export default AnimatedFigure;
