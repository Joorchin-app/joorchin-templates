import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search as SearchIcon, ArrowRight, ArrowLeft } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { labelOf } from "@/site/prose";
import { RowsSkeleton } from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const TABS = ["all", "services", "articles", "team", "faqs"];

export default function SearchPage() {
  const { lang, isRtl, pick, formatNumber } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("all");

  const query = searchParams.get("q") || "";
  const normalized = query.trim().toLowerCase();

  const servicesQ = useEntityList("service", { filter: { published: true }, sort: "sortOrder", limit: 50 });
  const articlesQ = useEntityList("article", { filter: { published: true }, sort: "-publishedDate", limit: 50 });
  const teamQ = useEntityList("team_member", { filter: { published: true }, sort: "sortOrder", limit: 40 });
  const faqsQ = useEntityList("faq_item", { filter: { published: true }, sort: "sortOrder", limit: 60 });

  const isLoading =
    servicesQ.isLoading || articlesQ.isLoading || teamQ.isLoading || faqsQ.isLoading;

  const matches = useMemo(() => {
    if (!normalized) {
      return { services: [], articles: [], team: [], faqs: [] };
    }
    const includes = (fields) =>
      fields.filter(Boolean).join(" ").toLowerCase().includes(normalized);

    return {
      services: (servicesQ.data ?? []).filter((s) =>
        includes([s.titleEn, s.titleFa, s.summaryEn, s.summaryFa, s.descriptionEn, s.descriptionFa, s.category]),
      ),
      articles: (articlesQ.data ?? []).filter((a) =>
        includes([a.titleEn, a.titleFa, a.excerptEn, a.excerptFa, a.bodyEn, a.bodyFa, a.authorNameEn, a.authorNameFa]),
      ),
      team: (teamQ.data ?? []).filter((m) =>
        includes([m.nameEn, m.nameFa, m.roleEn, m.roleFa, m.bioEn, m.bioFa, m.credentials]),
      ),
      faqs: (faqsQ.data ?? []).filter((f) =>
        includes([f.questionEn, f.questionFa, f.answerEn, f.answerFa]),
      ),
    };
  }, [normalized, servicesQ.data, articlesQ.data, teamQ.data, faqsQ.data]);

  const totalCount =
    matches.services.length +
    matches.articles.length +
    matches.team.length +
    matches.faqs.length;

  const tabCount = (tab) =>
    tab === "all" ? totalCount : matches[tab]?.length ?? 0;

  return (
    <main>
      <SeoHead title={t.searchPage.seoTitle} description={t.searchPage.seoDesc} />

      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.searchPage.headline}
          </h1>

          <div className="relative mt-6">
            <SearchIcon
              className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <label htmlFor="global-site-search" className="sr-only">
              {t.searchPage.placeholder}
            </label>
            <input
              id="global-site-search"
              type="search"
              autoFocus
              value={query}
              onChange={(e) => {
                const next = e.target.value;
                setSearchParams(next ? { q: next } : {}, { replace: true });
              }}
              placeholder={t.searchPage.placeholder}
              className="h-13 w-full rounded-xl border border-input bg-card pe-4 ps-12 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
            />
          </div>

          {normalized && (
            <div role="tablist" className="mt-6 flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "pressable inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
                    )}
                  >
                    <span>{t.searchPage.tabs[tab]}</span>
                    <span className="font-mono tabular-nums opacity-80">
                      {formatNumber(tabCount(tab))}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {!normalized ? (
            <div className="rounded-xl border border-dashed border-border bg-card/60 p-10 text-center">
              <p className="text-base font-medium text-foreground">
                {t.searchPage.promptTitle}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.searchPage.promptBody}
              </p>
            </div>
          ) : isLoading ? (
            <RowsSkeleton count={4} />
          ) : tabCount(activeTab) === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/60 p-10 text-center">
              <p className="text-base font-medium text-foreground">
                {t.searchPage.noResults} “{query}”
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {(activeTab === "all" || activeTab === "services") && matches.services.length > 0 && (
                <div>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {t.searchPage.tabs.services}
                  </h2>
                  <div className="divide-y divide-border border-y border-border">
                    {matches.services.map((s) => (
                      <Link
                        key={s.id || s.slug}
                        to={`/services/${s.slug}`}
                        className="group flex items-center justify-between gap-4 py-5"
                      >
                        <div>
                          <span className="text-xs text-primary">
                            {labelOf(t.categories, s.category)}
                          </span>
                          <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                            {pick(s, "title")}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {pick(s, "summary")}
                          </p>
                        </div>
                        <Arrow className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === "all" || activeTab === "articles") && matches.articles.length > 0 && (
                <div>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {t.searchPage.tabs.articles}
                  </h2>
                  <div className="divide-y divide-border border-y border-border">
                    {matches.articles.map((a) => (
                      <Link
                        key={a.id || a.slug}
                        to={`/insights/${a.slug}`}
                        className="group flex items-center justify-between gap-4 py-5"
                      >
                        <div>
                          <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                            {pick(a, "title")}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {pick(a, "excerpt")}
                          </p>
                        </div>
                        <Arrow className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === "all" || activeTab === "team") && matches.team.length > 0 && (
                <div>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {t.searchPage.tabs.team}
                  </h2>
                  <div className="divide-y divide-border border-y border-border">
                    {matches.team.map((m) => (
                      <Link
                        key={m.id || m.slug}
                        to="/team"
                        className="group flex items-center justify-between gap-4 py-5"
                      >
                        <div>
                          <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                            {pick(m, "name")}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {pick(m, "role")}
                            {m.credentials ? ` · ${m.credentials}` : ""}
                          </p>
                        </div>
                        <Arrow className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === "all" || activeTab === "faqs") && matches.faqs.length > 0 && (
                <div>
                  <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {t.searchPage.tabs.faqs}
                  </h2>
                  <div className="divide-y divide-border border-y border-border">
                    {matches.faqs.map((f, idx) => (
                      <div key={f._id || f.id || idx} className="py-5">
                        <h3 className="text-base font-semibold text-foreground">
                          {pick(f, "question")}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {pick(f, "answer")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
