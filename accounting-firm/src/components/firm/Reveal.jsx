import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function startsVisible() {
  if (typeof window === "undefined") return true;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
  if (!("IntersectionObserver" in window)) return true;
  return false;
}

/**
 * Once-only scroll reveal powered by IntersectionObserver.
 * Never attaches window scroll listeners; respects prefers-reduced-motion.
 */
export function Reveal({ children, className, delayMs = 0, as = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(startsVisible);

  useEffect(() => {
    if (visible) return undefined;
    const el = ref.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const shared = {
    "data-visible": visible ? "true" : "false",
    style: delayMs ? { transitionDelay: `${delayMs}ms` } : undefined,
    className: cn("reveal-block", className),
  };

  if (as === "li") {
    return (
      <li ref={ref} {...shared}>
        {children}
      </li>
    );
  }
  return (
    <div ref={ref} {...shared}>
      {children}
    </div>
  );
}

export default Reveal;
