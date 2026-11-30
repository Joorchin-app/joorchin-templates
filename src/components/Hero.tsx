import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { STATS } from "../lib/data";
import { Reveal } from "./Chrome";

function useCount(target: number, run: boolean, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return value;
}

function Stat({ value, suffix, label, run }: { value: number; suffix: string; label: string; run: boolean }) {
  const n = useCount(value, run);
  return (
    <div className="border-t-2 border-ink pt-4">
      <div className="display flex items-baseline gap-1 text-[clamp(2.6rem,6vw,4.5rem)] text-ink">
        <span className="tnum">{n.toLocaleString("en-GB")}</span>
        <span className="text-forge">{suffix}</span>
      </div>
      <p className="label mt-2 text-[10px] text-stone">{label}</p>
    </div>
  );
}

export function Hero() {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section
        id="top"
        className="relative isolate grain flex min-h-[88vh] flex-col overflow-hidden bg-ink"
      >
        <img
          src="images/hero-floor.jpg"
          alt="The training hall inside the converted foundry at dawn"
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/10 to-ink/55" />

        <div className="relative z-10 flex flex-1 flex-col justify-end px-4 pb-12 pt-24 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1180px]"
          >
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="label border border-paper/40 px-3 py-1.5 text-[10px] text-paper/80">
                Kelham Island · Sheffield
              </span>
              <span className="label text-[10px] text-forge">Est. 2014 · Unit 4, The Old Foundry</span>
            </div>

            <h1 className="display text-[clamp(3rem,11.5vw,9.5rem)] text-paper">
              <span className="block">Where Sheffield</span>
              <span className="block">
                gets{" "}
                <span className="relative inline-block text-forge">
                  strong
                  <span className="absolute -bottom-1 left-0 h-[6px] w-full bg-forge/40" />
                </span>
              </span>
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <p className="max-w-xl text-[17px] leading-relaxed text-paper/80">
                A 21,000 sq ft strength and conditioning hall under one foundry roof. Coached
                sessions, competition platforms, a 40-metre turf lane — and no queue for the rack at
                six in the morning.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#join"
                  className="label bg-forge px-7 py-4 text-[11px] text-paper-3 transition-colors hover:bg-paper hover:text-ink"
                >
                  Claim your free week
                </a>
                <a
                  href="#timetable"
                  className="label border border-paper/50 px-7 py-4 text-[11px] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                >
                  See the timetable
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 border-t border-paper/25 bg-ink/70 backdrop-blur-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4">
            {[
              ["Open", "05:00 – 23:00"],
              ["Classes", "62 per week"],
              ["Coaches", "14 on the floor"],
              ["First week", "Free, no card"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="border-paper/20 px-4 py-4 sm:border-l sm:px-6 sm:first:border-l-0 [&:nth-child(n+3)]:border-t sm:[&:nth-child(n+3)]:border-t-0"
              >
                <p className="label text-[9px] text-paper/65">{k}</p>
                <p className="mt-1.5 text-sm font-semibold text-paper sm:text-base">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={statsRef} className="bg-paper-2 px-4 py-14 sm:px-8">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <Stat {...stat} run={run} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
