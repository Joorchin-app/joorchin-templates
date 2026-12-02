import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { cn } from "@/utils/cn";
import { Link } from "@/lib/router";
import { image } from "@/lib/images";
import { fmt, useT } from "@/lib/i18n";
import { lessonsCount, type Course } from "@/data/courses";
import { Avatar, Chip, PathIcon, PriceTag, Stars } from "@/components/ui";

const RATING = { minimumFractionDigits: 1, maximumFractionDigits: 1 };

export function CourseCard({ course, className }: { course: Course; className?: string }) {
  const { t, l, n } = useT();
  const title = l(course.title);
  return (
    <Link
      to={`/course/${course.slug}`}
      className={cn(
        "group flex min-w-0 flex-col overflow-hidden rounded-3xl border-2 border-ink-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-brand-50">
        <img src={image(course.thumbnail)} alt={fmt(t("a11y.thumbnail"), { title })} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {course.bestseller && <Chip tone="sun">{t("card.bestseller")}</Chip>}
          <Chip tone="white">{t(`level.${course.level}`)}</Chip>
        </div>
        <Chip tone="dark" className="absolute bottom-3 end-3" icon={<PathIcon id={course.path} size={13} />}>
          {t(`pathName.${course.path}`)}
        </Chip>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-snug text-ink-900 transition-colors group-hover:text-brand-700">{title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-500">{l(course.tagline)}</p>
        <div className="mt-4 flex items-center gap-2">
          <Avatar name={l(course.instructor.name)} size={28} />
          <span className="truncate text-sm font-semibold text-ink-700">{l(course.instructor.name)}</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-500">
          <span className="inline-flex items-center gap-1">
            <Clock size={15} />
            {l(course.durationLabel)}
          </span>
          <span className="inline-flex items-center gap-1 tabular">
            <BookOpen size={15} />
            {fmt(t("card.lessons"), { n: n(lessonsCount(course)) })}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="tabular font-extrabold text-ink-900">{n(course.rating, RATING)}</span>
          <Stars rating={course.rating} size={14} />
          <span className="tabular text-sm text-ink-400">({n(course.reviewCount)})</span>
        </div>
        <div className="mt-5 flex items-center justify-between gap-3 border-t-2 border-dashed border-ink-100 pt-4">
          <PriceTag price={course.price} original={course.originalPrice} />
          <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-700">
            {t("card.view")}
            <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
