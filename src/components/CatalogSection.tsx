import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { COURSES, type PathId } from "@/data/courses";
import { PATHS } from "@/data/paths";
import { useT } from "@/lib/i18n";
import { CourseCard } from "@/components/CourseCard";
import { Button, Container, FilterChip, PathIcon, SectionHeading } from "@/components/ui";

export function CatalogSection() {
  const { t } = useT();
  const [filter, setFilter] = useState<PathId | "all">("all");
  const list = filter === "all" ? COURSES : COURSES.filter((c) => c.path === filter);
  return (
    <section id="courses" className="py-20">
      <Container>
        <SectionHeading eyebrow={t("home.catalog.eyebrow")} title={t("home.catalog.title")} subtitle={t("home.catalog.subtitle")} />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            {t("home.catalog.all")}
          </FilterChip>
          {PATHS.map((p) => (
            <FilterChip key={p.id} active={filter === p.id} onClick={() => setFilter(p.id)} icon={<PathIcon id={p.id} size={14} />}>
              {t(`pathName.${p.id}`)}
            </FilterChip>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="secondary" size="lg" to="/courses">
            {t("home.catalog.browse")} <ArrowRight size={18} className="rtl:-scale-x-100" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
