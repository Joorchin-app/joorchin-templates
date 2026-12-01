import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import {
  CLASSES,
  CLASS_MAP,
  COACHES,
  COACH_MAP,
  DAYS,
  DAY_LONG,
  SESSIONS,
  type ClassId,
  type CoachId,
  type Day,
  type Session,
} from "@/data/content";
import { formatTime, todayDay } from "@/lib/schedule";
import { cn } from "@/utils/cn";
import { Button } from "./ui/Button";
import { LevelBars } from "./ui/DifficultyMeter";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export type CoachFilter = CoachId | "all";
type DayFilter = Day | "all";
type ClassFilter = ClassId | "all";

interface ScheduleProps {
  coach: CoachFilter;
  onCoachChange: (coach: CoachFilter) => void;
  onBook: (session: Session) => void;
}

interface SessionItemProps {
  session: Session;
  isToday: boolean;
  onBook: () => void;
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-all duration-200 active:scale-[0.97]",
        active ? "border-lime bg-lime text-ink" : "border-bone/15 text-bone/70 hover:border-bone/50 hover:text-bone"
      )}
    >
      {children}
    </button>
  );
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b border-bone/10 py-4 first:pt-0 last:border-0 last:pb-0 md:flex-row md:items-center md:gap-6">
      <span className="w-12 shrink-0 text-xs font-bold uppercase tracking-[0.22em] text-mist">{label}</span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-14 text-center">
      <span className="display text-6xl text-stroke">Nothing here</span>
      <p className="max-w-sm leading-relaxed text-mist">
        That combination isn't on this week's timetable. Try another day, coach or class.
      </p>
      <Button variant="ghost" size="sm" onClick={onReset} icon={<RotateCcw className="h-4 w-4" />}>
        Reset filters
      </Button>
    </div>
  );
}

function sessionFacts(session: Session) {
  const spots = session.capacity - session.booked;
  const full = spots <= 0;
  return {
    cls: CLASS_MAP[session.classId],
    coach: COACH_MAP[session.coachId],
    spots,
    full,
    few: !full && spots <= 3,
    spotsLabel: full ? "Full" : `${spots} ${spots === 1 ? "spot" : "spots"} left`,
    spotsTone: full ? "text-mist" : spots <= 3 ? "text-neon" : "text-lime",
  };
}

export function Schedule({ coach, onCoachChange, onBook }: ScheduleProps) {
  const [day, setDay] = useState<DayFilter>("all");
  const [klass, setKlass] = useState<ClassFilter>("all");
  const today = todayDay();

  const filtered = SESSIONS.filter(
    (session) =>
      (day === "all" || session.day === day) &&
      (coach === "all" || session.coachId === coach) &&
      (klass === "all" || session.classId === klass)
  ).sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.time - b.time);

  const isFiltered = day !== "all" || coach !== "all" || klass !== "all";
  const reset = () => {
    setDay("all");
    setKlass("all");
    onCoachChange("all");
  };
  const countText = `${filtered.length === 1 ? "class" : "classes"} ${isFiltered ? "match your filters" : "this week"}`;

  return (
    <section id="schedule" className="relative bg-ink-800 py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="02 · Weekly schedule"
          title={
            <>
              The week,
              <br />
              <span className="text-stroke-lime">laid out.</span>
            </>
          }
          description={`${SESSIONS.length} sessions across 7 days. Filter by day, coach or class, then grab your spot. Booking opens 7 days ahead and closes 30 minutes before the whistle.`}
        />

        <Reveal className="mt-12 border border-bone/10 bg-ink p-5 md:p-6">
          <FilterGroup label="Day">
            <Pill active={day === "all"} onClick={() => setDay("all")}>
              All week
            </Pill>
            {DAYS.map((d) => (
              <Pill key={d} active={day === d} onClick={() => setDay(d)}>
                {d}
                {d === today && <span className="h-1.5 w-1.5 rounded-full bg-neon" aria-label="Today" />}
              </Pill>
            ))}
          </FilterGroup>
          <FilterGroup label="Coach">
            <Pill active={coach === "all"} onClick={() => onCoachChange("all")}>
              All coaches
            </Pill>
            {COACHES.map((c) => (
              <Pill key={c.id} active={coach === c.id} onClick={() => onCoachChange(c.id)}>
                <img src={c.image} alt="" className="h-6 w-6 rounded-full object-cover object-[center_12%]" />
                {c.first}
              </Pill>
            ))}
          </FilterGroup>
          <FilterGroup label="Class">
            <Pill active={klass === "all"} onClick={() => setKlass("all")}>
              All classes
            </Pill>
            {CLASSES.map((c) => (
              <Pill key={c.id} active={klass === c.id} onClick={() => setKlass(c.id)}>
                <span className={cn("h-2 w-2", c.dot)} />
                {c.short}
              </Pill>
            ))}
          </FilterGroup>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-bone/10 pt-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist" aria-live="polite">
              <span className="display tabular mr-2 text-2xl tracking-normal text-bone">{filtered.length}</span>
              {countText}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-lime transition-colors duration-200 hover:text-bone"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear all
              </button>
            )}
          </div>
        </Reveal>

        {/* Desktop: full timetable */}
        <Reveal className="mt-6 hidden overflow-x-auto border border-bone/10 bg-ink lg:block">
          <table className="w-full min-w-[56rem] border-collapse text-left">
            <caption className="sr-only">PulseFit Studio weekly class schedule</caption>
            <thead>
              <tr className="border-b border-bone/10 text-xs uppercase tracking-[0.2em] text-mist">
                <th scope="col" className="px-5 py-4 font-bold">Day</th>
                <th scope="col" className="px-5 py-4 font-bold">Time</th>
                <th scope="col" className="px-5 py-4 font-bold">Class</th>
                <th scope="col" className="px-5 py-4 font-bold">Coach</th>
                <th scope="col" className="px-5 py-4 font-bold">Level</th>
                <th scope="col" className="px-5 py-4 font-bold">Spots</th>
                <th scope="col" className="px-5 py-4">
                  <span className="sr-only">Book</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((session) => (
                <Row key={session.id} session={session} isToday={session.day === today} onBook={() => onBook(session)} />
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <EmptyState onReset={reset} />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Reveal>

        {/* Phones and tablets: the same timetable as compact rows */}
        <div className="mt-6 border border-bone/10 bg-ink lg:hidden">
          {filtered.map((session, index) => (
            <CompactRow
              key={session.id}
              session={session}
              isToday={session.day === today}
              last={index === filtered.length - 1}
              onBook={() => onBook(session)}
            />
          ))}
          {filtered.length === 0 && <EmptyState onReset={reset} />}
        </div>
      </div>
    </section>
  );
}

/** Table row for desktop. */
function Row({ session, isToday, onBook }: SessionItemProps) {
  const { cls, coach, spots, full, few } = sessionFacts(session);

  return (
    <tr className="border-b border-bone/10 transition-colors duration-200 last:border-0 hover:bg-bone/[0.035]">
      <td className="whitespace-nowrap px-5 py-4">
        <span className="text-sm font-semibold text-bone">{DAY_LONG[session.day]}</span>
        {isToday && (
          <span className="ml-2 bg-lime px-1.5 py-0.5 text-xs font-bold uppercase tracking-[0.14em] text-ink">Today</span>
        )}
      </td>
      <td className="display tabular whitespace-nowrap px-5 py-4 text-2xl text-bone">{formatTime(session.time)}</td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <span className={cn("h-2.5 w-2.5 shrink-0", cls.dot)} />
          <div>
            <div className="font-semibold text-bone">{cls.name}</div>
            <div className="text-xs text-mist">{cls.duration} min</div>
          </div>
        </div>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-2.5">
          <img src={coach.image} alt="" className="h-9 w-9 shrink-0 rounded-full object-cover object-[center_12%]" />
          <span className="whitespace-nowrap text-sm text-bone/85">{coach.name}</span>
        </div>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-2.5">
          <LevelBars level={cls.level} />
          <span className="text-xs font-semibold text-mist">L{cls.level}</span>
        </div>
      </td>
      <td className="whitespace-nowrap px-5 py-4">
        {full ? (
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-mist">Full</span>
        ) : (
          <div>
            <div className={cn("text-xs font-bold uppercase tracking-[0.16em]", few ? "text-neon" : "text-lime")}>{spots} left</div>
            <div className="mt-1.5 h-1 w-20 bg-bone/10">
              <div
                className={cn("h-full", few ? "bg-neon" : "bg-lime")}
                style={{ width: `${(spots / session.capacity) * 100}%` }}
              />
            </div>
          </div>
        )}
      </td>
      <td className="px-5 py-4 text-right">
        <Button
          size="sm"
          variant={full ? "ghost" : "lime"}
          onClick={onBook}
          aria-label={`${full ? "Join the waitlist for" : "Book"} ${cls.name}, ${DAY_LONG[session.day]} at ${formatTime(session.time)}`}
        >
          {full ? "Waitlist" : "Book"}
        </Button>
      </td>
    </tr>
  );
}

/** Time | class + coach | action, for small screens. */
function CompactRow({ session, isToday, last, onBook }: SessionItemProps & { last: boolean }) {
  const { cls, coach, full, spotsLabel, spotsTone } = sessionFacts(session);

  return (
    <div
      className={cn(
        "grid grid-cols-[4.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-bone/10 px-4 py-3.5 transition-colors duration-200 active:bg-bone/[0.04]",
        last && "border-b-0"
      )}
    >
      <div>
        <div className="display tabular text-2xl text-bone">{formatTime(session.time)}</div>
        <div className={cn("mt-1.5 text-xs font-bold uppercase tracking-[0.16em]", isToday ? "text-lime" : "text-mist")}>
          {isToday ? "Today" : session.day}
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className={cn("h-2 w-2 shrink-0", cls.dot)} />
          <span className="truncate text-sm font-semibold text-bone">{cls.name}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-mist">
          <span className="truncate">{coach.name}</span>
          <span className="shrink-0">· L{cls.level}</span>
          <LevelBars level={cls.level} className="hidden shrink-0 sm:flex" />
        </div>
      </div>

      <div className="flex flex-col items-end gap-1.5">
        <Button size="sm" variant={full ? "ghost" : "lime"} onClick={onBook}>
          {full ? "Waitlist" : "Book"}
        </Button>
        <span className={cn("text-xs font-bold uppercase tracking-[0.12em]", spotsTone)}>{spotsLabel}</span>
      </div>
    </div>
  );
}
