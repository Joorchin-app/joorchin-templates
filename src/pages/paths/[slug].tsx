import { useState } from "react";
import { ArrowLeft, Award, BadgeCheck, BookOpen, CalendarDays, CheckCircle2, Clock, Headphones, Users } from "lucide-react";
import { Link, navigate, useParams } from "@/lib/router";
import { useStore } from "@/lib/store";
import { fmt, useT } from "@/lib/i18n";
import { image } from "@/lib/images";
import { PATHS, getPath } from "@/data/paths";
import { getCourse, lessonsCount, moduleMinutes, type Course } from "@/data/courses";
import { Avatar, Button, Card, Chip, Container, GuaranteeBadge, PathIcon, SectionHeading, Stars } from "@/components/ui";
import { PathCard } from "@/components/PathsSection";
import { NotFoundPage } from "@/components/NotFoundPage";

const RATING = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
const FLIP = "rtl:-scale-x-100";
const INCLUDES = [Headphones, BadgeCheck, Users, Award];

/** /paths/:slug */
export default function PathDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { t, l, n, minutes, money } = useT();
  const { enrollMany, enroll, isEnrolled, notify } = useStore();
  const [justStarted, setJustStarted] = useState(false);
  const path = getPath(slug);
  if (!path) return <NotFoundPage />;

  const courses = path.courses.map((s) => getCourse(s)).filter((c): c is Course => Boolean(c));
  const totalLessons = courses.reduce((sum, c) => sum + lessonsCount(c), 0);
  const totalMinutes = courses.reduce((sum, c) => sum + c.syllabus.reduce((m, mod) => m + moduleMinutes(mod), 0), 0);
  const name = l(path.name);

  const startPath = () => {
    const missing = courses.filter((c) => !isEnrolled(c.slug)).map((c) => c.slug);
    if (missing.length) {
      enrollMany(missing);
      notify(fmt(t("pathPage.toastAdded"), { n: n(missing.length) }));
    } else {
      notify(t("pathPage.toastAll"));
    }
    setJustStarted(true);
    window.setTimeout(() => navigate("/dashboard"), 500);
  };

  return (
    <>
      <div className="relative overflow-hidden bg-brand-50">
        <div className="dots-bg absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <Container className="relative grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:py-16">
          <div className="min-w-0">
            <nav className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-ink-500" aria-label="Breadcrumb">
              <Link to="/" className="transition-colors hover:text-brand-700">
                {t("nav.home")}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{t("home.paths.eyebrow")}</span>
              <span aria-hidden="true">/</span>
              <span className="text-ink-900">{name}</span>
            </nav>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip tone="brand" icon={<PathIcon id={path.id} size={13} />}>
                {t("pathPage.chip")}
              </Chip>
              <Chip tone="sun">{t("pathPage.chipBeginner")}</Chip>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-ink-900 md:text-5xl">{name}</h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-500">{l(path.tagline)}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-ink-700">
              <span className="tabular inline-flex items-center gap-1.5">
                <Clock size={16} className="text-brand-600" /> {fmt(t("card.weeks"), { n: n(path.weeks) })}
              </span>
              <span className="tabular inline-flex items-center gap-1.5">
                <CalendarDays size={16} className="text-brand-600" /> {fmt(t("pathPage.hrsWeek"), { h: n(path.hoursPerWeek) })}
              </span>
              <span className="tabular inline-flex items-center gap-1.5">
                <BookOpen size={16} className="text-brand-600" /> {fmt(t("pathPage.coursesLessons"), { c: n(courses.length), l: n(totalLessons) })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award size={16} className="text-brand-600" /> {t("pathPage.certIncluded")}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={startPath}>
                {justStarted ? t("pathPage.started") : t("pathPage.start")}
              </Button>
              {courses[0] && (
                <Button size="lg" variant="secondary" to={`/course/${courses[0].slug}`}>
                  {t("pathPage.previewCourse")}
                </Button>
              )}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-4 rotate-3 rounded-[2.5rem] bg-sun-200" aria-hidden="true" />
            <img src={image(path.image)} alt={fmt(t("card.pathImage"), { name })} className="relative aspect-square w-full rounded-[2.5rem] border-[6px] border-white object-cover shadow-soft" />
          </div>
        </Container>
      </div>

      <Container className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="text-2xl font-extrabold text-ink-900">{t("pathPage.about")}</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-500">{l(path.description)}</p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-ink-900">{t("pathPage.coursesTitle")}</h2>
            <p className="mt-1 text-sm font-semibold text-ink-500">{fmt(t("pathPage.coursesNote"), { duration: minutes(totalMinutes) })}</p>
            <ol className="mt-6 space-y-5">
              {courses.map((c, i) => {
                const enrolled = isEnrolled(c.slug);
                return (
                  <li key={c.slug}>
                    <Card className="flex flex-col gap-5 p-5 sm:flex-row">
                      <div className="relative w-full shrink-0 sm:w-52">
                        <img src={image(c.thumbnail)} alt="" className="aspect-[16/10] w-full rounded-2xl object-cover" />
                        <span className="tabular absolute -start-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-sun-300 text-lg font-extrabold text-ink-900 ring-4 ring-white">{n(i + 1)}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Chip tone="white">{t(`level.${c.level}`)}</Chip>
                          <Chip tone="ink">{l(c.durationLabel)}</Chip>
                          <Chip tone="ink">{fmt(t("card.lessons"), { n: n(lessonsCount(c)) })}</Chip>
                        </div>
                        <Link to={`/course/${c.slug}`} className="mt-2 block text-lg font-extrabold text-ink-900 hover:text-brand-700">
                          {l(c.title)}
                        </Link>
                        <p className="mt-1 text-sm leading-relaxed text-ink-500">{l(c.tagline)}</p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                          <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink-700">
                            <Avatar name={l(c.instructor.name)} size={24} /> {l(c.instructor.name)}
                          </span>
                          <span className="tabular inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500">
                            {n(c.rating, RATING)} <Stars rating={c.rating} size={13} /> ({n(c.reviewCount)})
                          </span>
                          <span className="text-base font-extrabold text-brand-700">{money(c.price)}</span>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {enrolled ? (
                            <Button size="sm" variant="secondary" to="/dashboard">
                              <CheckCircle2 size={15} /> {t("course.enrolled")}
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              onClick={() => {
                                enroll(c.slug);
                                notify(fmt(t("course.toastEnrolled"), { title: l(c.title) }));
                              }}
                            >
                              {t("pathPage.enrollNow")}
                            </Button>
                          )}
                          <Button size="sm" variant="ghost" to={`/course/${c.slug}`}>
                            {t("pathPage.viewDetails")} <ArrowLeft size={15} className={FLIP} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-ink-900">{t("pathPage.outcomesTitle")}</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {path.outcomes.map((o) => (
                <li key={o.en} className="flex items-start gap-2.5 rounded-2xl border-2 border-ink-100 bg-white p-4 text-ink-700 shadow-card">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-500" />
                  {l(o)}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-ink-900">{t("pathPage.rolesTitle")}</h2>
            <p className="mt-1 text-sm font-semibold text-ink-500">{t("pathPage.rolesText")}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {path.roles.map((r) => (
                <Chip key={r.en} tone="sun" className="px-4 py-2 text-sm">
                  {l(r)}
                </Chip>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-6">
            <h3 className="font-extrabold text-ink-900">{t("pathPage.skillsTitle")}</h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {path.skills.map((s) => (
                <Chip key={s.en} tone="brand">
                  {l(s)}
                </Chip>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="font-extrabold text-ink-900">{t("pathPage.includesTitle")}</h3>
            <ul className="mt-4 space-y-3">
              {INCLUDES.map((Icon, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-semibold text-ink-700">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon size={17} />
                  </span>
                  {t(`pathPage.inc${i + 1}`)}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="border-sun-200 bg-sun-50 p-6">
            <div className="flex items-center gap-4">
              <GuaranteeBadge size={64} />
              <div>
                <div className="font-extrabold text-ink-900">{t("pathPage.guarantee")}</div>
                <div className="text-sm text-ink-500">{t("pathPage.guaranteeSub")}</div>
              </div>
            </div>
            <Button full className="mt-5" onClick={startPath}>
              {t("pathPage.start")}
            </Button>
          </Card>
        </aside>
      </Container>

      <section className="bg-white py-16">
        <Container>
          <SectionHeading eyebrow={t("pathPage.other")} title={t("pathPage.otherTitle")} align="left" />
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
            {PATHS.filter((p) => p.id !== path.id).map((p) => (
              <PathCard key={p.id} path={p} />
            ))}
          </div>
          <Link to="/courses" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-ink-500 hover:text-brand-700">
            <ArrowLeft size={16} className={FLIP} /> {t("pathPage.back")}
          </Link>
        </Container>
      </section>
    </>
  );
}
