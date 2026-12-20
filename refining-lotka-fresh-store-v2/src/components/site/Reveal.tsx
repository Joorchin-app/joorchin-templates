import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  /** Kept for API compatibility; the travel distance is fixed by the CSS classes below. */
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Sections settle into place like produce set down on a counter.
 * Implemented with IntersectionObserver + CSS transitions (no animation
 * library): content is visible immediately when IO is unavailable or the
 * user prefers reduced motion, so it can never stay invisible.
 */
export default function Reveal({ children, delay = 0, className, as = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `${className ?? ""} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? "translate-y-0 opacity-100" : "translate-y-[22px] opacity-0"
      }`,
      style: { transitionDelay: `${delay * 1000}ms` },
    },
    children,
  );
}
