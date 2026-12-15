import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Calendar, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  CardsSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const PAGE_STEP = 6;

export default function InsightsIndex() {
  const { lang, isRtl, pick, formatDate } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleLimit, setVisibleLimit] = useState(PAGE_STEP);

  const activeCategory = searchParams.get("category") || "all";
  const queryText = searchParams.get("q") || "";

  const categoriesQuery = useEntityList("article_category", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 20,
  });

  const articlesFilter = useMemo(() => {
    const f = { published: true };
    if (activeCategory !== "all") f.categorySlug = activeCategory;
    return f;
  }, [activeCategory]);

  const articlesQuery = useEntityList("article", {
    filter: articlesFilter,
    sort: "-publishedDate",
    limit: 50,
  });

  const categories = useMemo(
    () => categoriesQuery.data ?? [],
    [categoriesQuery.data],
  );
  const categoryNameBySlug = useMemo(() => {
    const map = {};
    for (const c of categories) {
      map[c.slug] = pick(c, "name");
    }
    return map;
  }, [categories, pick]);

  const filteredArticles = useMemo(() => {
    const rows = articlesQuery.data ?? [];
    const q = queryText.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((article) => {
      const hay = [
        article.titleEn,
        article.titleFa,
        article.excerptEn,
        article.excerptFa,
        article.authorNameEn,
        article.authorNameFa,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [articlesQuery.data, queryText]);

  const displayedArticles = filteredArticles.slice(0, visibleLimit);
  const hasMore = filteredArticles.length > visibleLimit;
  const showLeadBanner =
    activeCategory === "all" && !queryText.trim() && displayedArticles.length > 0;
  const leadArticle = showLeadBanner ? displayedArticles[0] : null;
  const listArticles = showLeadBanner ? displayedArticles.slice(1) : displayedArticles;

  const updateParams = (nextCat, nextQ) => {
    const params = {};
    if (nextCat && nextCat !== "all") params.category = nextCat;
    if (nextQ && nextQ.trim()) params.q = nextQ;
    setSearchParams(params, { replace: true });
    setVisibleLimit(PAGE_STEP);
  };

  return (
    <main>
      <SeoHead
        title={t.insightsPage.seoTitle}
        description={t.insightsPage.seoDesc}
      />

      {/* Header + Search + Dynamic Category Bar */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {t.nav.insights}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {t.insightsPage.headline}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {t.insightsPage.lead}
              </p>
            </div>

            <div className="lg:col-span-5">
              <label htmlFor="insights-search" className="sr-only">
                {t.insightsPage.searchPlaceholder}
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  id="insights-search"
                  type="search"
                  value={queryText}
                  onChange={(e) => updateParams(activeCategory, e.target.value)}
                  placeholder={t.insightsPage.searchPlaceholder}
                  className="h-11 w-full rounded-lg border border-input bg-card pe-4 ps-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
                />
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={t.nav.insights}
            className="mt-10 flex flex-wrap gap-2 border-t border-border pt-7"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => updateParams("all", queryText)}
              className={cn(
                "pressable cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                activeCategory === "all"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
              )}
            >
              {t.insightsPage.allCategories}
            </button>
            {categories.map((cat) => {
              const selected = activeCategory === cat.slug;
              return (
                <button
                  key={cat.id || cat.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => updateParams(cat.slug, queryText)}
                  className={cn(
                    "pressable cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
                  )}
                >
                  {pick(cat, "name")}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Briefings Feed */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {articlesQuery.isLoading ? (
            <CardsSkeleton count={4} columns="md:grid-cols-2" />
          ) : articlesQuery.isError ? (
            <ErrorNotice error={articlesQuery.error} onRetry={articlesQuery.refetch} />
          ) : displayedArticles.length === 0 ? (
            <EmptyNotice
              title={t.states.emptyArticles}
              hint={t.states.emptyArticlesHint}
            />
          ) : (
            <div className="space-y-14">
              {/* Featured Lead Briefing */}
              {leadArticle && (
                <Reveal>
                  <Link
                    to={`/insights/${leadArticle.slug}`}
                    className="hover-lift group grid grid-cols-1 overflow-hidden rounded-xl border border-border bg-card lg:grid-cols-12"
                  >
                    <div className="overflow-hidden bg-subtle lg:col-span-7">
                      <img
                        src={managedImage(leadArticle.imageKey, "card1", { width: 1200, format: "webp" }).src}
                        alt={pick(leadArticle, "title")}
                        fetchPriority="high"
                        className="aspect-[16/10] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex flex-col justify-between space-y-5 p-7 sm:p-9 lg:col-span-5">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          {categoryNameBySlug[leadArticle.categorySlug] && (
                            <span className="font-semibold text-primary">
                              {categoryNameBySlug[leadArticle.categorySlug]}
                            </span>
                          )}
                          <span className="text-muted-foreground">
                            {formatDate(leadArticle.publishedDate)}
                          </span>
                        </div>
                        <h2 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                          {pick(leadArticle, "title")}
                        </h2>
                        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {pick(leadArticle, "excerpt")}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                        <span>{pick(leadArticle, "authorName")}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-primary">
                          <span>{t.insightsPage.readArticle}</span>
                          <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )}

              {/* 2-Column Editorial List */}
              {listArticles.length > 0 && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {listArticles.map((article, idx) => (
                    <Reveal key={article.id || article.slug} delayMs={idx * 40}>
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover-lift group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
                      >
                        <div className="overflow-hidden bg-subtle">
                          <img
                            src={managedImage(article.imageKey, "card2", { width: 900, format: "webp" }).src}
                            alt={pick(article, "title")}
                            loading="lazy"
                            className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between space-y-4 p-6 sm:p-7">
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                              {categoryNameBySlug[article.categorySlug] && (
                                <span className="font-semibold text-primary">
                                  {categoryNameBySlug[article.categorySlug]}
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                {formatDate(article.publishedDate)}
                              </span>
                              {article.readingMinutes && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                                  {article.readingMinutes} {t.insightsPage.minRead}
                                </span>
                              )}
                            </div>
                            <h2 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                              {pick(article, "title")}
                            </h2>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {pick(article, "excerpt")}
                            </p>
                          </div>

                          <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                            <span>{pick(article, "authorName")}</span>
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              <span>{t.insightsPage.readArticle}</span>
                              <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}

              {hasMore && (
                <div className="flex justify-center pt-4">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_STEP)}
                    className="pressable inline-flex h-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-6 text-sm font-medium text-foreground hover:bg-subtle"
                  >
                    {t.insightsPage.loadMore}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <ConsultationCtaBand />
    </main>
  );
}
