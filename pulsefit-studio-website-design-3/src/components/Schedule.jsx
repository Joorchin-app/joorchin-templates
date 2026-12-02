import { Fragment, useEffect, useMemo, useState } from "react";
import { CalendarX2, RotateCcw } from "lucide-react";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils.js";
import { useCopy } from "@/lib/copy.js";
import { addMinutes, clockParts, todayIndex } from "@/lib/schedule.js";
import { CAPACITY, CLASS_BY_ID, DAY_KEYS, ROOM_KEY, SCHEDULE, TRAINER_BY_ID, TRAINERS } from "@/content/gym.js";
import { Button, CAT_STYLE, Container, LevelMeter, SectionHeading, Slant, Spots, ToggleGroup } from "./ui.jsx";

const TYPES = ["All", "HIIT", "Yoga", "Strength"];

function BookButton({ full, onClick, className }) {
  const { t } = useCopy();
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-10 shrink-0 -skew-x-12 items-center px-5 font-cond text-sm font-extrabold uppercase tracking-[0.14em] transition",
        full
          ? "border border-white/20 text-white/70 hover:border-white hover:text-white"
          : "bg-blaze text-black hover:bg-white hover:shadow-[0_0_24px_-4px_rgba(255,95,31,0.8)]",
        className,
      )}
    >
      <span className="skew-x-12">{full ? t("schedule.waitlistBtn") : t("schedule.bookBtn")}</span>
    </button>
  );
}

function TimeCell({ time, cls }) {
  const { t, digits, locale } = useCopy();
  const { clock, suffix } = clockParts(time, locale, t("common.am"), t("common.pm"));
  const end = addMinutes(time, cls.duration);
  const endParts = clockParts(end, locale, t("common.am"), t("common.pm"));
  return (
    <>
      <p className="whitespace-nowrap font-display text-2xl leading-none">
        {clock}
        <span className="ms-1 font-cond text-sm font-semibold text-white/50">{suffix}</span>
      </p>
      <p className="mt-1.5 whitespace-nowrap font-cond text-xs uppercase tracking-[0.14em] text-white/40">
        {t("schedule.minutes", { n: digits(cls.duration) })} · {t("schedule.ends", { time: `${endParts.clock} ${endParts.suffix}` })}
      </p>
    </>
  );
}

function TableRow({ session, onBook }) {
  const { t } = useCopy();
  const cls = CLASS_BY_ID[session.classId];
  const coach = TRAINER_BY_ID[session.coachId];
  const style = CAT_STYLE[cls.category];
  const full = session.spots === 0;
  return (
    <tr className="group border-t border-white/[0.06] transition-colors hover:bg-white/[0.03]">
      <td className="relative py-4 ps-6 pe-4">
        <span className={cn("absolute bottom-3 start-0 top-3 w-1 transition-all duration-300 group-hover:w-1.5", style.bg)} />
        <TimeCell time={session.time} cls={cls} />
      </td>
      <td className="py-4 pe-4">
        <p className="whitespace-nowrap font-display text-xl uppercase leading-none tracking-wide">{t(`classes.items.${cls.id}.name`)}</p>
        <p className={cn("mt-1.5 font-cond text-xs font-bold uppercase tracking-[0.18em]", style.text)}>{t(`types.${cls.category}`)}</p>
      </td>
      <td className="py-4 pe-4">
        <div className="flex items-center gap-3">
          <img src={image(coach.image)} alt="" loading="lazy" className="size-10 shrink-0 rounded-full object-cover object-[50%_20%] ring-2 ring-white/10" />
          <div>
            <p className="whitespace-nowrap font-semibold leading-tight">{t(`trainers.items.${coach.id}.name`)}</p>
            <p className="hidden text-xs text-white/40 xl:block">{t(`trainers.items.${coach.id}.role`)}</p>
          </div>
        </div>
      </td>
      <td className="hidden py-4 pe-4 xl:table-cell">
        <span className="whitespace-nowrap font-cond text-sm font-semibold uppercase tracking-[0.15em] text-white/60">{t(`rooms.${ROOM_KEY[cls.category]}`)}</span>
      </td>
      <td className="py-4 pe-4">
        <LevelMeter level={cls.level} />
      </td>
      <td className="py-4 pe-4">
        <Spots spots={session.spots} capacity={CAPACITY[cls.category]} />
      </td>
      <td className="py-4 pe-6 text-end">
        <BookButton full={full} onClick={() => onBook(session.id)} />
      </td>
    </tr>
  );
}

function MobileCard({ session, onBook }) {
  const { t, digits, locale } = useCopy();
  const cls = CLASS_BY_ID[session.classId];
  const coach = TRAINER_BY_ID[session.coachId];
  const style = CAT_STYLE[cls.category];
  const { clock, suffix } = clockParts(session.time, locale, t("common.am"), t("common.pm"));
  const full = session.spots === 0;
  const low = !full && session.spots <= 3;
  return (
    <li className="relative flex items-center gap-4 overflow-hidden border border-white/10 bg-ink-900 py-4 ps-5 pe-4">
      <span className={cn("absolute inset-y-0 start-0 w-1", style.bg)} />
      <div className="w-14 shrink-0 text-center">
        <p className="font-display text-2xl leading-none">{clock}</p>
        <p className="mt-0.5 font-cond text-xs font-bold text-white/50">{suffix}</p>
        <p className="mt-1 font-cond text-[11px] uppercase tracking-wider text-white/35">{t("schedule.minutes", { n: digits(cls.duration) })}</p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-xl uppercase leading-none tracking-wide">{t(`classes.items.${cls.id}.name`)}</p>
        <p className="mt-1 truncate text-sm text-white/55">
          {t(`trainers.items.${coach.id}.name`)} · {t(`rooms.${ROOM_KEY[cls.category]}`)}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <LevelMeter level={cls.level} showLabel={false} />
          <span className={cn("font-cond text-xs font-bold uppercase tracking-[0.12em]", full ? "text-white/40" : low ? "text-blaze" : "text-volt")}>
            {full ? t("schedule.fullShort") : t("schedule.leftShort", { n: digits(session.spots) })}
          </span>
        </div>
      </div>
      <BookButton full={full} onClick={() => onBook(session.id)} className="h-9 px-4" />
    </li>
  );
}

export default function Schedule({ coachRequest, onBookSession }) {
  const { t, num, digits, fa, locale } = useCopy();
  const today = todayIndex();
  const dayOrder = fa ? [5, 6, 0, 1, 2, 3, 4] : [0, 1, 2, 3, 4, 5, 6];
  const [day, setDay] = useState(today);
  const [coach, setCoach] = useState("all");
  const [type, setType] = useState("All");

  useEffect(() => {
    if (!coachRequest) return;
    setCoach(coachRequest.coachId);
    setDay("all");
    setType("All");
  }, [coachRequest]);

  const matches = (s) => (coach === "all" || s.coachId === coach) && (type === "All" || CLASS_BY_ID[s.classId].category === type);

  const rows = useMemo(
    () =>
      SCHEDULE.filter((s) => (day === "all" || s.day === day) && matches(s)).sort(
        (a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day) || a.time.localeCompare(b.time),
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [day, coach, type, locale],
  );

  const dayCounts = useMemo(
    () => DAY_KEYS.map((_, i) => SCHEDULE.filter((s) => s.day === i && matches(s)).length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [coach, type],
  );

  const groups = useMemo(
    () =>
      dayOrder
        .map((d) => ({ day: d, items: rows.filter((r) => r.day === d) }))
        .filter((g) => g.items.length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rows, locale],
  );

  const dayOptions = [
    { value: "all", label: t("schedule.fullWeek"), count: undefined },
    ...dayOrder.map((i) => ({ value: i, label: t(`daysShort.${DAY_KEYS[i]}`), count: digits(dayCounts[i]) })),
  ];

  const isDefault = day === today && coach === "all" && type === "All";
  const reset = () => {
    setDay(today);
    setCoach("all");
    setType("All");
  };

  const scopeLabel = day === "all" ? t("schedule.fullWeek") : t(`days.${DAY_KEYS[day]}`);
  const classWord = rows.length === 1 ? t("schedule.classWordOne") : t("schedule.classWord");
  const metaParts = [t("schedule.meta", { count: digits(rows.length), classWord, scope: scopeLabel })];
  if (coach !== "all") metaParts.push(t("schedule.withCoach", { name: t(`trainers.items.${coach}.name`) }));
  if (type !== "All") metaParts.push(t(`types.${type}`));

  const book = (sessionId) => onBookSession(sessionId);

  return (
    <section id="schedule" className="relative overflow-hidden bg-ink-800 pb-32 pt-24 sm:pt-28 lg:pb-44">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_70%,transparent)]" />

      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index={t("schedule.index")}
            eyebrow={t("schedule.eyebrow")}
            bgWord={t("schedule.bgWord")}
            title={
              <>
                {t("schedule.titleA")} <span className="text-volt">{t("schedule.titleB")}</span>
              </>
            }
            description={t("schedule.desc")}
          />
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:pb-2" aria-label={t("schedule.legend")}>
            {["HIIT", "Yoga", "Strength"].map((c) => (
              <li key={c} className="flex items-center gap-2 font-cond text-sm font-bold uppercase tracking-[0.18em] text-white/70">
                <span className={cn("h-3 w-3 -skew-x-12", CAT_STYLE[c].bg)} />
                {t(`types.${c}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 border border-white/10 bg-ink-900/80 p-4 backdrop-blur sm:p-6">
          <div className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label={t("schedule.dayFilter")}>
            {dayOptions.map((o) => {
              const active = day === o.value;
              const isToday = o.value === today;
              return (
                <button
                  key={String(o.value)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDay(o.value)}
                  className={cn(
                    "relative flex min-w-[76px] flex-1 flex-col items-center border px-3 py-2.5 transition-colors",
                    o.value === "all" && "min-w-[96px]",
                    active ? "border-blaze bg-blaze text-black" : "border-white/10 text-white hover:border-white/40",
                    !active && isToday && "border-volt/50",
                  )}
                >
                  {isToday && !active && <span className="absolute end-1.5 top-1.5 size-1.5 rounded-full bg-volt" />}
                  <span className="font-display text-xl uppercase leading-none">{o.label}</span>
                  <span className={cn("mt-1 whitespace-nowrap font-cond text-[11px] font-bold uppercase tracking-[0.16em]", active ? "text-black/65" : isToday ? "text-volt" : "text-white/40")}>
                    {o.value === "all" ? t("schedule.dayCount", { n: digits(SCHEDULE.filter(matches).length) }) : isToday ? t("schedule.today") : t("schedule.dayCount", { n: o.count })}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-5 border-t border-white/10 pt-5 xl:flex-row xl:items-center xl:justify-between">
            <div role="group" aria-label={t("schedule.coachFilter")} className="flex flex-wrap items-center gap-2">
              <span className="me-1 font-cond text-xs font-bold uppercase tracking-[0.22em] text-white/40">{t("schedule.coach")}</span>
              <button
                type="button"
                aria-pressed={coach === "all"}
                onClick={() => setCoach("all")}
                className={cn(
                  "h-9 rounded-full border px-4 font-cond text-sm font-bold uppercase tracking-[0.12em] transition-colors",
                  coach === "all" ? "border-volt bg-volt/10 text-volt" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
                )}
              >
                {t("schedule.allCoaches")}
              </button>
              {TRAINERS.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  aria-pressed={coach === tr.id}
                  onClick={() => setCoach(tr.id)}
                  className={cn(
                    "flex h-9 items-center gap-2 rounded-full border ps-1 pe-4 font-cond text-sm font-bold uppercase tracking-[0.12em] transition-colors",
                    coach === tr.id ? "border-volt bg-volt/10 text-volt" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
                  )}
                >
                  <img src={image(tr.image)} alt="" className="size-7 rounded-full object-cover object-[50%_20%]" />
                  {t(`trainers.items.${tr.id}.name`).split(" ")[0]}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-cond text-xs font-bold uppercase tracking-[0.22em] text-white/40">{t("schedule.type")}</span>
              <ToggleGroup
                label={t("schedule.typeFilter")}
                size="sm"
                options={TYPES.map((x) => ({ value: x, label: t(`types.${x}`) }))}
                value={type}
                onChange={setType}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 flex min-h-8 items-center justify-between gap-4">
          <p className="font-cond text-sm uppercase tracking-[0.16em] text-white/50" aria-live="polite">
            {metaParts.join(" · ")}
          </p>
          {!isDefault && (
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-volt transition-colors hover:text-white"
            >
              <RotateCcw className="size-4" aria-hidden />
              {t("schedule.reset")}
            </button>
          )}
        </div>

        {rows.length === 0 ? (
          <div className="mt-4 flex flex-col items-center border border-dashed border-white/15 px-6 py-16 text-center">
            <CalendarX2 className="size-10 text-blaze" aria-hidden />
            <p className="mt-4 font-display text-3xl uppercase">{t("schedule.empty")}</p>
            <p className="mt-2 max-w-sm text-white/50">{t("schedule.emptyDesc")}</p>
            <Button variant="outline" size="sm" className="mt-6" onClick={() => setDay("all")}>
              {t("schedule.showWeek")}
            </Button>
          </div>
        ) : (
          <>
            <div className="mt-4 hidden overflow-x-auto border border-white/10 bg-ink-950/60 lg:block">
              <table className="w-full min-w-[880px] text-start">
                <caption className="sr-only">{t("schedule.caption")}</caption>
                <thead className="bg-white/[0.03]">
                  <tr className="font-cond text-xs uppercase tracking-[0.2em] text-white/45">
                    <th scope="col" className="py-3.5 ps-6 pe-4 font-semibold">{t("schedule.cols.time")}</th>
                    <th scope="col" className="py-3.5 pe-4 font-semibold">{t("schedule.cols.class")}</th>
                    <th scope="col" className="py-3.5 pe-4 font-semibold">{t("schedule.cols.coach")}</th>
                    <th scope="col" className="hidden py-3.5 pe-4 font-semibold xl:table-cell">{t("schedule.cols.studio")}</th>
                    <th scope="col" className="py-3.5 pe-4 font-semibold">{t("schedule.cols.level")}</th>
                    <th scope="col" className="py-3.5 pe-4 font-semibold">{t("schedule.cols.availability")}</th>
                    <th scope="col" className="py-3.5 pe-6 text-end font-semibold">
                      <span className="sr-only">{t("schedule.cols.book")}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {day === "all"
                    ? groups.map((g) => (
                        <Fragment key={g.day}>
                          <tr className="border-t border-white/10 bg-white/[0.04]">
                            <th scope="rowgroup" colSpan={7} className="py-2.5 ps-6 text-start">
                              <span className="font-display text-lg uppercase tracking-wide">{t(`days.${DAY_KEYS[g.day]}`)}</span>
                              <span className="ms-3 font-cond text-xs font-bold uppercase tracking-[0.18em] text-white/40">
                                {t("schedule.dayCount", { n: digits(g.items.length) })}
                                {g.day === today && <span className="ms-2 text-volt">· {t("schedule.today")}</span>}
                              </span>
                            </th>
                          </tr>
                          {g.items.map((s) => (
                            <TableRow key={s.id} session={s} onBook={book} />
                          ))}
                        </Fragment>
                      ))
                    : rows.map((s) => <TableRow key={s.id} session={s} onBook={book} />)}
                </tbody>
              </table>
            </div>

            <div className="mt-4 lg:hidden">
              {day === "all" ? (
                groups.map((g) => (
                  <div key={g.day} className="mb-6">
                    <p className="mb-2.5 flex items-baseline gap-2 font-display text-2xl uppercase">
                      {t(`days.${DAY_KEYS[g.day]}`)}
                      {g.day === today && <span className="font-cond text-xs font-bold tracking-[0.18em] text-volt">{t("schedule.today")}</span>}
                    </p>
                    <ul className="grid gap-2.5 md:grid-cols-2">
                      {g.items.map((s) => (
                        <MobileCard key={s.id} session={s} onBook={book} />
                      ))}
                    </ul>
                  </div>
                ))
              ) : (
                <ul className="grid gap-2.5 md:grid-cols-2">
                  {rows.map((s) => (
                    <MobileCard key={s.id} session={s} onBook={book} />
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


