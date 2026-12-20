import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion as Motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { toPersianDigits } from "@/data/dotGym";
import { DG_EASE_SNAP, DG_SCROLL_SPRING, DG_VIEWPORT } from "./motionTokens";

/**
 * Subtle 2px top-edge neon progress rail tied 1:1 to vertical scroll.
 */
export function ScrollProgressRail() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <Motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "right center" }}
      className="fixed top-0 inset-x-0 h-[2px] z-50 pointer-events-none dg-neon-line opacity-90"
    />
  );
}

/**
 * Direct-DOM pointer-tracking spotlight card (zero React re-renders per frame).
 */
export function SpotlightCard({
  as = "div",
  className = "",
  children,
  onMouseMove,
  ...rest
}) {
  const ref = useRef(null);
  const Component = as;

  function handleMove(event) {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--dg-px", `${event.clientX - rect.left}px`);
      el.style.setProperty("--dg-py", `${event.clientY - rect.top}px`);
    }
    if (onMouseMove) onMouseMove(event);
  }

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      className={`dg-spotlight-card ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * Scroll-scrubbed asymmetric clip-path shutter/curtain reveal.
 * Unfolds smoothly in sync with the user's scroll progress!
 * Directions: "right" | "left" | "bottom" | "top" | "center" | "diagonal"
 */
export function CurtainReveal({
  direction = "bottom",
  delay = 0,
  duration = 0.85,
  scaleFrom = 1.09,
  scrub = true,
  className = "",
  children,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const clipMap = {
    right: "inset(0% 0% 0% 100%)",
    left: "inset(0% 100% 0% 0%)",
    bottom: "inset(100% 0% 0% 0%)",
    top: "inset(0% 0% 100% 0%)",
    center: "inset(14% 24% 14% 24%)",
    diagonal: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
  };

  const endClip =
    direction === "diagonal"
      ? "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)"
      : "inset(0% 0% 0% 0%)";

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 38%"],
  });
  const smoothProgress = useSpring(scrollYProgress, DG_SCROLL_SPRING);

  const clipPath = useTransform(
    smoothProgress,
    [0, 1],
    [clipMap[direction] || clipMap.bottom, endClip],
  );
  const scale = useTransform(smoothProgress, [0, 1], [scaleFrom, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.22, 0.85, 1]);

  if (reduce) {
    return (
      <Motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={DG_VIEWPORT}
        transition={{ duration: 0.3 }}
      >
        {children}
      </Motion.div>
    );
  }

  if (scrub) {
    return (
      <div ref={ref} className={className}>
        <Motion.div style={{ clipPath, scale, opacity }} className="h-full w-full">
          {children}
        </Motion.div>
      </div>
    );
  }

  return (
    <Motion.div
      className={className}
      initial={{
        clipPath: clipMap[direction] || clipMap.bottom,
        opacity: 0.25,
        scale: scaleFrom,
      }}
      whileInView={{
        clipPath: endClip,
        opacity: 1,
        scale: 1,
      }}
      viewport={DG_VIEWPORT}
      transition={{
        duration,
        delay,
        ease: DG_EASE_SNAP,
      }}
    >
      {children}
    </Motion.div>
  );
}

/**
 * Scroll-synced horizontal slide/rise glide for asymmetric blocks and headers.
 */
export function ScrollGlide({
  fromX = 0,
  fromY = 44,
  className = "",
  children,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 46%"],
  });
  const smooth = useSpring(scrollYProgress, DG_SCROLL_SPRING);
  const x = useTransform(smooth, [0, 1], reduce ? [0, 0] : [fromX, 0]);
  const y = useTransform(smooth, [0, 1], reduce ? [0, 0] : [fromY, 0]);
  const opacity = useTransform(smooth, [0, 0.32, 1], reduce ? [1, 1, 1] : [0.05, 0.72, 1]);

  return (
    <div ref={ref} className={className}>
      <Motion.div style={{ x, y, opacity }}>{children}</Motion.div>
    </div>
  );
}

/**
 * Self-drawing horizontal neon rule synced to scroll progress (or delayed reveal).
 */
export function HairlineDraw({
  className = "h-0.5 dg-neon-line",
  origin = "right",
  delay = 0,
  duration = 0.9,
  scrub = true,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 48%"],
  });
  const smoothScale = useSpring(scrollYProgress, DG_SCROLL_SPRING);
  const opacity = useTransform(smoothScale, [0, 0.25, 1], [0.35, 0.85, 1]);

  if (reduce) {
    return (
      <Motion.span
        aria-hidden="true"
        className={`block ${className}`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={DG_VIEWPORT}
        transition={{ duration: 0.25 }}
      />
    );
  }

  if (scrub) {
    return (
      <Motion.span
        ref={ref}
        aria-hidden="true"
        className={`block ${className}`}
        style={{
          transformOrigin: `${origin} center`,
          scaleX: smoothScale,
          opacity,
        }}
      />
    );
  }

  return (
    <Motion.span
      aria-hidden="true"
      className={`block ${className}`}
      style={{ transformOrigin: `${origin} center` }}
      initial={{ scaleX: 0, opacity: 0.5 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={DG_VIEWPORT}
      transition={{ duration, delay, ease: DG_EASE_SNAP }}
    />
  );
}

/**
 * Scroll-linked vertical parallax drift container for asymmetric section depth.
 */
export function ParallaxDrift({ offset = 34, className = "", children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 22, restDelta: 0.001 });
  const y = useTransform(smooth, [0, 1], reduce ? [0, 0] : [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <Motion.div style={{ y }}>{children}</Motion.div>
    </div>
  );
}

/**
 * Scroll-scrubbed SVG radial progress ring (draws smoothly around as user scrolls).
 */
export function ScrollProgressRing({
  size = 72,
  radius = 30,
  trackColor = "#E8D4B0",
  strokeColor = "#FF8A00",
  targetRatio = 8 / 12,
  strokeWidth = 6,
  label = "",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - targetRatio);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "center 56%"],
  });
  const smooth = useSpring(scrollYProgress, DG_SCROLL_SPRING);
  const strokeDashoffset = useTransform(
    smooth,
    [0, 1],
    reduce ? [targetOffset, targetOffset] : [circumference, targetOffset],
  );

  const half = size / 2;

  return (
    <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={label}>
      <circle
        cx={half}
        cy={half}
        r={radius}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <Motion.circle
        cx={half}
        cy={half}
        r={radius}
        fill="none"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        style={{ strokeDashoffset }}
        strokeLinecap="round"
        transform={`rotate(-90 ${half} ${half})`}
      />
    </svg>
  );
}

/**
 * Rolling numeric counter that animates once clearly in view (relaxed readable pace).
 */
export function CountUpText({
  value,
  persian = true,
  duration = 1150,
  className = "",
  prefix = "",
  suffix = "",
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.35,
    margin: "0px 0px -60px 0px",
  });
  const reduce = useReducedMotion();
  const prevValueRef = useRef(value);
  const [fallbackText] = useState(() =>
    persian ? toPersianDigits(value) : String(value),
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || !isInView) return;

    const target = Number(value);
    const startVal = Number(prevValueRef.current);
    prevValueRef.current = value;

    const format = (n) => (persian ? toPersianDigits(n) : String(n));

    if (!Number.isFinite(target) || reduce) {
      node.textContent = `${prefix}${format(value)}${suffix}`;
      return;
    }

    const from = Number.isFinite(startVal) && startVal !== target ? startVal : 0;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(from + (target - from) * eased);
      node.textContent = `${prefix}${format(current)}${suffix}`;
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, isInView, reduce, duration, persian, prefix, suffix]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {fallbackText}
      {suffix}
    </span>
  );
}

/**
 * Vertical slot-roll text swap for dynamic prices, counts, and labels.
 */
export function SlotRollValue({ value, className = "", direction = 1 }) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-grid overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <Motion.span
          key={String(value)}
          className="col-start-1 row-start-1 inline-block"
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, y: direction > 0 ? "58%" : "-58%" }
          }
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: "0%" }}
          exit={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, y: direction > 0 ? "-58%" : "58%" }
          }
          transition={{ duration: reduce ? 0.14 : 0.36, ease: DG_EASE_SNAP }}
        >
          {value}
        </Motion.span>
      </AnimatePresence>
    </span>
  );
}
