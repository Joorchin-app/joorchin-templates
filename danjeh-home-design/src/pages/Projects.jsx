/**
 * Danjeh Home — architectural portfolio.
 * Category filters (all / architecture / interior / residential / commercial
 * / renovation / design & build) over the primary category and tags, plus a
 * keyword search. Filter state is kept in the URL (?category=slug).
 */
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { filterLabel, img, matchesFilter, matchesQuery, numText } from "@/site/shared";
import { useProjectFilters, useProjects } from "@/site/content";
import { usePageMeta } from "@/components/danjeh/kit";
import { FinalCta, ProjectCard } from "@/components/danjeh/sections";

export default function Projects() {
  const { locale, t } = useLang();
  usePageMeta(t("seo.projects"), t("seo.projectsDesc"), img("project-villa"));
  const { items } = useProjects();
  const filters = useProjectFilters();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const active = filters.find((f) => f.slug === params.get("category")) || filters[0];

  const visible = useMemo(
    () => items.filter((p) => matchesFilter(p, active) && matchesQuery(p, query, locale)),
    [items, active, query, locale],
  );
  const choose = (slug) => {
    const next = new URLSearchParams(params);
    if (slug === "all") next.delete("category");
    else next.set("category", slug);
    setParams(next, { replace: true });
  };

  return (
    <>
      <section className="dj-page-head">
        <div className="dj-container">
          <span className="dj-eyebrow">{t("projects.eyebrow")}</span>
          <h1 className="dj-h1">{t("projects.title")}</h1>
          <p className="dj-lead">{t("projects.desc")}</p>
        </div>
      </section>

      <section className="dj-section dj-pt-0">
        <div className="dj-container">
          <div className="dj-toolbar">
            <div className="dj-filters" role="group" aria-label={t("projects.filters")}>
              {filters.map((f) => (
                <button
                  type="button"
                  key={f.slug}
                  className={`dj-filter ${f.slug === active.slug ? "is-active" : ""}`}
                  aria-pressed={f.slug === active.slug}
                  onClick={() => choose(f.slug)}
                >
                  {filterLabel(f, locale)}
                </button>
              ))}
            </div>
            <label className="dj-search">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{t("projects.search")}</span>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("projects.search")} />
            </label>
          </div>
          <p className="dj-count" aria-live="polite">{t("projects.count", { n: numText(visible.length, locale) })}</p>

          {visible.length === 0 ? (
            <div className="dj-empty">
              <h2>{t("projects.emptyT")}</h2>
              <p>{t("projects.emptyP")}</p>
            </div>
          ) : (
            <div className="dj-portfolio">
              {visible.map((p, i) => (
                <ProjectCard key={p.id} project={p} eager={i < 2} size={i % 5 === 0 ? "is-wide" : ""} />
              ))}
            </div>
          )}
          <p className="dj-note">{t("common.sampleNote")}</p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
