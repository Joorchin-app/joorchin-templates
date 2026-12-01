/**
 * عدد شمارنده — از مقدار قبلی به مقدار جدید با فنر نرم می‌رسد.
 * `format` خروجی هر فریم را می‌سازد (مثلاً formatCompact).
 */

import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * @param {{value: number, format?: (n: number) => string, duration?: number, className?: string}} props
 */
export function AnimatedNumber({ value, format = (n) => String(Math.round(n)), duration = 1.1, className }) {
  const ref = useRef(null);
  const fromRef = useRef(0);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const formatRef = useRef(format);
  useLayoutEffect(() => {
    formatRef.current = format;
  });

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const target = Number(value) || 0;
    const fmt = (n) => formatRef.current(n);
    if (reduce || !inView) {
      node.textContent = fmt(reduce ? target : fromRef.current);
      if (reduce) fromRef.current = target;
      return undefined;
    }
    const controls = animate(fromRef.current, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        node.textContent = fmt(latest);
      },
    });
    fromRef.current = target;
    return () => controls.stop();
  }, [value, inView, reduce, duration]);

  return (
    <span ref={ref} className={className}>
      {format(reduce ? Number(value) || 0 : 0)}
    </span>
  );
}

export default AnimatedNumber;
