import { useEffect, useRef, useState } from "react";
import { Flame, HeartPulse, Star } from "lucide-react";
import { Button, Container, Spots } from "./ui.jsx";
import { MEDIA, HERO_POSTER, useSite } from "@/lib/pulsefit/data.js";
import { fmt } from "@/lib/pulsefit/i18n.jsx";
import { getNextOpenSession } from "@/lib/pulsefit/time.js";
import { scrollToId, useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { cn } from "@/lib/pulsefit/cn.js";

function useNow(interval = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), interval);
    return () => window.clearInterval(id);
  }, [interval]);
  return now;
}

function HeroMedia() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    v.play()?.catch(() => undefined);
  }, []);
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <video
        ref={ref}
        className="h-full w-full object-cover object-[72%_50%] rtl:object-[28%_50%] lg:object-center"
        src={MEDIA.heroVideo}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/5 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/70" />
      <div className="grain absolute inset-0 opacity-[0.09] mix-blend-overlay" />
      <div className="absolute -right-[6%] -top-[20%] h-[140%] w-[18%] rotate-[16deg] bg-gradient-to-b from-transparent via-blaze/20 to-transparent" />
      <div className="absolute -top-[20%] right-[31%] hidden h-[140%] w-[2px] rotate-[16deg] bg-gradient-to-b from-transparent via-volt/70 to-transparent lg:block" />
      <div className="absolute -top-[20%] right-[28.5%] hidden h-[140%] w-[7px] rotate-[16deg] bg-gradient-to-b from-transparent via-blaze/60 to-transparent lg:block" />
    </div>
  );
}

const ecgSegment = (o) =>
  `M${o} 30 H${o + 18} L${o + 22} 24 L${o + 26} 30 H${o + 32} L${o + 36} 5 L${o + 41} 51 L${o + 45} 26 L${o + 48} 30 H${o + 58} L${o + 62} 25 L${o + 67} 30 H${o + 100}`;

function EcgLine() {
  return (
    <div className="relative mt-3 h-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)]">
      <svg viewBox="0 0 200 56" preserveAspectRatio="none" className="absolute inset-y-0 left-0 h-full w-[200%] animate-ecg">
        <path d={`${ecgSegment(0)} ${ecgSegment(100)}`} fill="none" stroke="#ff5f1f" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function HeroWidgets() {
  const now = useNow();
  const { t, f, classMap, coachMap, sessionMap } = useSite();
  const { requestBooking } = useBooking();
  const { session, date } = getNextOpenSession(now);
  const live = sessionMap[session.id] || session;
  const cls = classMap[session.classId];
  const coach = coachMap[session.coachId];
  const isToday = date.toDateString() === now.toDateString();
  const [bpm, setBpm] = useState(164);

  useEffect(() => {
    const id = window.setInterval(() => setBpm(158 + Math.round(Math.random() * 18)), 1300);
    return () => window.clearInterval(id);
  }, []);

  const spotsLabel =
    live.spots === 0 ? t.schedule.fullWaitlist : live.spots <= 3 ? fmt(t.schedule.onlyLeft, { n: f.n(live.spots) }) : fmt(t.schedule.spotsLeft, { n: f.n(live.spots) });

  return (
    <div className="relative ml-auto flex w-full max-w-[22rem] animate-rise flex-col gap-6 [animation-delay:500ms] rtl:mr-0">
      <div className="animate-float">
        <div className="ms-auto w-64 rotate-[-3deg] border border-white/10 bg-black/55 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="font-cond text-xs font-bold uppercase tracking-[0.22em] text-white/50">{t.hero.w.liveHr}</span>
            <HeartPulse className="size-5 animate-heartbeat text-blaze" />
          </div>
          <p className="mt-2 flex items-baseline gap-1.5 font-display text-5xl leading-none">
            {f.n(bpm)}
            <span className="font-cond text-base font-bold text-white/50">{t.hero.w.bpm}</span>
          </p>
          <EcgLine />
          <div className="mt-2 flex h-1.5 gap-1">
            {["bg-white/30", "bg-volt/60", "bg-volt", "bg-blaze", "bg-white/10"].map((c, i) => (
              <span key={i} className={cn("flex-1 -skew-x-12", c, i === 3 && "shadow-[0_0_12px_#ff5f1f]")} />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between font-cond text-xs font-bold uppercase tracking-[0.18em]">
            <span className="text-blaze">{t.hero.w.zone}</span>
            <span className="flex items-center gap-1 text-white/60">
              <Flame className="size-3.5 text-ember" />
              {f.n(742)} {t.classes.kcal.toLowerCase()}
            </span>
          </div>
        </div>
      </div>

      <div className="animate-float [animation-delay:-3.5s]">
        <div className="rotate-[2deg] border border-white/10 bg-black/60 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-cond text-xs font-bold uppercase tracking-[0.22em] text-volt">
              <span className="size-1.5 animate-pulse rounded-full bg-volt" />
              {t.hero.w.nextClass}
            </span>
            <span className="font-cond text-xs font-bold uppercase tracking-[0.18em] text-white/50">
              {isToday ? t.hero.w.today : t.days.long[live.day]} · {f.time(live.time)}
            </span>
          </div>
          <p className="mt-3 font-display text-4xl uppercase leading-none">{cls.name}</p>
          <p className="mt-1.5 text-sm text-white/60">
            {t.hero.w.with} {coach.name} · {live.room}
          </p>
          <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <p className="font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">{t.hero.w.startsIn}</p>
              <p className="mt-1 font-cond text-3xl font-bold leading-none tabular-nums">{f.countdown(date.getTime() - now.getTime())}</p>
            </div>
            <button
              type="button"
              onClick={() => requestBooking({ sessionId: session.id })}
              className="-skew-x-12 bg-volt px-4 py-2.5 font-cond text-sm font-extrabold uppercase tracking-[0.12em] text-black transition hover:bg-white"
            >
              <span className="inline-block skew-x-12">{t.hero.w.grab}</span>
            </button>
          </div>
          <Spots spots={live.spots} capacity={live.capacity} label={spotsLabel} className="mt-4 w-full" />
        </div>
      </div>
    </div>
  );
}

function SocialProof() {
  const { t, stories } = useSite();
  return (
    <div className="mt-10 flex animate-rise items-center gap-4 [animation-delay:480ms]">
      <div className="flex -space-x-3">
        {stories.map((s) => (
          <img key={s.id} src={s.after} alt="" className="size-11 rounded-full border-2 border-ink-950 object-cover object-[50%_10%]" />
        ))}
        <span className="grid size-11 place-items-center rounded-full border-2 border-ink-950 bg-volt font-cond text-xs font-extrabold text-black" lang="en">
          +2.4K
        </span>
      </div>
      <div>
        <div className="flex items-center gap-0.5 text-volt" aria-label={t.hero.ratingAria}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-current" />
          ))}
          <span className="ms-2 font-cond text-base font-bold text-white" lang="en">
            4.9
          </span>
        </div>
        <p className="text-sm text-white/55">{t.hero.proof}</p>
      </div>
    </div>
  );
}

const STAT_CELL = ["", "border-s ps-5 md:ps-8", "border-t md:border-s md:border-t-0 md:ps-8", "border-s border-t ps-5 md:border-t-0 md:ps-8"];

function HeroStats() {
  const { t } = useSite();
  return (
    <div className="relative border-t border-white/10 bg-ink-950/70 backdrop-blur-sm">
      <Container className="grid grid-cols-2 md:grid-cols-4">
        {t.hero.stats.map((s, i) => (
          <div key={s.label} className={cn("border-white/10 py-5 sm:py-7", STAT_CELL[i])}>
            <p className="flex items-center gap-2 font-display text-4xl leading-none sm:text-5xl">
              {s.value}
              {s.star && <Star className="size-6 fill-volt text-volt sm:size-7" />}
            </p>
            <p className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/50 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </Container>
    </div>
  );
}

export function Hero() {
  const { t } = useSite();
  const { requestBooking } = useBooking();
  const b = t.hero.body;
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 pt-16 lg:pt-20">
      <HeroMedia />
      <Container className="relative flex flex-1 flex-col justify-center py-12 sm:py-16 lg:py-14">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="inline-flex animate-rise items-center gap-2.5 border border-white/15 bg-black/40 px-3.5 py-2 font-cond text-xs font-bold uppercase tracking-[0.25em] text-white/85 backdrop-blur sm:text-[13px]">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-volt" />
                <span className="relative size-2 rounded-full bg-volt" />
              </span>
              {t.hero.badge}
            </p>

            <h1 className="mt-6 font-display text-[length:clamp(2.9rem,8.6vw,7.25rem)] uppercase leading-[0.88] tracking-tight">
              <span className="block animate-rise [animation-delay:80ms]">{t.hero.line1}</span>
              <span className="block animate-rise text-white text-outline [animation-delay:160ms]">{t.hero.line2}</span>
              <span className="block animate-rise text-blaze [animation-delay:240ms]">
                {t.hero.line3}
                <span className="text-volt">.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/70 [animation-delay:320ms] sm:text-xl">
              {b.a}
              <strong className="font-semibold text-white">{b.hiit}</strong>
              {b.b}
              <strong className="font-semibold text-white">{b.yoga}</strong>
              {b.c}
              <strong className="font-semibold text-white">{b.strength}</strong>
              {b.d}
            </p>

            <div className="mt-9 flex animate-rise flex-col gap-4 [animation-delay:400ms] sm:flex-row sm:items-center">
              <Button size="lg" arrow shine onClick={() => requestBooking({ plan: "trial" })}>
                {t.hero.ctaPrimary}
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToId("schedule")}>
                {t.hero.ctaSecondary}
              </Button>
            </div>

            <SocialProof />
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <HeroWidgets />
          </div>
        </div>
      </Container>
      <HeroStats />
    </section>
  );
}
