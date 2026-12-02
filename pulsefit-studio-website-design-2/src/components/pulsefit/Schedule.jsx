import { Fragment, useEffect, useMemo, useState } from "react";
import { CalendarX2, RotateCcw } from "lucide-react";
import { Button, CAT_STYLE, Container, LevelMeter, SectionHeading, Slant, Spots, ToggleGroup } from "./ui.jsx";
import { useSite } from "@/lib/pulsefit/data.js";
import { addMinutes, todayIndex } from "@/lib/pulsefit/time.js";
import { fmt } from "@/lib/pulsefit/i18n.jsx";
import { useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { cn } from "@/lib/pulsefit/cn.js";

function spotsLabel(t, f, s) {
  if (s.spots === 0) return t.schedule.fullWaitlist;
  if (s.spots <= 3) return fmt(t.schedule.onlyLeft, { n: f.n(s.spots) });
  return fmt(t.schedule.spotsLeft, { n: f.n(s.spots) });
}

function BookButton({ full, label, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-10 shrink-0 -skew-x-12 items-center px-5 font-cond text-sm font-extrabold uppercase tracking-[0.14em] transition",
        full ? "border border-white/20 text-white/70 hover:border-white hover:text-white" : "bg-blaze text-black hover:bg-white hover:shadow-[0_0_24px_-4px_rgba(255,95,31,0.8)]",
        className,
      )}
    >
      <span className="skew-x-12">{label}</span>
    </button>
  );
}

function TableRow({ s, onBook }) {
  const { t, f, classMap, coachMap } = useSite();
  const cls = classMap[s.classId];
  const coach = coachMap[s.coachId];
  const style = CAT_STYLE[cls.category];
  const { time, period } = f.timeParts(s.time);
  return (
    <tr className="group border-t border-white/[0.06] transition-colors hover:bg-white/[0.03]">
      <td className="relative py-4 ps-6 pe-4">
        <span className={cn("absolute bottom-3 start-0 top-3 w-1 transition-all duration-300 group-hover:w-1.5", style.bg)} />
        <p className="whitespace-nowrap font-display text-2xl leading-none">
          {time}
          <span className="ms-1 font-cond text-sm font-semibold text-white/50">{period}</span>
        </p>
        <p className="mt-1.5 whitespace-nowrap font-cond text-xs uppercase tracking-[0.14em] text-white/40">
          {f.n(cls.duration)} {t.classes.min} · {t.schedule.ends} {f.time(addMinutes(s.time, cls.duration))}
        </p>
      </td>
      <td className="py-4 pe-4">
        <p className="whitespace-nowrap font-display text-xl uppercase leading-none tracking-wide">{cls.name}</p>
        <p className={cn("mt-1.5 font-cond text-xs font-bold uppercase tracking-[0.18em]", style.text)}>{cls.categoryLabel}</p>
      </td>
      <td className="py-4 pe-4">
        <div className="flex items-center gap-3">
          <img src={coach.image} alt="" loading="lazy" className="size-10 shrink-0 rounded-full object-cover object-[50%_20%] ring-2 ring-white/10" />
          <div>
            <p className="whitespace-nowrap font-semibold leading-tight">{coach.name}</p>
            <p className="hidden text-xs text-white/40 xl:block">{coach.role}</p>
          </div>
        </div>
      </td>
      <td className="hidden py-4 pe-4 xl:table-cell">
        <span className="whitespace-nowrap font-cond text-sm font-semibold uppercase tracking-[0.15em] text-white/60">{s.room}</span>
      </td>
      <td className="py-4 pe-4">
        <LevelMeter level={cls.level} label={cls.levelLabel} />
      </td>
      <td className="py-4 pe-4">
        <Spots spots={s.spots} capacity={s.capacity} label={spotsLabel(t, f, s)} />
      </td>
      <td className="py-4 pe-6 text-end">
        <BookButton full={s.spots === 0} label={s.spots === 0 ? t.schedule.waitlist : t.schedule.book} onClick={onBook} />
      </td>
    </tr>
  );
}

function MobileCard({ s, onBook }) {
  const { t, f, classMap, coachMap } = useSite();
  const cls = classMap[s.classId];
  const coach = coachMap[s.coachId];
  const style = CAT_STYLE[cls.category];
  const { time, period } = f.timeParts(s.time);
  const full = s.spots === 0;
  const low = !full && s.spots <= 3;
  return (
    <li className="relative flex items-center gap-4 overflow-hidden border border-white/10 bg-ink-900 py-4 ps-5 pe-4">
      <span className={cn("absolute inset-y-0 start-0 w-1", style.bg)} />
      <div className="w-16 shrink-0 text-center">
        <p className="font-display text-2xl leading-none">{time}</p>
        <p className="mt-0.5 font-cond text-xs font-bold text-white/50">{period}</p>
        <p className="mt-1 font-cond text-[11px] uppercase tracking-wider text-white/35">{f.n(cls.duration)}{t.classes.min}</p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-xl uppercase leading-none tracking-wide">{cls.name}</p>
        <p className="mt-1 truncate text-sm text-white/55">
          {coach.name} · {s.room}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <LevelMeter level={cls.level} label={cls.levelLabel} hideLabel />
          <span className={cn("font-cond text-xs font-bold uppercase tracking-[0.12em]", full ? "text-white/40" : low ? "text-blaze" : "text-volt")}>
            {full ? t.schedule.full : `${f.n(s.spots)} ${t.schedule.left}`}
          </span>
        </div>
      </div>
      <BookButton full={full} label={full ? t.schedule.waitlist : t.schedule.book} onClick={onBook} className="h-9 px-4" />
    </li>
  );
}

export function Schedule() {
  const { t, f, isFa, classMap, coachMap, coaches, schedule } = useSite();
  const { requestBooking, coachRequest } = useBooking();
  const today = todayIndex();
  const [day, setDay] = useState(today);
  const [coach, setCoach] = useState("all");
  const [type, setType] = useState("All");

  useEffect(() => {
    if (!coachRequest) return;
    setCoach(coachRequest.coachId);
    setDay("all");
    setType("All");
  }, [coachRequest]);

  const matches = (s) => (coach === "all" || s.coachId === coach) && (type === "All" || classMap[s.classId].category === type);

  const rows = useMemo(
    () => schedule.filter((s) => (day === "all" || s.day === day) && matches(s)).sort((a, b) => a.day - b.day || a.time.localeCompare(b.time)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [schedule, day, coach, type],
  );
  const dayCounts = useMemo(() => t.days.short.map((_, i) => schedule.filter((s) => s.day === i && matches(s)).length), [schedule, coach, type, t]);
  const groups = useMemo(() => t.days.long.map((name, i) => ({ day: i, name, items: rows.filter((r) => r.day === i) })).filter((g) => g.items.length), [rows, t]);

  const typeOptions = useMemo(
    () => [{ value: "All", label: t.classes.all }, { value: "HIIT", label: t.categories.HIIT }, { value: "Yoga", label: t.categories.Yoga }, { value: "Strength", label: t.categories.Strength }],
    [t],
  );
  const isDefault = day === today && coach === "all" && type === "All";
  const reset = () => {
    setDay(today);
    setCoach("all");
    setType("All");
  };
  const book = (s) => requestBooking({ sessionId: s.id });
  const parts = [day === "all" ? t.schedule.fullWeek : t.days.long[day]];
  if (coach !== "all") parts.push(fmt(t.schedule.withCoach, { name: coachMap[coach].name }));
  if (type !== "All") parts.push(t.categories[type]);

  return (
    <section id="schedule" className="relative overflow-hidden bg-ink-800 pb-32 pt-24 sm:pt-28 lg:pb-44">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_70%,transparent)]" />
      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={t.schedule.index}
            eyebrow={t.schedule.eyebrow}
            bgWord={t.schedule.bgWord}
            title={
              <>
                {t.schedule.titleA}
                <span className="text-volt">{t.schedule.titleB}</span>
              </>
            }
            description={t.schedule.desc}
          />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:pb-2" aria-label={t.schedule.legend}>
            {Object.keys(CAT_STYLE).map((c) => (
              <li key={c} className="flex items-center gap-2 font-cond text-sm font-bold uppercase tracking-[0.18em] text-white/70">
                <span className={cn("h-3 w-3 -skew-x-12", CAT_STYLE[c].bg)} />
                {t.categories[c]}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 border border-white/10 bg-ink-900/80 p-4 backdrop-blur sm:p-6">
          <div role="group" aria-label={t.schedule.dayAria} className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <button
              type="button"
              aria-pressed={day === "all"}
              onClick={() => setDay("all")}
              className={cn("flex min-w-[86px] flex-1 flex-col items-center border px-3 py-2.5 transition-colors", day === "all" ? "border-blaze bg-blaze text-black" : "border-white/10 text-white hover:border-white/40")}
            >
              <span className="font-display text-xl uppercase leading-none">{t.schedule.all}</span>
              <span className={cn("mt-1 font-cond text-[11px] font-bold uppercase tracking-[0.16em]", day === "all" ? "text-black/65" : "text-white/40")}>{t.schedule.fullWeek}</span>
            </button>
            {t.days.short.map((d, i) => {
              const active = day === i;
              const isToday = i === today;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDay(i)}
                  className={cn(
                    "relative flex min-w-[76px] flex-1 flex-col items-center border px-3 py-2.5 transition-colors",
                    active ? "border-blaze bg-blaze text-black" : "border-white/10 text-white hover:border-white/40",
                    !active && isToday && "border-volt/50",
                  )}
                >
                  {isToday && !active && <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-volt" />}
                  <span className={cn("font-display uppercase leading-none", isFa ? "text-[13px]" : "text-xl")}>{d}</span>
                  <span className={cn("mt-1 whitespace-nowrap font-cond text-[11px] font-bold uppercase tracking-[0.16em]", active ? "text-black/65" : isToday ? "text-volt" : "text-white/40")}>
                    {isToday ? t.schedule.today : fmt(t.schedule.dayCount, { n: f.n(dayCounts[i]) })}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-5 border-t border-white/10 pt-5 xl:flex-row xl:items-center xl:justify-between">
            <div role="group" aria-label={t.schedule.coachAria} className="flex flex-wrap items-center gap-2">
              <span className="me-1 font-cond text-xs font-bold uppercase tracking-[0.22em] text-white/40">{t.schedule.coach}</span>
              <button
                type="button"
                aria-pressed={coach === "all"}
                onClick={() => setCoach("all")}
                className={cn("h-9 rounded-full border px-4 font-cond text-sm font-bold uppercase tracking-[0.12em] transition-colors", coach === "all" ? "border-volt bg-volt/10 text-volt" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white")}
              >
                {t.schedule.allCoaches}
              </button>
              {coaches.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={coach === c.id}
                  onClick={() => setCoach(c.id)}
                  className={cn("flex h-9 items-center gap-2 rounded-full border ps-1 pe-4 font-cond text-sm font-bold uppercase tracking-[0.12em] transition-colors", coach === c.id ? "border-volt bg-volt/10 text-volt" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white")}
                >
                  <img src={c.image} alt="" className="size-7 rounded-full object-cover object-[50%_20%]" />
                  {c.name.split(" ")[0]}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-cond text-xs font-bold uppercase tracking-[0.22em] text-white/40">{t.schedule.type}</span>
              <ToggleGroup label={t.schedule.typeAria} options={typeOptions} value={type} onChange={setType} size="sm" />
            </div>
          </div>
        </div>

        <div className="mt-6 flex min-h-8 items-center justify-between gap-4">
          <p className="font-cond text-sm uppercase tracking-[0.16em] text-white/50" aria-live="polite">
            <span className="font-bold text-white">{f.n(rows.length)}</span> {rows.length === 1 ? t.schedule.classWord : t.schedule.classesWord} · {parts.join(" · ")}
          </p>
          {!isDefault && (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-volt transition-colors hover:text-white">
              <RotateCcw className="size-4" />
              {t.schedule.reset}
            </button>
          )}
        </div>

        {rows.length === 0 ? (
          <div className="mt-4 flex flex-col items-center border border-dashed border-white/15 px-6 py-16 text-center">
            <CalendarX2 className="size-10 text-blaze" />
            <p className="mt-4 font-display text-3xl uppercase">{t.schedule.emptyTitle}</p>
            <p className="mt-2 max-w-sm text-white/50">{t.schedule.emptyText}</p>
            <Button variant="outline" size="sm" className="mt-6" onClick={() => setDay("all")}>
              {t.schedule.showWeek}
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-4 hidden overflow-x-auto border border-white/10 bg-ink-950/60 lg:block">
              <table className="w-full min-w-[880px] text-start">
                <caption className="sr-only">{t.schedule.eyebrow}</caption>
                <thead className="bg-white/[0.03]">
                  <tr className="font-cond text-xs uppercase tracking-[0.2em] text-white/45">
                    <th scope="col" className="py-3.5 ps-6 pe-4 text-start font-semibold">{t.schedule.cols.time}</th>
                    <th scope="col" className="py-3.5 pe-4 text-start font-semibold">{t.schedule.cols.class}</th>
                    <th scope="col" className="py-3.5 pe-4 text-start font-semibold">{t.schedule.cols.coach}</th>
                    <th scope="col" className="hidden py-3.5 pe-4 text-start font-semibold xl:table-cell">{t.schedule.cols.studio}</th>
                    <th scope="col" className="py-3.5 pe-4 text-start font-semibold">{t.schedule.cols.level}</th>
                    <th scope="col" className="py-3.5 pe-4 text-start font-semibold">{t.schedule.cols.availability}</th>
                    <th scope="col" className="py-3.5 pe-6 text-end font-semibold">
                      <span className="sr-only">{t.schedule.book}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {day === "all" ? (
                    groups.map((g) => (
                      <Fragment key={g.day}>
                        <tr className="border-t border-white/10 bg-white/[0.04]">
                          <th scope="rowgroup" colSpan={7} className="py-2.5 ps-6 text-start">
                            <span className="font-display text-lg uppercase tracking-wide">{g.name}</span>
                            <span className="ms-3 font-cond text-xs font-bold uppercase tracking-[0.18em] text-white/40">
                              {fmt(t.schedule.dayCount, { n: f.n(g.items.length) })}
                              {g.day === today && <span className="ms-2 text-volt">· {t.schedule.today}</span>}
                            </span>
                          </th>
                        </tr>
                        {g.items.map((s) => (
                          <TableRow key={s.id} s={s} onBook={() => book(s)} />
                        ))}
                      </Fragment>
                    ))
                  ) : (
                    rows.map((s) => <TableRow key={s.id} s={s} onBook={() => book(s)} />)
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-4 lg:hidden">
              {day === "all" ? (
                groups.map((g) => (
                  <div key={g.day} className="mb-6">
                    <p className="mb-2.5 flex items-baseline gap-2 font-display text-2xl uppercase">
                      {g.name}
                      {g.day === today && <span className="font-cond text-xs font-bold tracking-[0.18em] text-volt">{t.schedule.today}</span>}
                    </p>
                    <ul className="grid gap-2.5 md:grid-cols-2">
                      {g.items.map((s) => (
                        <MobileCard key={s.id} s={s} onBook={() => book(s)} />
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <ul className="grid gap-2.5 md:grid-cols-2">
                  {rows.map((s) => (
                    <MobileCard key={s.id} s={s} onBook={() => book(s)} />
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </Container>
      <Slant fill="#050505" accent="#ccff00" flip />
    </section>
  );
}
