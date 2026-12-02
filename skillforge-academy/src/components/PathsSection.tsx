import { ArrowRight, Clock } from "lucide-react";
import { Link } from "@/lib/router";
import { image } from "@/lib/images";
import { fmt, useT } from "@/lib/i18n";
import { PATHS, type LearningPath } from "@/data/paths";
import { getCourse, type Course } from "@/data/courses";
import { Chip, Container, PathIcon, SectionHeading } from "@/components/ui";

export function PathCard({ path }: { path: LearningPath }) {
  const { t, l, n } = useT();
  const courses = path.courses.map((s) => getCourse(s)).filter((c): c is Course => Boolean(c));
  const name = l(path.name);
  return (
    <Link
      to={`/paths/${path.slug}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border-2 border-ink-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-sun-100">
        <img src={image(path.image)} alt={fmt(t("card.pathImage"), { name })} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <Chip tone="dark" className="absolute start-4 top-4" icon={<PathIcon id={path.id} size={13} />}>
          {name}
        </Chip>
        <Chip tone="sun" className="absolute end-4 top-4 tabular" icon={<Clock size={13} />}>
          {fmt(t("card.weeks"), { n: n(path.weeks) })}
        </Chip>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-extrabold text-ink-900 transition-colors group-hover:text-brand-700">{name}</h3>
        <p className="mt-2 leading-relaxed text-ink-500">{l(path.tagline)}</p>
        <ul className="mt-5 space-y-2.5">
          {courses.map((c, i) => (
            <li key={c.slug} className="flex items-center gap-3 text-sm">
              <span className="tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-extrabold text-brand-700">{n(i + 1)}</span>
              <span className="font-bold text-ink-700">{l(c.title)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {path.skills.slice(0, 4).map((s) => (
            <Chip key={s.en} tone="ink" className="max-w-full truncate">
              {l(s)}
            </Chip>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="tabular text-sm text-ink-400">{fmt(t("card.pathMeta"), { n: n(courses.length), h: n(path.hoursPerWeek) })}</span>
          <span className="inline-flex items-center gap-1 font-bold text-brand-700">
            {t("card.explore")}
            <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function PathsSection() {
  const { t } = useT();
  return (
    <section id="paths" className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow={t("home.paths.eyebrow")} title={t("home.paths.title")} subtitle={t("home.paths.subtitle")} />
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PATHS.map((p) => (
            <PathCard key={p.id} path={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
