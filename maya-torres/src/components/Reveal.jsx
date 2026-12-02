import { useEffect, useRef } from "react";

/**
 * Fade/rise-in on scroll. Pre-hide state lives behind `html.js` (added in
 * Layout before paint) so no-JS users always see content.
 */
export default function Reveal({ as, delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as || "div";
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? { "--d": `${delay}s` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
