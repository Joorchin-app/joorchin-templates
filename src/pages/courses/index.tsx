import { useEffect, useMemo, useState } from "react";
import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { useRoute } from "@/lib/router";
import { fmt, useT } from "@/lib/i18n";
import { COURSES, type Level, type PathId } from "@/data/courses";
import { PATHS } from "@/data/paths";
import { CourseCard } from "@/components/CourseCard";
import { Button, Chip, Container, FilterChip, PathIcon } from "@/components/ui";

type SortKey = "popular" | "rating" | "price-low" | "price-high" | "shortest";
const SORTS: { key: SortKey; label: string }[] = [
  { key: "popular", label: "sortPopular" },
  { key: "rating", label: "sortRating" },
  { key: "price-low", label: "sortPriceLow" },
  { key: "price-high", label: "sortPriceHigh" },
  { key: "shortest", label: "sortShortest" },
];

function toPathId(value: string | null): PathId | null {
  return value === "web" || value === "data" || value === "ux" ? value : null;
}

/** /courses */
export default function CatalogPage() {
  const route = useRoute();
  const { t, l, n } = useT();
  const queryKey = route.query.toString();
  const [pathFilter, setPathFilter] = useState<PathId | "all">(() => toPathId(route.query.get("path")) ?? "all");
  const [level, setLevel] = useState<Level | "all">("all");
  const [sort, setSort] = useState<SortKey>("popular");
  const [query, setQuery] = useState("");

  useEffect(() => {
    setPathFilter(toPathId(new URLSearchParams(queryKey).get("path")) ?? "all");
  }, [queryKey]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((c) => {
      if (pathFilter !== "all" && c.path !== pathFilter) return false;
      if (level !== "all" && c.level !== level) return false;
      if (!q) return true;
      return [c.title, c.tagline].some((v) => l(v).toLowerCase().includes(q)) || l(c.instructor.name).toLowerCase().includes(q) || t(`pathName.${c.path}`).toLowerCase().includes(q);
    }).sort((a, b) => {
      switch (sort) {
        case "rating":
          return b.rating - a.rating;
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "shortest":
          return a.hours - b.hours;
        default:
          return b.students - a.students;
      }
    });
  }, [pathFilter, level, sort, query, l, t]);

  const hasFilters = pathFilter !== "all" || level !== "all" || query.trim() !== "";
  const reset = () => {
    setPathFilter("all");
    setLevel("all");
    setSort("popular");
    setQuery("");
  };

  const totalHours = Math.round(COURSES.reduce((sum, c) => sum + c.hours, 0));
  const totalStudents = COURSES.reduce((sum, c) => sum + c.students, 0);

  return (
    <>
      <div className="relative overflow-hidden bg-brand-50">
        <div className="dots-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
        <Container className="relative py-12 md:py-16">
          <Chip tone="brand">{t("catalogPage.chip")}</Chip>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-ink-900 md:text-5xl">{t("catalogPage.title")}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-500">{t("catalogPage.text")}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-ink-700">
            <span className="tabular">{fmtCount(t("catalogPage.count"), n(COURSES.length))}</span>
            <span className="tabular">{fmtCount(t("catalogPage.hours"), n(totalHours))}</span>
            <span className="tabular">{fmtCount(t("catalogPage.students"), n(totalStudents))}</span>
            <span>{t("catalogPage.certs")}</span>
          </div>
        </Container>
      </div>

      <Container className="py-10">
        <div className="rounded-3xl border-2 border-ink-100 bg-white p-4 shadow-card sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row">
            <label className="relative block flex-1">
              <span className="sr-only">{t("catalogPage.searchPlaceholder")}</span>
              <Search size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("catalogPage.searchPlaceholder")}
                className="h-12 w-full rounded-full border-2 border-ink-200 bg-white ps-11 pe-4 font-semibold text-ink-900 outline-none transition-colors placeholder:text-ink-300 focus:border-brand-400"
              />
            </label>
            <label className="relative">
              <span className="sr-only">{t("catalogPage.sortLabel")}</span>
              <SlidersHorizontal size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-12 w-full cursor-pointer appearance-none rounded-full border-2 border-ink-200 bg-white ps-10 pe-10 font-bold text-ink-900 outline-none transition-colors focus:border-brand-400 lg:w-auto"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {t(`catalogPage.${s.label}`)}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-ink-400" />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink-100 pt-4">
            <FilterChip active={pathFilter === "all"} onClick={() => setPathFilter("all")}>
              {t("catalogPage.allTopics")}
            </FilterChip>
            {PATHS.map((p) => (
              <FilterChip key={p.id} active={pathFilter === p.id} onClick={() => setPathFilter(p.id)} icon={<PathIcon id={p.id} size={14} />}>
                {t(`pathName.${p.id}`)}
              </FilterChip>
            ))}
            <span className="mx-1 hidden h-6 w-0.5 bg-ink-200 sm:block" aria-hidden="true" />
            <FilterChip active={level === "all"} onClick={() => setLevel("all")}>
              {t("catalogPage.allLevels")}
            </FilterChip>
            <FilterChip active={level === "Beginner"} onClick={() => setLevel("Beginner")}>
              {t("level.Beginner")}
            </FilterChip>
            <FilterChip active={level === "Intermediate"} onClick={() => setLevel("Intermediate")}>
              {t("level.Intermediate")}
            </FilterChip>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="tabular text-sm font-semibold text-ink-500">
            {fmt(t("catalogPage.showing"), { n: n(results.length), total: n(COURSES.length) })}
          </p>
          {hasFilters && (
            <button type="button" onClick={reset} className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-sm font-bold text-brand-700 hover:underline">
              <RotateCcw size={14} /> {t("catalogPage.reset")}
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border-2 border-dashed border-ink-200 bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sun-200 text-ink-900">
              <Search size={26} />
            </div>
            <h3 className="mt-5 text-xl font-extrabold text-ink-900">{t("catalogPage.emptyTitle")}</h3>
            <p className="mt-2 text-ink-500">{t("catalogPage.emptyText")}</p>
            <Button className="mt-6" variant="secondary" onClick={reset}>
              {t("catalogPage.clear")}
            </Button>
          </div>
        )}
      </Container>
    </>
  );
}

function fmtCount(template: string, value: string): string {
  return template.replace("{n}", value);
}
