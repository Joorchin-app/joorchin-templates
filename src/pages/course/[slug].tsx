import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, Award, BadgeCheck, BookOpen, CheckCircle2, ChevronDown, ChevronRight, Clock, Globe, Hammer, Headphones, Heart, Infinity as InfinityIcon, Lock, PlayCircle, Share2, Star, Users } from "lucide-react";
import { cn } from "@/utils/cn";
import { Link, navigate, useParams } from "@/lib/router";
import { useStore } from "@/lib/store";
import { fmt, useT } from "@/lib/i18n";
import { image } from "@/lib/images";
import { PATH_BY_ID } from "@/data/paths";
import { COURSES, discountPct, getCourse, lessonsCount, moduleMinutes } from "@/data/courses";
import { Accordion, Avatar, Button, Card, Chip, Container, GuaranteeBadge, PathIcon, PriceTag, Stars, type AccordionItem } from "@/components/ui";
import { LessonIcon } from "@/components/lessonMeta";
import { CourseCard } from "@/components/CourseCard";
import { EnrollModal } from "@/components/EnrollModal";
import { NotFoundPage } from "@/components/NotFoundPage";

const RATING = { minimumFractionDigits: 1, maximumFractionDigits: 1 };
const INCLUDE_ICONS = [Clock, BookOpen, Hammer, InfinityIcon, Award, Users];
const TWO = { minimumIntegerDigits: 2, maximumIntegerDigits: 2 };
const FLIP = "rtl:-scale-x-100";

/** /course/:slug */
export default function CourseDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { t, l, n, minutes } = useT();
  const { isEnrolled, notify } = useStore();
  const [openModules, setOpenModules] = useState<Set<number>>(() => new Set([0]));
  const [shownReviews, setShownReviews] = useState(3);
  const [modalOpen, setModalOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const closeModal = useCallback(() => setModalOpen(false), []);

  const course = getCourse(slug);
  if (!course) return <NotFoundPage />;

  const path = PATH_BY_ID[course.path];
  const pathName = t(`pathName.${course.path}`);
  const title = l(course.title);
  const enrolled = isEnrolled(course.slug);
  const totalLessons = lessonsCount(course);
  const allOpen = openModules.size === course.syllabus.length;
  const related = [...COURSES.filter((c) => c.path === course.path && c.slug !== course.slug), ...COURSES.filter((c) => c.path !== course.path)].slice(0, 3);
  const weeks = Math.max(2, Math.round(course.hours / 6));

  const toggleModule = (i: number) =>
    setOpenModules((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const openEnroll = () => (enrolled ? navigate("/dashboard") : setModalOpen(true));

  const watchPreview = () => {
    setOpenModules((prev) => new Set(prev).add(0));
    document.getElementById("syllabus")?.scrollIntoView({ behavior: "smooth", block: "start" });
    notify(t("course.toastPreview"), "info");
  };

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify(t("course.toastCopied"));
    } catch {
      notify(t("course.toastCopyFail"), "info");
    }
  };

  const toggleWishlist = () => {
    setWishlisted((w) => !w);
    notify(wishlisted ? t("course.toastUnwished") : t("course.toastWished"));
  };

  const faq: AccordionItem[] = [1, 2, 3, 4, 5].map((i) => ({
    id: `faq${i}`,
    title: t(`course.faq${i}q`),
    content: i === 5 ? fmt(t("course.faq5a"), { a: n(weeks), b: n(weeks + 1) }) : t(`course.faq${i}a`),
  }));

  return (
    <>
      {/* Header band */}
      <div className="relative overflow-hidden bg-brand-50">
        <div className="dots-bg absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <Container className="relative py-8 md:py-12">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-ink-500" aria-label="Breadcrumb">
            <Link to="/" className="transition-colors hover:text-brand-700">
              {t("nav.home")}
            </Link>
            <ChevronRight size={14} className={FLIP} />
            <Link to="/courses" className="transition-colors hover:text-brand-700">
              {t("nav.courses")}
            </Link>
            <ChevronRight size={14} className={FLIP} />
            <Link to={`/paths/${path.slug}`} className="transition-colors hover:text-brand-700">
              {pathName}
            </Link>
            <ChevronRight size={14} className={FLIP} />
            <span className="truncate text-ink-900">{title}</span>
          </nav>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Chip tone="brand" icon={<PathIcon id={course.path} size={13} />}>
              {pathName}
            </Chip>
            {course.bestseller && <Chip tone="sun">{t("card.bestseller")}</Chip>}
            <Chip tone="white">{t(`level.${course.level}`)}</Chip>
            <Chip tone="white">{fmt(t("course.updated"), { date: l(course.updated) })}</Chip>
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight text-ink-900 md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-500">{l(course.tagline)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-ink-700">
            <span className="inline-flex items-center gap-2">
              <span className="tabular font-extrabold text-ink-900">{n(course.rating, RATING)}</span>
              <Stars rating={course.rating} size={15} />
              <span className="tabular text-ink-400">({fmt(t("course.reviews"), { n: n(course.reviewCount) })})</span>
            </span>
            <span className="tabular inline-flex items-center gap-1.5">
              <Users size={16} />
              {fmt(t("course.students"), { n: n(course.students) })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={16} />
              {l(course.durationLabel)}
            </span>
            <span className="tabular inline-flex items-center gap-1.5">
              <BookOpen size={16} />
              {fmt(t("course.lessons"), { n: n(totalLessons) })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe size={16} />
              {t("course.captions")}
            </span>
          </div>
          <Link to="/courses" className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink-500 transition-colors hover:text-brand-700">
            <ArrowLeft size={16} className={FLIP} /> {t("course.back")}
          </Link>
        </Container>
      </div>

      <Container className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:py-14">
        <div className="min-w-0 space-y-10">
          {/* What you'll learn */}
          <Card className="p-6 md:p-8">
            <h2 className="text-2xl font-extrabold text-ink-900">{t("course.learn")}</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o.en} className="flex items-start gap-2.5 text-ink-700">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-500" />
                  <span>{l(o)}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Syllabus accordion */}
          <section id="syllabus" className="scroll-mt-28">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold text-ink-900">{t("course.syllabus")}</h2>
                <p className="tabular mt-1 text-sm font-semibold text-ink-500">
                  {fmt(t("course.syllabusMeta"), { modules: n(course.syllabus.length), lessons: n(totalLessons), duration: l(course.durationLabel) })}
                </p>
              </div>
              <button type="button" onClick={() => setOpenModules(allOpen ? new Set() : new Set(course.syllabus.map((_, i) => i)))} className="cursor-pointer text-sm font-bold text-brand-700 hover:underline">
                {allOpen ? t("course.collapse") : t("course.expand")}
              </button>
            </div>
            <div className="mt-4 divide-y-2 divide-ink-100 overflow-hidden rounded-3xl border-2 border-ink-100 bg-white shadow-card">
              {course.syllabus.map((mod, i) => {
                const isOpen = openModules.has(i);
                return (
                  <div key={mod.title.en}>
                    <button
                      type="button"
                      onClick={() => toggleModule(i)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-start transition-colors hover:bg-brand-50/70 sm:px-6"
                    >
                      <span className="tabular flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-sm font-extrabold text-brand-700">{n(i + 1, TWO)}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-extrabold text-ink-900">{l(mod.title)}</span>
                        <span className="tabular mt-0.5 block text-sm text-ink-400">{fmt(t("course.moduleMeta"), { n: n(mod.lessons.length), duration: minutes(moduleMinutes(mod)) })}</span>
                      </span>
                      <ChevronDown size={20} className={cn("shrink-0 text-ink-400 transition-transform duration-300", isOpen && "rotate-180 text-brand-600")} />
                    </button>
                    <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <div className="overflow-hidden">
                        <div className="bg-brand-50/40 px-5 pb-4 pt-1 sm:px-6">
                          <p className="text-sm italic text-ink-500">{l(mod.summary)}</p>
                          <ul className="mt-3 space-y-1">
                            {mod.lessons.map((les) => (
                              <li key={les.title.en} className={cn("flex items-center gap-3 rounded-xl px-3 py-2 text-sm", les.free && "bg-white shadow-[0_0_0_2px_var(--color-brand-300)]")}>
                                <LessonIcon type={les.type} className={cn("shrink-0", les.free ? "text-brand-600" : "text-ink-400")} />
                                <span className={cn("min-w-0 flex-1 truncate font-semibold", les.free ? "text-brand-800" : "text-ink-700")}>{l(les.title)}</span>
                                <span className="hidden shrink-0 text-xs font-bold text-ink-400 sm:inline">{t(`lessonType.${les.type}`)}</span>
                                {les.free ? <Chip tone="brand">{t("course.free")}</Chip> : <Lock size={14} className="shrink-0 text-ink-300" />}
                                <span className="tabular min-w-14 shrink-0 whitespace-nowrap text-end text-xs font-semibold text-ink-400">{minutes(les.minutes)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Instructor bio */}
          <Card id="instructor" className="scroll-mt-28 p-6 md:p-8">
            <Chip tone="sun">{t("course.instructorChip")}</Chip>
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
              <Avatar name={l(course.instructor.name)} size={88} className="shadow-soft" />
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-extrabold text-ink-900">{l(course.instructor.name)}</h2>
                <p className="font-bold text-brand-700">{l(course.instructor.title)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Chip tone="ink" icon={<Star size={12} className="text-sun-500" fill="currentColor" strokeWidth={0} />}>
                    {fmt(t("course.instructorRating"), { r: n(course.instructor.stats.rating, RATING) })}
                  </Chip>
                  <Chip tone="ink" icon={<Users size={12} />}>
                    {fmt(t("course.students"), { n: n(course.instructor.stats.students) })}
                  </Chip>
                  <Chip tone="ink" icon={<BookOpen size={12} />}>
                    {fmt(t("course.coursesCount"), { n: n(course.instructor.stats.courses) })}
                  </Chip>
                </div>
                <p className="mt-4 leading-relaxed text-ink-700">{l(course.instructor.bio)}</p>
                <ul className="mt-4 space-y-1.5">
                  {course.instructor.highlights.map((h) => (
                    <li key={h.en} className="flex items-start gap-2 text-sm font-semibold text-ink-700">
                      <BadgeCheck size={16} className="mt-0.5 shrink-0 text-brand-500" />
                      {l(h)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          {/* Student reviews */}
          <section id="reviews" className="scroll-mt-28">
            <h2 className="text-2xl font-extrabold text-ink-900">{t("course.reviewsTitle")}</h2>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-[240px_minmax(0,1fr)]">
              <Card className="h-fit p-5 text-center md:text-start">
                <div className="tabular text-5xl font-extrabold text-ink-900">{n(course.rating, RATING)}</div>
                <Stars rating={course.rating} size={18} className="mt-1" />
                <p className="tabular mt-1 text-sm text-ink-500">{fmt(t("course.reviews"), { n: n(course.reviewCount) })}</p>
                <ul className="mt-4 space-y-1.5">
                  {course.ratingBreakdown.map((pct, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs font-bold text-ink-500">
                      <span className="tabular w-2">{n(5 - i)}</span>
                      <Star size={10} className="text-sun-400" fill="currentColor" strokeWidth={0} />
                      <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                        <span className="block h-full rounded-full bg-sun-400" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="tabular w-9 text-end">{n(pct)}%</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <div className="min-w-0 space-y-4">
                {course.reviews.slice(0, shownReviews).map((rv) => (
                  <Card key={rv.name.en} className="p-5">
                    <div className="flex items-center gap-3">
                      <Avatar name={l(rv.name)} size={40} />
                      <div className="min-w-0">
                        <div className="font-extrabold text-ink-900">{l(rv.name)}</div>
                        <div className="text-xs font-semibold text-ink-400">
                          {l(rv.role)} · {l(rv.date)}
                        </div>
                      </div>
                      <Stars rating={rv.rating} size={14} className="ms-auto shrink-0" />
                    </div>
                    <p className="mt-3 leading-relaxed text-ink-700">{l(rv.text)}</p>
                  </Card>
                ))}
                {shownReviews < course.reviews.length && (
                  <Button variant="secondary" onClick={() => setShownReviews(course.reviews.length)}>
                    {fmt(t("course.showAll"), { n: n(course.reviews.length) })}
                  </Button>
                )}
              </div>
            </div>
          </section>

          {/* Audience + FAQ */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-xl font-extrabold text-ink-900">{t("course.audience")}</h2>
              <ul className="mt-4 space-y-2.5">
                {course.audience.map((a) => (
                  <li key={a.en} className="flex gap-2.5 text-ink-700">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-500" />
                    {l(a)}
                  </li>
                ))}
              </ul>
            </Card>
            <div className="min-w-0">
              <h2 className="text-xl font-extrabold text-ink-900">{t("course.faqTitle")}</h2>
              <Accordion className="mt-4" items={faq} />
            </div>
          </div>
        </div>

        {/* Sticky enrollment card */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="overflow-hidden">
            <img src={image(course.thumbnail)} alt="" className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <div className="flex flex-wrap items-end gap-3">
                <PriceTag price={course.price} original={course.originalPrice} size="lg" />
                <Chip tone="coral" className="tabular">
                  {fmt(t("course.off"), { pct: n(discountPct(course)) })}
                </Chip>
              </div>
              <p className="mt-1 text-xs font-semibold text-ink-400">{t("course.launch")}</p>
              <Button size="lg" full className="mt-5" onClick={openEnroll}>
                {enrolled ? (
                  <>
                    <CheckCircle2 size={20} /> {t("course.enrolled")}
                  </>
                ) : (
                  t("course.enroll")
                )}
              </Button>
              <Button variant="secondary" full className="mt-3" onClick={watchPreview}>
                <PlayCircle size={18} /> {t("course.preview")}
              </Button>
              {/* Money-back guarantee badge */}
              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-sun-50 p-3">
                <GuaranteeBadge size={56} />
                <div>
                  <div className="text-sm font-extrabold text-ink-900">{t("course.guarantee")}</div>
                  <div className="text-xs font-semibold text-ink-500">{t("course.guaranteeSub")}</div>
                </div>
              </div>
              <h3 className="mt-6 text-xs font-extrabold text-ink-400">{t("course.includes")}</h3>
              <ul className="mt-3 space-y-2.5">
                {course.includes.map((inc, i) => {
                  const Icon = INCLUDE_ICONS[i % INCLUDE_ICONS.length];
                  return (
                    <li key={inc.en} className="flex items-center gap-2.5 text-sm font-semibold text-ink-700">
                      <Icon size={17} className="shrink-0 text-brand-600" />
                      {l(inc)}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6 flex gap-2 border-t-2 border-dashed border-ink-100 pt-4">
                <button
                  type="button"
                  onClick={share}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-ink-200 py-2 text-sm font-bold text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-700"
                >
                  <Share2 size={15} /> {t("course.share")}
                </button>
                <button
                  type="button"
                  onClick={toggleWishlist}
                  className={cn(
                    "inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 py-2 text-sm font-bold transition-colors",
                    wishlisted ? "border-coral-500 bg-coral-100 text-coral-700" : "border-ink-200 text-ink-700 hover:border-coral-500 hover:text-coral-700",
                  )}
                >
                  <Heart size={15} fill={wishlisted ? "currentColor" : "none"} /> {wishlisted ? t("course.saved") : t("course.save")}
                </button>
              </div>
            </div>
          </Card>
          <div className="mt-4 flex items-center gap-3 rounded-2xl border-2 border-ink-100 bg-white p-4 text-sm font-semibold text-ink-700 shadow-card">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
              <Headphones size={18} />
            </span>
            {t("course.mentorNote")}
          </div>
        </aside>
      </Container>

      {/* Related */}
      <section className="bg-white pb-32 pt-16 lg:pb-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-extrabold text-ink-900 md:text-3xl">{t("course.related")}</h2>
            <Link to="/courses" className="inline-flex items-center gap-1 text-sm font-bold text-brand-700 hover:underline">
              {t("course.allCourses")} <ArrowRight size={15} className={FLIP} />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </Container>
      </section>

      {/* Sticky enroll bar on small screens, where the enrollment card sits at the bottom of the page */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t-2 border-ink-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <PriceTag price={course.price} original={course.originalPrice} />
        <Button className="min-w-0 flex-1" onClick={openEnroll}>
          {enrolled ? t("course.continue") : t("course.enroll")}
        </Button>
      </div>

      <EnrollModal course={modalOpen ? course : null} onClose={closeModal} />
    </>
  );
}
