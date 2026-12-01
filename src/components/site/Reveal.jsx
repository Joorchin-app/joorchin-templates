import { createElement, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades content up the first time it scrolls into view.
 * Keep transition/transform utilities off the same element — wrap instead.
 */
export function Reveal({ children, className, delay = 0, tag = "div", id, style }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -5% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return createElement(
    tag,
    {
      ref,
      id,
      className: cn("reveal", visible && "is-visible", className),
      style: { "--reveal-delay": `${delay}ms`, ...style },
    },
    children
  );
}
