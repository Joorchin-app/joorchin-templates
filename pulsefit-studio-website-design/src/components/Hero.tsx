import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CLASS_MAP, COACH_MAP, IMAGES, type Session } from "@/data/content";
import { formatTime, getNextSession, relativeDayLabel } from "@/lib/schedule";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { LevelBars } from "./ui/DifficultyMeter";

interface HeroProps {
  onBook: () => void;
  onSchedule: () => void;
  onBookSession: (session: Session) => void;
}

/** Photo frame: a band across the top on phones, full bleed from lg up. */
const FRAME = "absolute inset-x-0 top-0 h-[62svh] lg:inset-0 lg:h-auto";

/** Heartbeat traces. The narrow one keeps the spikes from turning into needles on phones. */
const PULSE_WIDE =
  "M0 40 H200 l12 -30 l14 60 l12 -40 l6 10 H480 l12 -30 l14 60 l12 -40 l6 10 H760 l12 -30 l14 60 l12 -40 l6 10 H1040 l12 -30 l14 60 l12 -40 l6 10 H1440";
const PULSE_NARROW = "M0 40 H96 l10 -30 l12 60 l10 -40 l6 10 H306 l10 -30 l12 60 l10 -40 l6 10 H480";

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2 shrink-0">
      <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-lime" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
    </span>
  );
}

/** A faint resting line, and a beat that keeps redrawing over it. */
function PulseLine({ d, viewBox, className }: { d: string; viewBox: string; className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 w-full md:h-24", className)}
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden
    >
      <path d={d} fill="none" stroke="#c8ff00" strokeOpacity={0.22} strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <path
        className="pulse-line"
        pathLength={100}
        d={d}
        fill="none"
        stroke="#c8ff00"
        strokeWidth={2}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Hero({ onBook, onSchedule, onBookSession }: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);

  // Gentle parallax on the photograph
  useEffect(() => {
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, ${Math.min(window.scrollY, 1400) * 0.22}px, 0) scale(1.08)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="grain relative flex min-h-svh items-end overflow-hidden bg-ink">
      {/* Photograph, clipped to its frame */}
      <div className={cn("overflow-hidden", FRAME)}>
        <div ref={bgRef} className="absolute inset-0 will-change-transform" style={{ transform: "scale(1.08)" }}>
          <img
            src={IMAGES.hero}
            alt="An athlete slamming battle ropes under neon orange light at PulseFit Studio"
            className="h-full w-full object-cover object-[80%_center]"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>

      <div className={cn("pointer-events-none", FRAME)}>
        {/* phones: darken toward the bottom so the headline sits on solid ground */}
        <div className="absolute inset-0 bg-linear-to-t from-ink from-10% via-ink/70 via-40% to-ink/25 lg:hidden" />
        {/* desktop: darken the left for copy, keep the athlete lit */}
        <div className="absolute inset-0 hidden bg-linear-to-r from-ink via-ink/60 via-40% to-transparent to-75% lg:block" />
        <div className="absolute inset-x-0 top-0 hidden h-32 bg-linear-to-b from-ink/70 to-transparent lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-ink to-transparent" />
      </div>

      {/* Top padding and headline scale follow viewport height, so the CTA stays above the fold on short laptops */}
      <div className="container-x relative z-10 w-full pb-20 pt-[36svh] lg:pb-24 lg:pt-[clamp(5.5rem,12vh,8rem)]">
        <div className="max-w-3xl">
          <p className="rise mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-lime">
            <LiveDot />
            <span className="sm:hidden">Boutique gym · Brooklyn</span>
            <span className="hidden sm:inline">Boutique gym · Williamsburg, Brooklyn</span>
          </p>
          <h1 className="display text-[clamp(4.25rem,min(12.5vw,20vh),10.5rem)] text-bone">
            <span className="rise block" style={{ animationDelay: "80ms" }}>
              Outwork
            </span>
            <span className="rise text-stroke-lime block" style={{ animationDelay: "180ms" }}>
              Yesterday
              <span className="text-neon" style={{ WebkitTextStroke: "0" }}>
                .
              </span>
            </span>
          </h1>
          <p
            className="rise mt-6 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg md:text-xl"
            style={{ animationDelay: "300ms" }}
          >
            HIIT, yoga and strength training in coached 45-minute sessions. Small groups, loud music, zero shortcuts.
            Your first class is on us.
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4" style={{ animationDelay: "400ms" }}>
            <Button size="lg" onClick={onBook} icon={<ArrowRight className="h-5 w-5" />}>
              Claim Your Free Class
            </Button>
            <Button size="lg" variant="ghost" onClick={onSchedule}>
              See the schedule
            </Button>
          </div>
        </div>

        <div className="rise" style={{ animationDelay: "520ms" }}>
          <NextClass onBook={onBookSession} />
        </div>
      </div>

      <PulseLine d={PULSE_NARROW} viewBox="0 0 480 80" className="md:hidden" />
      <PulseLine d={PULSE_WIDE} viewBox="0 0 1440 80" className="hidden md:block" />
    </section>
  );
}

/** Live countdown to the next session on the timetable. */
function NextClass({ onBook }: { onBook: (session: Session) => void }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const next = getNextSession(now);
  if (!next) return null;

  const { session, at } = next;
  const cls = CLASS_MAP[session.classId];
  const coach = COACH_MAP[session.coachId];
  const spots = Math.max(0, session.capacity - session.booked);
  const full = spots === 0;
  const total = Math.max(0, at.getTime() - now.getTime());

  const units = [
    { label: "Days", value: Math.floor(total / 86_400_000) },
    { label: "Hrs", value: Math.floor(total / 3_600_000) % 24 },
    { label: "Min", value: Math.floor(total / 60_000) % 60 },
    { label: "Sec", value: Math.floor(total / 1000) % 60 },
  ];

  return (
    <aside
      className="mt-10 flex flex-col gap-5 border-y border-bone/15 py-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-10"
      aria-label="Next class"
    >
      <div className="flex shrink-0 items-center gap-4 sm:gap-6">
        <div className="shrink-0">
          <div className="display tabular text-5xl text-neon md:text-6xl">{formatTime(session.time)}</div>
          <div className="mt-2 inline-flex items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] text-lime">
            <LiveDot />
            Next class · {relativeDayLabel(at, now)}
          </div>
        </div>
        <span className="h-14 w-px shrink-0 bg-bone/15" aria-hidden />
        <div className="min-w-0">
          <div className="display whitespace-nowrap text-3xl text-bone md:text-4xl">{cls.name}</div>
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-mist">
            <span className="whitespace-nowrap">with {coach.name}</span>
            <span className="whitespace-nowrap">· {cls.duration} min</span>
            <LevelBars level={cls.level} />
          </div>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-4 gap-1.5 sm:flex sm:gap-2" role="timer" aria-label="Time until the next class">
        {units.map((unit) => (
          <div key={unit.label} className="bg-ink/80 px-2 py-2.5 text-center backdrop-blur-sm sm:min-w-[4.25rem]">
            <div className="display tabular text-3xl text-bone md:text-4xl">{String(unit.value).padStart(2, "0")}</div>
            <div className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-mist">{unit.label}</div>
          </div>
        ))}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4">
        <span
          className={cn(
            "whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em]",
            full ? "text-mist" : spots <= 3 ? "text-neon" : "text-lime"
          )}
        >
          {full ? "Full · waitlist open" : `${spots} ${spots === 1 ? "spot" : "spots"} left`}
        </span>
        <Button
          size="sm"
          variant={full ? "ghost" : "lime"}
          onClick={() => onBook(session)}
          icon={<ArrowRight className="h-3.5 w-3.5" />}
        >
          {full ? "Join waitlist" : "Book it"}
        </Button>
      </div>
    </aside>
  );
}
