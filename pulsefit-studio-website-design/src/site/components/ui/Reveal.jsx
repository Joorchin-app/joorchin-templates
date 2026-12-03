import { useEffect, useRef, useState } from "react";
import { cn } from "@/site/utils/cn";
function Reveal({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return;
    const approach = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          approach.disconnect();
          setArmed(true);
        }
      },
      { rootMargin: "0px 0px 160px 0px", threshold: 0 }
    );
    const zone = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          zone.disconnect();
          approach.disconnect();
          setArmed(false);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    approach.observe(el);
    zone.observe(el);
    return () => {
      approach.disconnect();
      zone.disconnect();
    };
  }, []);
  return <div
    ref={ref}
    className={cn("reveal", armed && "is-armed", className)}
    style={delay ? { transitionDelay: `${delay}ms` } : void 0}
  >
      {children}
    </div>;
}
export {
  Reveal
};
