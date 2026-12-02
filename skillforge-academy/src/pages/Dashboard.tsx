import { useMemo, useState } from "react";
import { Award, BadgeCheck, Bell, CalendarDays, Download, Flame, LayoutDashboard, ListChecks, Share2, Target } from "lucide-react";
import { cn } from "@/utils/cn";
import { Link } from "@/lib/router";
import { useStore, type Enrollment } from "@/lib/store";
import { fmt, useT } from "@/lib/i18n";
import { getCourse, type Course } from "@/data/courses";
import { CERTIFICATES, RECOMMENDED_SLUGS, SCHEDULE, STATS, STUDENT, UPCOMING_LESSONS } from "@/data/dashboard";
import { Avatar, Button, Card, Chip, Container } from "@/components/ui";
import { CourseCard } from "@/components/CourseCard";
import { AchievementsCard, ActivityCard, CourseProgressRow, ScheduleRow, StatCard, UpcomingRow, WeeklyGoalCard } from "@/components/DashboardWidgets";

type Tab = "overview" | "courses" | "schedule";
const TABS: { id: Tab; icon: typeof LayoutDashboard }[] = [
  { id: "overview", icon: LayoutDashboard },
  { id: "courses", icon: ListChecks },
  { id: "schedule", icon: CalendarDays },
];

type EnrolledItem = { enrollment: Enrollment; course: Course };

function downloadFile(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Downloadable certificate. Text is localised; the layout is centred so it works in both directions. */
function certificateSvg(s: { student: string; course: string; title: string; certifies: string; completed: string; footer: string; font: string; rtl: boolean }) {
  const font = `font-family="${s.font}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850" direction="${s.rtl ? "rtl" : "ltr"}">
  <rect width="1200" height="850" rx="40" fill="#FFFCF5"/>
  <rect x="24" y="24" width="1152" height="802" rx="28" fill="none" stroke="#14B39A" stroke-width="6"/>
  <rect x="44" y="44" width="1112" height="762" rx="20" fill="none" stroke="#FCD34D" stroke-width="3" stroke-dasharray="8 12"/>
  <text x="600" y="150" text-anchor="middle" ${font} font-size="34" font-weight="800" fill="#0F7263">SkillForge Academy</text>
  <text x="600" y="250" text-anchor="middle" ${font} font-size="60" font-weight="800" fill="#16322D">${esc(s.title)}</text>
  <text x="600" y="330" text-anchor="middle" ${font} font-size="28" fill="#48615C">${esc(s.certifies)}</text>
  <text x="600" y="430" text-anchor="middle" ${font} font-size="54" font-weight="800" fill="#16322D">${esc(s.student)}</text>
  <text x="600" y="510" text-anchor="middle" ${font} font-size="28" fill="#48615C">${esc(s.completed)}</text>
  <text x="600" y="580" text-anchor="middle" ${font} font-size="42" font-weight="800" fill="#0E907C">${esc(s.course)}</text>
  <text x="600" y="650" text-anchor="middle" ${font} font-size="24" fill="#48615C">${esc(s.footer)}</text>
  <circle cx="600" cy="740" r="44" fill="#FCD34D"/>
  <path d="M600 716 L620 724 V740 C620 752 611 761 600 766 C589 761 580 752 580 740 V724 Z" fill="#14B39A"/>
  <path d="M592 741 L598 747 L609 734" fill="none" stroke="#16322D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
}

/** /dashboard */
export default function DashboardPage() {
  const { t, l, n, isFa } = useT();
  const { enrollments, notify } = useStore();
  const [tab, setTab] = useState<Tab>("overview");
  const [reminders, setReminders] = useState<Set<string>>(() => new Set());
  const [calendar, setCalendar] = useState<Set<string>>(() => new Set());

  const enrolled = useMemo<EnrolledItem[]>(
    () =>
      Object.values(enrollments)
        .map((enrollment) => ({ enrollment, course: getCourse(enrollment.slug) }))
        .filter((x): x is EnrolledItem => Boolean(x.course))
        .sort((a, b) => b.enrollment.progress - a.enrollment.progress),
    [enrollments],
  );

  const recommended = useMemo(() => RECOMMENDED_SLUGS.map((s) => getCourse(s)).filter((c): c is Course => Boolean(c)).filter((c) => !enrollments[c.slug]), [enrollments]);

  const primary = enrolled[0];
  const firstName = l(STUDENT.name);

  return (
    <Container className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-12">
      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <Avatar name={l(STUDENT.fullName)} size={48} />
            <div className="min-w-0">
              <div className="truncate font-extrabold text-ink-900">{l(STUDENT.fullName)}</div>
              <div className="text-xs font-semibold text-ink-400">{fmt(t("dash.member"), { date: l(STUDENT.memberSince) })}</div>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 rounded-2xl bg-brand-50 p-3 text-sm font-semibold leading-snug text-brand-800">
            <Target size={16} className="mt-0.5 shrink-0" />
            <span>
              {t("dash.goal")}: {l(STUDENT.goal)}
            </span>
          </p>
          <nav className="no-scrollbar -mx-1 mt-4 flex gap-1 overflow-x-auto px-1 lg:flex-col" aria-label={t("titles.dashboard")}>
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                aria-current={tab === item.id ? "page" : undefined}
                className={cn(
                  "flex shrink-0 cursor-pointer items-center gap-2.5 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all",
                  tab === item.id ? "bg-brand-500 text-ink-900 shadow-[0_3px_0_0_var(--color-brand-700)]" : "text-ink-700 hover:bg-brand-50 hover:text-brand-800",
                )}
              >
                <item.icon size={17} />
                {t(`dash.tabs.${item.id}`)}
              </button>
            ))}
          </nav>
        </Card>
        <Card className="border-sun-200 bg-sun-50 p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sun-300 text-ink-900 shadow-[0_3px_0_0_var(--color-sun-500)]">
              <Flame size={22} className="text-coral-600" />
            </span>
            <div>
              <div className="tabular text-2xl font-extrabold leading-none text-ink-900">{fmt(t("dash.streakDays"), { n: n(STUDENT.streak) })}</div>
              <div className="mt-1 text-xs font-bold text-ink-500">{t("dash.streakSub")}</div>
            </div>
          </div>
        </Card>
        <Link to="/courses" className="flex items-center justify-between rounded-3xl border-2 border-dashed border-brand-300 bg-white p-5 font-bold text-brand-800 transition-colors hover:bg-brand-50">
          {t("dash.browse")} <CalendarDays size={18} />
        </Link>
      </aside>

      <div className="min-w-0" key={tab}>
        {tab === "overview" && (
          <div className="anim-fade-in space-y-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-brand-700">{l(STUDENT.today)}</p>
                <h1 className="mt-1 text-3xl font-extrabold text-ink-900 md:text-4xl">{fmt(t("dash.welcome"), { name: firstName })}</h1>
                <p className="mt-2 text-ink-500">
                  {primary ? (
                    <>
                      {t("dash.progressA")} <b className="tabular text-ink-900">{n(primary.enrollment.progress)}%</b> {fmt(t("dash.progressB"), { title: l(primary.course.title) })}
                    </>
                  ) : (
                    t("dash.noPrimary")
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => notify(t("dash.noNew"), "info")}
                  className="relative flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink-200 bg-white text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-700"
                  aria-label={t("dash.noNew")}
                >
                  <Bell size={18} />
                  <span className="absolute end-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-coral-500 ring-2 ring-white" />
                </button>
                {primary && <Button to={`/course/${primary.course.slug}`}>{t("dash.continueLesson")}</Button>}
              </div>
            </header>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard icon={Flame} tone="coral" label={t("dash.stat.streak")} value={n(STUDENT.streak)} delta={t("dash.stat.d1")} />
              <StatCard icon={CalendarDays} tone="brand" label={t("dash.stat.hours")} value={n(STATS.hours)} delta={t("dash.stat.d2")} />
              <StatCard icon={Award} tone="sun" label={t("dash.stat.lessons")} value={n(STATS.lessons)} delta={t("dash.stat.d3")} />
              <StatCard icon={BadgeCheck} tone="brand" label={t("dash.stat.certs")} value={n(CERTIFICATES.length)} delta={t("dash.stat.d4")} />
            </div>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
              <div className="min-w-0 space-y-6">
                <Card className="p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-ink-900">{t("dash.continueLearning")}</h2>
                    <button type="button" onClick={() => setTab("courses")} className="cursor-pointer text-sm font-bold text-brand-700 hover:underline">
                      {t("dash.viewAll")}
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {enrolled.slice(0, 3).map(({ course, enrollment }) => (
                      <CourseProgressRow key={course.slug} course={course} progress={enrollment.progress} />
                    ))}
                    {enrolled.length === 0 && (
                      <div className="rounded-2xl border-2 border-dashed border-ink-200 p-8 text-center">
                        <p className="font-bold text-ink-900">{t("dash.noCoursesT")}</p>
                        <p className="mt-1 text-sm text-ink-500">{t("dash.noCoursesD")}</p>
                        <Button className="mt-4" to="/courses">
                          {t("dash.browseCourses")}
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>

                <Card className="p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-ink-900">{t("dash.upcoming")}</h2>
                    <button type="button" onClick={() => setTab("schedule")} className="cursor-pointer text-sm font-bold text-brand-700 hover:underline">
                      {t("dash.fullSchedule")}
                    </button>
                  </div>
                  <div className="mt-3 divide-y-2 divide-ink-100">
                    {UPCOMING_LESSONS.map((item) => (
                      <UpcomingRow
                        key={item.id}
                        item={item}
                        reminded={reminders.has(item.id)}
                        onRemind={() => {
                          setReminders((prev) => new Set(prev).add(item.id));
                          notify(t("dash.reminderToast"));
                        }}
                      />
                    ))}
                  </div>
                </Card>
              </div>

              <div className="min-w-0 space-y-6">
                <WeeklyGoalCard />
                <AchievementsCard />
                <ActivityCard />
              </div>
            </div>
          </div>
        )}

        {tab === "courses" && (
          <div className="anim-fade-in space-y-8">
            <header>
              <h1 className="text-3xl font-extrabold text-ink-900 md:text-4xl">{t("dash.myCourses")}</h1>
              <p className="mt-2 text-ink-500">{fmt(t("dash.myCoursesSub"), { n: n(enrolled.length) })}</p>
            </header>
            {enrolled.length > 0 && (
              <Card className="space-y-3 p-5 sm:p-6">
                {enrolled.map(({ course, enrollment }) => (
                  <CourseProgressRow key={course.slug} course={course} progress={enrollment.progress} />
                ))}
              </Card>
            )}

            <section>
              <h2 className="text-lg font-extrabold text-ink-900">{t("dash.certificates")}</h2>
              <div className="mt-3 grid grid-cols-1 gap-3">
                {CERTIFICATES.map((cert) => (
                  <Card key={cert.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sun-200 text-ink-900">
                      <Award size={26} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-extrabold text-ink-900">{l(cert.title)}</div>
                      <div className="text-sm text-ink-500">{fmt(t("dash.issued"), { date: l(cert.issued), h: n(cert.hours), name: l(STUDENT.fullName) })}</div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(`https://skillforge.academy/c/${cert.id}`);
                            notify(t("dash.linkCopied"));
                          } catch {
                            notify(t("dash.clipboardFail"), "info");
                          }
                        }}
                      >
                        <Share2 size={15} /> {t("dash.share")}
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          downloadFile(
                            "skillforge-certificate.svg",
                            certificateSvg({
                              student: l(STUDENT.fullName),
                              course: l(cert.title),
                              title: t("certificate.title"),
                              certifies: t("certificate.certifies"),
                              completed: t("certificate.completed"),
                              footer: fmt(t("certificate.hoursIssued"), { h: n(cert.hours), d: l(cert.issued) }),
                              font: isFa ? "Vazirmatn, Tahoma, sans-serif" : "Nunito, 'Segoe UI', sans-serif",
                              rtl: isFa,
                            }),
                            "image/svg+xml",
                          );
                          notify(t("dash.certDownloaded"));
                        }}
                      >
                        <Download size={15} /> {t("dash.download")}
                      </Button>
                    </div>
                  </Card>
                ))}
                {primary && (
                  <Card className="flex items-center gap-4 border-dashed border-ink-200 p-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink-100 text-ink-400">
                      <Award size={26} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-extrabold text-ink-900">{fmt(t("dash.certOf"), { title: l(primary.course.title) })}</div>
                      <div className="text-sm text-ink-500">{fmt(t("dash.certLocked"), { pct: n(primary.enrollment.progress) })}</div>
                    </div>
                    <Chip tone="sun">{t("dash.inProgress")}</Chip>
                  </Card>
                )}
              </div>
            </section>

            {recommended.length > 0 && (
              <section>
                <h2 className="text-lg font-extrabold text-ink-900">{t("dash.recommended")}</h2>
                <div className="mt-4 grid grid-cols-1 gap-7 md:grid-cols-2">
                  {recommended.map((c) => (
                    <CourseCard key={c.slug} course={c} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {tab === "schedule" && (
          <div className="anim-fade-in space-y-6">
            <header className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-ink-900 md:text-4xl">{t("dash.weekTitle")}</h1>
                <p className="mt-2 text-ink-500">{t("dash.weekText")}</p>
              </div>
              <Button
                variant="secondary"
                onClick={() => {
                  const head = ["day", "date", "time", "course", "lesson", "type", "minutes"].map((k) => t(`csv.${k}`));
                  const rows: string[][] = [head];
                  for (const day of SCHEDULE) {
                    for (const i of day.items) {
                      rows.push([l(day.label), l(day.date), l(i.time), getCourse(i.courseSlug) ? l(getCourse(i.courseSlug)!.title) : "", l(i.title), t(`lessonType.${i.type}`), String(i.minutes)]);
                    }
                  }
                  const csv = "\uFEFF" + rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
                  downloadFile("skillforge-schedule.csv", csv, "text/csv;charset=utf-8");
                  notify(t("dash.exported"));
                }}
              >
                <Download size={16} /> {t("dash.export")}
              </Button>
            </header>
            <Card className="p-5 sm:p-6">
              <div className="space-y-5">
                {SCHEDULE.map((day, di) => (
                  <div key={di}>
                    <div className="flex items-center gap-3">
                      <span className={cn("rounded-full px-3 py-1 text-xs font-extrabold", day.today ? "bg-brand-500 text-ink-900" : "bg-ink-100 text-ink-700")}>{l(day.label)}</span>
                      <span className="tabular text-sm font-semibold text-ink-400">{l(day.date)}</span>
                      <span className="h-0.5 flex-1 bg-ink-100" />
                    </div>
                    {day.rest ? (
                      <p className="mt-3 rounded-2xl bg-sun-50 p-4 text-sm font-semibold text-ink-700">{t("dash.restDay")}</p>
                    ) : (
                      <div className="mt-3 space-y-2">
                        {day.items.map((item) => (
                          <ScheduleRow
                            key={item.id}
                            item={item}
                            added={calendar.has(item.id)}
                            onToggle={() => {
                              const next = new Set(calendar);
                              if (next.has(item.id)) {
                                next.delete(item.id);
                                notify(t("dash.removedToast"), "info");
                              } else {
                                next.add(item.id);
                                notify(fmt(t("dash.addedToast"), { title: l(item.title) }));
                              }
                              setCalendar(next);
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </Container>
  );
}
