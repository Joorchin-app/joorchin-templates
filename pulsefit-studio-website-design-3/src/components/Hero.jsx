import { useEffect, useState } from "react";
import { Flame, HeartPulse, Star } from "lucide-react";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { clockParts, formatCountdown, nextOpenSession } from "@/lib/schedule.js";
import { CLASS_BY_ID, DAY_KEYS, ROOM_KEY, SCHEDULE, TRAINER_BY_ID, sessionMeta } from "@/content/gym.js";
import { Button, Container, RichText, Spots } from "./ui.jsx";
import { scrollToSection } from "./SiteHeader.jsx";

function useNow(interval = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), interval);
    return () => window.clearInterval(timer);
  }, [interval]);
  return now;
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
      <img src={image("hero-training")} alt="" className="h-full w-full animate-kenburns object-cover object-[60%_50%] lg:object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/5 rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/70" />
      <div className="grain absolute inset-0 opacity-[0.09] mix-blend-overlay" />
      <div className="absolute -end-[6%] -top-[20%] h-[140%] w-[18%] rotate-[16deg] bg-gradient-to-b from-transparent via-blaze/20 to-transparent" />
      <div className="absolute -top-[20%] end-[31%] hidden h-[140%] w-[2px] rotate-[16deg] bg-gradient-to-b from-transparent via-volt/70 to-transparent lg:block" />
    </div>
  );
}

const ecgSegment = (o) =>
  `M${o} 30 H${o + 18} L${o + 22} 24 L${o + 26} 30 H${o + 32} L${o + 36} 5 L${o + 41} 51 L${o + 45} 26 L${o + 48} 30 H${o + 58} L${o + 62} 25 L${o + 67} 30 H${o + 100}`;

function EcgLine() {
  return (
    <div className="relative mt-3 h-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)]">
      <svg viewBox="0 0 200 56" preserveAspectRatio="none" className="absolute inset-y-0 start-0 h-full w-[200%] animate-ecg">
        <path d={`${ecgSegment(0)} ${ecgSegment(100)}`} fill="none" stroke="#ff5f1f" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

function HeroWidgets({ onBookSession }) {
  const { t, num, digits, locale } = useCopy();
  const now = useNow();
  const [bpm, setBpm] = useState(164);
  const { session, date } = nextOpenSession(now);
  const meta = sessionMeta(session);
  const isToday = date.toDateString() === now.toDateString();
  const { clock, suffix } = clockParts(session.time, locale, t("common.am"), t("common.pm"));
  const dayLabel = isToday ? t("hero.today") : t(`days.${DAY_KEYS[session.day]}`);

  useEffect(() => {
    const timer = window.setInterval(() => setBpm(158 + Math.round(Math.random() * 18)), 1300);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative ms-auto flex w-full max-w-[22rem] animate-rise flex-col gap-6 [animation-delay:500ms]">
      <div className="animate-float">
        <div className="ms-auto w-64 -rotate-3 rtl:rotate-3 border border-white/10 bg-black/55 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="font-cond text-xs font-bold uppercase tracking-[0.22em] text-white/50">{t("hero.liveHr")}</span>
            <HeartPulse className="size-5 animate-heartbeat text-blaze" aria-hidden />
          </div>
          <p className="mt-2 flex items-baseline gap-1.5 font-display text-5xl leading-none">
            {digits(bpm)}
            <span className="font-cond text-base font-bold text-white/50">{t("hero.bpm")}</span>
          </p>
          <EcgLine />
          <div className="mt-2 flex h-1.5 gap-1">
            {["bg-white/30", "bg-volt/60", "bg-volt", "bg-blaze", "bg-white/10"].map((c, i) => (
              <span key={i} className={cn("flex-1 -skew-x-12", c, i === 3 && "shadow-[0_0_12px_#ff5f1f]")} />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between font-cond text-xs font-bold uppercase tracking-[0.18em]">
            <span className="text-blaze">{t("hero.zone")}</span>
            <span className="flex items-center gap-1 text-white/60">
              <Flame className="size-3.5 text-ember" aria-hidden />
              {t("hero.kcal")}
            </span>
          </div>
        </div>
      </div>

      <div className="animate-float [animation-delay:-3.5s]">
        <div className="rotate-2 rtl:-rotate-2 border border-white/10 bg-black/60 p-5 shadow-2xl shadow-black/60 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-cond text-xs font-bold uppercase tracking-[0.22em] text-volt">
              <span className="size-1.5 animate-pulse rounded-full bg-volt" />
              {t("hero.next")}
            </span>
            <span className="font-cond text-xs font-bold uppercase tracking-[0.18em] text-white/50">
              {dayLabel} · {clock} {suffix}
            </span>
          </div>
          <p className="mt-3 font-display text-4xl uppercase leading-none">{t(`classes.items.${meta.cls.id}.name`)}</p>
          <p className="mt-1.5 text-sm text-white/60">
            {t("schedule.withCoach", { name: t(`trainers.items.${meta.coach ?? meta.coachId}.name`) })} · {t(`rooms.${meta.roomKey}`)}
          </p>
          <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <p className="font-cond text-[11px] font-bold uppercase tracking-[0.22em] text-white/45">{t("hero.startsIn")}</p>
              <p className="mt-1 font-cond text-3xl font-bold leading-none tabular-nums">{formatCountdown(date - now, locale)}</p>
            </div>
            <button
              type="button"
              onClick={() => onBookSession(session.id)}
              className="-skew-x-12 bg-volt px-4 py-2.5 font-cond text-sm font-extrabold uppercase tracking-[0.12em] text-black transition hover:bg-white"
            >
              <span className="inline-block skew-x-12">{t("hero.grab")}</span>
            </button>
          </div>
          <Spots spots={session.spots} capacity={meta.capacity} className="mt-4 w-full" />
        </div>
      </div>
    </div>
  );
}

function SocialProof() {
  const { t } = useCopy();
  return (
    <div className="mt-10 flex animate-rise items-center gap-4 [animation-delay:480ms]">
      <div className="flex -space-x-3 rtl:space-x-reverse">
        {["story-daniel-after", "story-sasha-after", "story-linda-after"].map((key) => (
          <img key={key} src={image(key)} alt="" className="size-11 rounded-full border-2 border-ink-950 object-cover object-[50%_10%]" />
        ))}
        <span className="grid size-11 place-items-center rounded-full border-2 border-ink-950 bg-volt font-cond text-xs font-extrabold text-black">+2.4K</span>
      </div>
      <div>
        <div className="flex items-center gap-0.5 text-volt" role="img" aria-label={t("hero.rated", { rating: "4.9" })}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-current" aria-hidden />
          ))}
          <span className="ms-2 font-cond text-base font-bold text-white">4.9</span>
        </div>
        <p className="text-sm text-white/55">{t("hero.loved")}</p>
      </div>
    </div>
  );
}

const STAT_CELL = ["", "border-s pl-5 md:pl-8", "border-t md:border-s md:border-t-0 md:pl-8", "border-s border-t pl-5 md:border-t-0 md:pl-8"];

function HeroStats() {
  const { t, num } = useCopy();
  const stats = [
    { value: `${num(2400)}+`, label: t("hero.stats.members") },
    { value: num(SCHEDULE.length), label: t("hero.stats.classes") },
    { value: num(18), label: t("hero.stats.max") },
    { value: "4.9", label: t("hero.stats.rating"), star: true },
  ];
  return (
    <div className="relative border-t border-white/10 bg-ink-950/70 backdrop-blur-sm">
      <Container className="grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={cn("border-white/10 py-5 sm:py-7", STAT_CELL[i])}>
            <p className="flex items-center gap-2 font-display text-4xl leading-none sm:text-5xl">
              {s.value}
              {s.star && <Star className="size-6 fill-volt text-volt sm:size-7" aria-hidden />}
            </p>
            <p className="mt-2 font-cond text-xs font-bold uppercase tracking-[0.2em] text-white/50 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </Container>
    </div>
  );
}

export default function Hero({ onBook, onBookSession }) {
  const { t } = useCopy();
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink-950 pt-16 lg:pt-20">
      <HeroBackdrop />
      <Container className="relative flex flex-1 flex-col justify-center py-12 sm:py-16 lg:py-14">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="inline-flex animate-rise items-center gap-2.5 border border-white/15 bg-black/40 px-3.5 py-2 font-cond text-xs font-bold uppercase tracking-[0.25em] text-white/85 backdrop-blur sm:text-[13px]">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-volt" />
                <span className="relative size-2 rounded-full bg-volt" />
              </span>
              {t("hero.badge")}
            </p>

            <h1 className="mt-6 font-display text-[length:clamp(2.9rem,8.6vw,7.25rem)] uppercase leading-[0.88] tracking-tight">
              <span className="block animate-rise [animation-delay:80ms]">{t("hero.titleA")}</span>
              <span className="block animate-rise text-white text-outline [animation-delay:160ms]">{t("hero.titleB")}</span>
              <span className="block animate-rise text-blaze [animation-delay:240ms]">
                {t("hero.titleC")}
              </span>
            </h1>

            <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-white/70 [animation-delay:320ms] sm:text-xl">
              <RichText text={t("hero.lead")} />
            </p>

            <div className="mt-9 flex animate-rise flex-col gap-4 [animation-delay:400ms] sm:flex-row sm:items-center">
              <Button size="lg" arrow shine onClick={onBook}>
                {t("hero.cta")}
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollToSection("schedule")}>
                {t("hero.secondary")}
              </Button>
            </div>

            <SocialProof />
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <HeroWidgets onBookSession={onBookSession} />
          </div>
        </div>
      </Container>
      <HeroStats />
    </section>
  );
}
