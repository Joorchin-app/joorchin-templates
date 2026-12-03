import { motion, useReducedMotion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
function Monogram({ className = "h-9 w-9" }) {
  return <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Halftime Strength">
      <rect width="48" height="48" fill="var(--color-ink)" />
      <path d="M4 24h40" stroke="var(--color-flame)" strokeWidth="4" />
      <rect x="6" y="15" width="6" height="18" fill="var(--color-paper)" />
      <rect x="36" y="15" width="6" height="18" fill="var(--color-paper)" />
      <rect x="16" y="19" width="4" height="10" fill="var(--color-paper)" />
      <rect x="28" y="19" width="4" height="10" fill="var(--color-paper)" />
    </svg>;
}
function Reveal({
  children,
  delay = 0,
  y = 18,
  className = ""
}) {
  const reduce = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduce ? false : { opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.42, delay, ease: [0.22, 0.8, 0.28, 1] }}
  >
      {children}
    </motion.div>;
}
function SectionHead({
  n,
  label,
  title,
  intro,
  invert = false
}) {
  return <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <div
    className={`label flex items-center gap-3 ${invert ? "text-flame" : "text-flame"}`}
  >
          <span className="tnum">LANE {n}</span>
          <span className={`h-px w-8 ${invert ? "bg-flame/60" : "bg-rule"}`} />
          <span className={invert ? "text-paper/60" : "text-warm"}>{label}</span>
        </div>
      </div>
      <div className="lg:col-span-8">
        <h2
    className={`display text-[clamp(2.4rem,6vw,4.75rem)] ${invert ? "text-paper" : "text-ink"}`}
  >
          {title}
        </h2>
        {intro ? <p
    className={`mt-5 max-w-[58ch] text-[1.0625rem] leading-relaxed ${invert ? "text-paper/70" : "text-ink/70"}`}
  >
            {intro}
          </p> : null}
      </div>
    </div>;
}
function Counter({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);
  return <span ref={ref} className="tnum">
      {shown}
      {suffix}
    </span>;
}
function Marquee({
  items,
  slow = false,
  inverted = true
}) {
  const row = <div className="flex shrink-0 items-center">
      {items.map((item, i) => <span key={`${item}-${i}`} className="flex items-center">
          <span
    className={`display whitespace-nowrap px-6 text-[clamp(1.35rem,2.6vw,2.1rem)] ${inverted ? "text-paper" : "text-ink"}`}
  >
            {item}
          </span>
          <span className="text-flame" aria-hidden>
            ◆
          </span>
        </span>)}
    </div>;
  return <div
    className={`overflow-hidden border-y ${inverted ? "border-ink bg-ink py-3" : "border-rule bg-paper-2 py-3"}`}
    aria-hidden
  >
      <div className={`marquee-track flex w-max ${slow ? "marquee-slow" : ""}`}>
        {row}
        {row}
      </div>
    </div>;
}
function GuaranteeStamp() {
  return <div className="stamp-in relative grid h-32 w-32 place-items-center rounded-full border-[3px] border-flame text-flame">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path
    id="hs-arc"
    d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
    fill="none"
  />
        </defs>
        <text
    fill="currentColor"
    style={{
      fontFamily: "Archivo, sans-serif",
      fontSize: "10.5px",
      fontWeight: 700,
      letterSpacing: "2.4px"
    }}
  >
          <textPath href="#hs-arc" startOffset="4%">
            MEASURED IN 12 WEEKS · OR YOUR BLOCK BACK ·
          </textPath>
        </text>
      </svg>
      <span className="display text-center text-[1.55rem] leading-[0.9]">
        No
        <br />
        PR
        <br />
        <span className="text-[0.8em]">No Fee</span>
      </span>
    </div>;
}
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const nodes = ids.map((id) => document.getElementById(id)).filter((n) => Boolean(n));
    if (nodes.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6, 1] }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [ids.join("|")]);
  return active;
}
export {
  Counter,
  GuaranteeStamp,
  Marquee,
  Monogram,
  Reveal,
  SectionHead,
  useActiveSection
};
