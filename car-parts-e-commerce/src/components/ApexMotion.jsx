import { useEffect, useRef, useState } from 'react';
import { motion as M, useInView, useScroll, useSpring, useTransform } from 'framer-motion';
import { toPersianDigits, APEX_EASE } from '@/data/apexData';

const SCROLL_SPRING = { stiffness: 140, damping: 28, mass: 0.45, restDelta: 0.001 };

/** Hairline electric-orange scroll progress indicator pinned to the header bottom. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <M.div
      aria-hidden="true"
      className="h-[2px] w-full origin-right apex-bar-electric pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/** Compositor-only viewport reveal for section blocks and headings. */
export function Reveal({ children, className = '', delay = 0, y = 22, as = 'div' }) {
  const Component = M[as] || M.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: APEX_EASE }}
    >
      {children}
    </Component>
  );
}

/**
 * Continuous scroll-synced depth panel: smoothly rises, scales from 0.955 -> 1,
 * and fades 0.72 -> 1 directly tied to the user's scroll position.
 */
export function ScrollDepthPanel({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 42%'],
  });
  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smooth, [0, 1], [38, 0]);
  const scale = useTransform(smooth, [0, 1], [0.955, 1]);
  const opacity = useTransform(smooth, [0, 1], [0.72, 1]);

  return (
    <M.div
      ref={ref}
      style={{ y, scale, opacity }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </M.div>
  );
}

/**
 * Continuous scroll-synced parallax image frame: image drifts vertically inside
 * its clipped container with subtle zoom as the user scrolls past.
 */
export function ScrollParallaxImage({ src, alt, className = '', imgClassName = '', shift = 10 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smooth, [0, 1], [`-${shift}%`, `${shift}%`]);
  const scale = useTransform(smooth, [0, 0.5, 1], [1.14, 1.07, 1.12]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <M.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className={`w-full h-full object-cover object-center will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Continuous scroll-synced vertical offset column for staggered multi-card
 * depth (e.g., center featured bundle card glides ahead of side tiers).
 */
export function ScrollParallaxOffset({ children, className = '', from = 26, to = -18 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smooth, [0, 1], [from, to]);

  return (
    <M.div ref={ref} style={{ y }} className={`will-change-transform ${className}`}>
      {children}
    </M.div>
  );
}

/** Clamped pointer-reactive magnetic wrapper for 1-2 focal CTAs per viewport. */
export function MagneticButton({ children, className = '', strength = 0.22 }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(event) {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-5, Math.min(5, dy)),
    });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <M.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 360, damping: 22, mass: 0.6 }}
      className={`inline-flex ${className}`}
    >
      {children}
    </M.div>
  );
}

/** Smooth viewport-triggered count-up rendered in Persian numerals. */
export function CountUpPersian({ target, decimals = 0, prefix = '', suffix = '', durationMs = 950 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let frameId = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - (1 - progress) ** 3;
      const value = target * eased;
      setDisplay(decimals > 0 ? Number(value.toFixed(decimals)) : Math.round(value));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, decimals, durationMs]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : String(display);
  return (
    <span ref={ref}>
      {prefix}
      {toPersianDigits(formatted)}
      {suffix}
    </span>
  );
}
