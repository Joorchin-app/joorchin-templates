import { useEffect, useState } from "react";
import { Award, BarChart3, CalendarPlus, Check, CheckCircle2, ClipboardList, Flame, Lock, PlayCircle, Rocket, Sunrise, Trophy, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { Link, navigate } from "@/lib/router";
import { fmt, useT } from "@/lib/i18n";
import { image } from "@/lib/images";
import { getCourse, lessonsCount, nextLesson, type Course } from "@/data/courses";
import { ACHIEVEMENTS, RECENT_ACTIVITY, WEEKLY_GOAL, type AchievementIcon, type ScheduledItem, type UpcomingItem } from "@/data/dashboard";
import { Button, Card, Chip, PathIcon, Progress } from "@/components/ui";
import { LessonIcon } from "@/components/lessonMeta";

/* ---------------- Stat card ---------------- */
const STAT_TONES = {
  brand: "bg-brand-100 text-brand-700",
  sun: "bg-sun-200 text-ink-900",
  coral: "bg-coral-100 text-coral-700",
};

export function StatCard({ icon: Icon, label, delta, value, tone }: { icon: LucideIcon; label: string; delta: string; value: string; tone: keyof typeof STAT_TONES }) {
  return (
    <Card className="min-w-0 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", STAT_TONES[tone])}>
          <Icon size={22} />
        </span>
        <span className="tabular rounded-full bg-brand-50 px-2.5 py-1 text-xs font-extrabold text-brand-700">{delta}</span>
      </div>
      <div className="tabular mt-4 text-3xl font-extrabold text-ink-900">{value}</div>
      <div className="text-sm font-semibold text-ink-500">{label}</div>
    </Card>
  );
}

/* ---------------- Course progress row ---------------- */
export function CourseProgressRow({ course, progress }: { course: Course; progress: number }) {
  const { t, l, n } = useT();
  const next = nextLesson(course, progress);
  const total = lessonsCount(course);
  const completed = Math.round((progress / 100) * total);
  const done = progress >= 100;
  return (
    <div className="flex min-w-0 flex-col gap-4 rounded-2xl border-2 border-ink-100 bg-cream/70 p-4 transition-colors hover:border-brand-200 sm:flex-row sm:items-center">
      <Link to={`/course/${course.slug}`} className="shrink-0">
        <img src={image(course.thumbnail)} alt="" className="h-24 w-full rounded-xl object-cover sm:h-20 sm:w-28" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip tone="brand" icon={<PathIcon id={course.path} size={12} />}>
            {t(`pathName.${course.path}`)}
          </Chip>
          {done ? <Chip tone="sun">{t("dash.completed")}</Chip> : progress === 0 ? <Chip tone="sun">{t("dash.justStarted")}</Chip> : <Chip tone="ink">{t("dash.inProgress")}</Chip>}
        </div>
        <Link to={`/course/${course.slug}`} className="mt-1.5 block truncate font-extrabold text-ink-900 transition-colors hover:text-brand-700">
          {l(course.title)}
        </Link>
        {next && <p className="truncate text-sm text-ink-500">{done ? t("dash.courseDone") : fmt(t("dash.next"), { lesson: l(next.title) })}</p>}
        <div className="mt-2 flex items-center gap-3">
          <Progress value={progress} className="min-w-0 flex-1" />
          <span className="tabular w-12 shrink-0 text-end text-sm font-extrabold text-ink-900">{n(progress)}%</span>
        </div>
        <p className="tabular mt-1 text-xs font-semibold text-ink-400">{fmt(t("dash.lessonsDone"), { done: n(completed), total: n(total) })}</p>
      </div>
      <Button size="sm" to={`/course/${course.slug}`} variant={done ? "secondary" : "primary"} className="shrink-0">
        {done ? t("dash.review") : t("dash.cont")}
      </Button>
    </div>
  );
}

/* ---------------- Upcoming lesson row ---------------- */
export function UpcomingRow({ item, reminded, onRemind }: { item: UpcomingItem; reminded: boolean; onRemind: () => void }) {
  const { t, l, minutes } = useT();
  const course = getCourse(item.courseSlug);
  return (
    <div className="flex items-center gap-3 rounded-2xl p-2.5 transition-colors hover:bg-cream sm:gap-4">
      <div className={cn("flex h-16 w-[4.5rem] shrink-0 flex-col items-center justify-center rounded-xl", item.today ? "bg-sun-200" : "bg-ink-100")}>
        <span className="text-xs font-extrabold text-ink-700">{l(item.label)}</span>
        <span className="tabular text-sm font-extrabold text-ink-900">{l(item.time)}</span>
      </div>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <LessonIcon type={item.type} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold text-ink-900">{l(item.title)}</p>
        <p className="truncate text-xs font-semibold text-ink-400">
          {course ? l(course.title) : ""} · {minutes(item.minutes)}
        </p>
      </div>
      {item.type === "live" ? (
        <Button size="sm" variant={reminded ? "secondary" : "sun"} onClick={onRemind} className="shrink-0">
          {reminded ? (
            <>
              <Check size={15} /> {t("dash.reminderSet")}
            </>
          ) : (
            <>
              <CalendarPlus size={15} /> {t("dash.remindMe")}
            </>
          )}
        </Button>
      ) : (
        <Button size="sm" variant="secondary" onClick={() => navigate(`/course/${item.courseSlug}`)} className="shrink-0">
          <PlayCircle size={15} /> {t("dash.start")}
        </Button>
      )}
    </div>
  );
}

/* ---------------- Schedule row (with calendar toggle) ---------------- */
export function ScheduleRow({ item, added, onToggle }: { item: ScheduledItem; added: boolean; onToggle: () => void }) {
  const { t, l, minutes } = useT();
  const course = getCourse(item.courseSlug);
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-ink-100 bg-cream/70 p-3">
      <span className="tabular w-[4.25rem] shrink-0 text-sm font-extrabold text-ink-900">{l(item.time)}</span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <LessonIcon type={item.type} />
      </span>
      <div className="min-w-0 flex-1 basis-40">
        <p className="truncate font-bold text-ink-900">{l(item.title)}</p>
        <p className="truncate text-xs font-semibold text-ink-400">
          {course ? l(course.title) : ""} · {minutes(item.minutes)}
        </p>
      </div>
      <Button size="sm" variant={added ? "secondary" : "primary"} onClick={onToggle} className="shrink-0">
        {added ? (
          <>
            <Check size={15} /> {t("dash.added")}
          </>
        ) : (
          <>
            <CalendarPlus size={15} /> {t("dash.addCal")}
          </>
        )}
      </Button>
    </div>
  );
}

/* ---------------- Weekly goal ring ---------------- */
export function WeeklyGoalCard() {
  const { t, n, isFa } = useT();
  const { targetDays } = WEEKLY_GOAL;
  const days = WEEKLY_GOAL.days[isFa ? "fa" : "en"];
  const done = days.filter((d) => d.done).length;
  const r = 44;
  const c = 2 * Math.PI * r;
  const [offset, setOffset] = useState(c);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOffset(c * (1 - Math.min(1, done / targetDays))));
    return () => cancelAnimationFrame(id);
  }, [c, done, targetDays]);

  return (
    <Card className="min-w-0 p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-extrabold text-ink-900">{t("dash.goalTitle")}</h3>
        <Chip tone="sun">{done >= targetDays ? t("dash.goalReached") : fmt(t("dash.toGo"), { n: n(targetDays - done) })}</Chip>
      </div>
      <div className="mt-4 flex items-center gap-5">
        <svg width="112" height="112" viewBox="0 0 112 112" className="shrink-0" role="img" aria-label={fmt(t("a11y.ring"), { done, target: targetDays })}>
          <circle cx="56" cy="56" r={r} stroke="var(--color-ink-100)" strokeWidth="12" fill="none" />
          <circle
            cx="56"
            cy="56"
            r={r}
            stroke="var(--color-brand-500)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            transform="rotate(-90 56 56)"
            className="transition-[stroke-dashoffset] duration-1000 ease-out"
          />
          <text x="56" y="54" textAnchor="middle" className="tabular fill-ink-900 text-[26px] font-extrabold">
            {n(done)}/{n(targetDays)}
          </text>
          <text x="56" y="74" textAnchor="middle" className="fill-ink-500 text-[12px] font-bold">
            {t("dash.days")}
          </text>
        </svg>
        <div className="min-w-0">
          <p className="text-sm leading-relaxed text-ink-500">{fmt(t("dash.goalText"), { n: n(targetDays) })}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {days.map((d, i) => (
              <span
                key={i}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold",
                  d.done ? "bg-brand-500 text-ink-900" : d.today ? "bg-sun-200 text-ink-900 ring-2 ring-sun-400" : "bg-ink-100 text-ink-500",
                )}
              >
                {d.done ? <Check size={14} strokeWidth={3} /> : d.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

/* ---------------- Achievements ---------------- */
const ACHIEVEMENT_ICON: Record<AchievementIcon, LucideIcon> = { flame: Flame, rocket: Rocket, award: Award, sunrise: Sunrise, chart: BarChart3, trophy: Trophy };

export function AchievementsCard() {
  const { t, l, n } = useT();
  const unlocked = ACHIEVEMENTS.filter((a) => a.unlocked).length;
  return (
    <Card className="min-w-0 p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-extrabold text-ink-900">{t("dash.achievements")}</h3>
        <span className="tabular text-xs font-extrabold text-ink-400">{fmt(t("dash.unlocked"), { a: n(unlocked), b: n(ACHIEVEMENTS.length) })}</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {ACHIEVEMENTS.map((a) => {
          const Icon = ACHIEVEMENT_ICON[a.icon];
          return (
            <div key={a.id} className={cn("flex min-w-0 flex-col items-center rounded-2xl p-2.5 text-center", a.unlocked ? "bg-sun-50" : "bg-ink-50")} title={l(a.description)}>
              <span className={cn("relative flex h-11 w-11 items-center justify-center rounded-full", a.unlocked ? "bg-sun-300 text-ink-900 shadow-[0_3px_0_0_var(--color-sun-500)]" : "bg-ink-200 text-ink-500")}>
                <Icon size={20} />
                {!a.unlocked && (
                  <span className="absolute -bottom-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-ink-400 ring-2 ring-white">
                    <Lock size={10} />
                  </span>
                )}
              </span>
              <span className="mt-2 text-xs font-extrabold leading-tight text-ink-900">{l(a.name)}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/* ---------------- Recent activity ---------------- */
const ACTIVITY_STYLE = {
  lesson: { icon: PlayCircle, cls: "bg-brand-100 text-brand-700" },
  quiz: { icon: ClipboardList, cls: "bg-sun-200 text-ink-900" },
  enroll: { icon: CheckCircle2, cls: "bg-coral-100 text-coral-700" },
  cert: { icon: Award, cls: "bg-brand-100 text-brand-700" },
} as const;

export function ActivityCard() {
  const { t, l } = useT();
  return (
    <Card className="min-w-0 p-5">
      <h3 className="font-extrabold text-ink-900">{t("dash.recent")}</h3>
      <ul className="mt-4 space-y-3">
        {RECENT_ACTIVITY.map((a) => {
          const Icon = ACTIVITY_STYLE[a.kind].icon;
          return (
            <li key={a.text.en} className="flex items-start gap-3">
              <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", ACTIVITY_STYLE[a.kind].cls)}>
                <Icon size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold leading-snug text-ink-900">{l(a.text)}</p>
                <p className="text-xs font-semibold text-ink-400">{l(a.meta)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
