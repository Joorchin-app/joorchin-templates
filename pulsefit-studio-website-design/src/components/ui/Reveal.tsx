import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger in ms */
  delay?: number;
}

/**
 * Scroll-in reveal that never leaves content hidden.
 *
 * Elements are visible by default. One observer "arms" an element (hides it) while it is
 * still below the fold and about to be scrolled to; a second "shows" it with a transition
 * once it is actually on screen. Anything already on screen, reached by a sudden jump, or
 * never scrolled to simply stays visible — so there is no flash and no blank sections if
 * the page is captured, printed or read without scrolling.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen at mount: leave it exactly as it is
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

  return (
    <div
      ref={ref}
      className={cn("reveal", armed && "is-armed", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
