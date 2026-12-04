/**
 * Danjeh Home — projects listing page.
 * Filter by bilingual category chips + keyword search over the portfolio.
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img, filterLabel, matchesQuery } from "@/site/shared";
import { PROJECTS, PROJECT_FILTERS } from "@/site/data";

export default function Projects() {
  const { locale, t } = useLang();
  const [filter, setFilter] = useState(0);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const label = filterLabel(PROJECT_FILTERS[filter], locale);
    const byCategory =
      label === filterLabel(PROJECT_FILTERS[0], locale)
        ? PROJECTS
        : PROJECTS.filter((p) => text(p.category, locale) === label);
    return byCategory.filter((p) => matchesQuery(p, query, locale));
  }, [filter, query, locale]);

  return (
    <>
      <section className="danjeh-section">
        <div className="container">
          <span className="danjeh-eyebrow-ink">{t("projects.eyebrow")}</span>
          <h1>{t("projects.title")}</h1>
          <p className="danjeh-muted mt-3 max-w-2xl leading-relaxed">{t("projects.desc")}</p>
        </div>
      </section>

      <section className="danjeh-section pt-0">
        <div className="container">
          <div className="danjeh-chips mb-6">
            {PROJECT_FILTERS.map((entry, i) => (
              <button
                type="button"
                key={i}
                className={"danjeh-chip" + (i === filter ? " active" : "")}
                onClick={() => setFilter(i)}
              >
                {filterLabel(entry, locale)}
              </button>
            ))}
          </div>

          <div className="mb-8 max-w-sm">
            <label className="danjeh-field block">
              <span className="text-sm font-medium">{t("projects.search")}</span>
              <div className="relative mt-1.5">
                <Search className="absolute inset-inline-start-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="danjeh-input pl-9"
                  placeholder={t("projects.search")}
                />
              </div>
            </label>
          </div>

          <p className="mb-6 text-sm text-muted-foreground">
            {t("projects.count", { n: visible.length })}
          </p>

          {visible.length === 0 ? (
            <div className="danjeh-empty">
              <h3 className="text-lg">{t("projects.emptyT")}</h3>
              <p className="mt-2">{t("projects.emptyP")}</p>
            </div>
          ) : (
            <div className="danjeh-grid danjeh-grid-3">
              {visible.map((project) => (
                <Link to={`/projects/${project.id}`} className="danjeh-card" key={project.id}>
                  <div className="danjeh-card-media">
                    <img src={img(project.image)} alt={text(project.title, locale)} loading="lazy" />
                  </div>
                  <div className="danjeh-card-body">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="danjeh-tag">{text(project.category, locale)}</span>
                      {project.tags?.slice(0, 2).map((tag, i) => (
                        <span className="danjeh-tag" key={i}>
                          {text(tag, locale)}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-2.5">{text(project.title, locale)}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {text(project.location, locale)} · {text(project.status, locale)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
          <p className="danjeh-sample-note">{t("common.sampleNote")}</p>
        </div>
      </section>
    </>
  );
}
