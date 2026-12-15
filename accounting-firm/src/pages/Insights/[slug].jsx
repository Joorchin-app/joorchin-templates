import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage, parseEditorialBody } from "@/site/prose";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  ProseSkeleton,
} from "@/components/firm/DataStates";

export default function InsightDetail() {
  const { slug = "" } = useParams();
  const { lang, isRtl, pick, formatDate } = useSite();
  const t = useCopy(lang);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const articleQuery = useEntityList("article", {
    filter: { slug, published: true },
    limit: 1,
  });

  const categoriesQuery = useEntityList("article_category", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 20,
  });

  const recentQuery = useEntityList("article", {
    filter: { published: true },
    sort: "-publishedDate",
    limit: 5,
  });

  const article = (articleQuery.data ?? [])[0] ?? null;
  const categories = categoriesQuery.data ?? [];
  const categoryObj = categories.find((c) => c.slug === article?.categorySlug);

  const relatedArticles = useMemo(
    () => (recentQuery.data ?? []).filter((a) => a.slug !== slug).slice(0, 3),
    [recentQuery.data, slug],
  );

  const parsed = useMemo(
    () => parseEditorialBody(article ? pick(article, "body") : ""),
    [article, pick],
  );

  const coverImg = managedImage(article?.imageKey, "card1", { width: 1300, format: "webp" });

  const articleJsonLd = useMemo(() => {
    if (!article) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: pick(article, "title"),
      description: pick(article, "excerpt"),
      datePublished: article.publishedDate,
      author: {
        "@type": "Person",
        name: pick(article, "authorName"),
      },
      publisher: {
        "@type": "Organization",
        name: t.brand,
      },
    };
  }, [article, pick, t.brand]);

  if (articleQuery.isLoading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <ProseSkeleton />
      </main>
    );
  }

  if (articleQuery.isError) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorNotice error={articleQuery.error} onRetry={articleQuery.refetch} />
      </main>
    );
  }

  if (!article) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <SeoHead title={t.notFound.seoTitle} description={t.notFound.body} />
        <EmptyNotice
          title={t.notFound.headline}
          hint={t.notFound.body}
          action={
            <Link
              to="/insights"
              className="pressable inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              <BackArrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.insightsPage.backToInsights}</span>
            </Link>
          }
        />
      </main>
    );
  }

  const title = pick(article, "title");
  const excerpt = pick(article, "excerpt");

  return (
    <main>
      <SeoHead
        title={`${title} | ${t.brand}`}
        description={excerpt}
        ogImage={coverImg.src}
        ogType="article"
        jsonLd={articleJsonLd}
      />

      <article className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/insights"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <BackArrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{t.insightsPage.backToInsights}</span>
          </Link>

          {/* Editorial Title Block */}
          <header className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              {categoryObj && (
                <Link
                  to={`/insights?category=${encodeURIComponent(categoryObj.slug)}`}
                  className="font-semibold uppercase tracking-[0.12em] text-primary hover:underline"
                >
                  {pick(categoryObj, "name")}
                </Link>
              )}
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {formatDate(article.publishedDate)}
              </span>
              {article.readingMinutes && (
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {article.readingMinutes} {t.insightsPage.minRead}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {excerpt}
            </p>

            <div className="border-t border-border pt-4 text-sm">
              <span className="font-semibold text-foreground">
                {pick(article, "authorName")}
              </span>
              {pick(article, "authorRole") && (
                <span className="text-muted-foreground">
                  {" · "}
                  {pick(article, "authorRole")}
                </span>
              )}
            </div>
          </header>

          {/* Cover Photography */}
          <div className="my-10 overflow-hidden rounded-xl border border-border bg-subtle">
            <img
              src={coverImg.src}
              alt={title}
              fetchPriority="high"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>

          {/* Reading Body + Sticky Table of Contents */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {parsed.toc.length > 0 && (
              <aside className="lg:sticky lg:top-24 lg:col-span-3">
                <nav aria-label={t.insightsPage.tocTitle} className="space-y-3 border-s border-border ps-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.insightsPage.tocTitle}
                  </p>
                  <ul className="space-y-2.5 text-sm">
                    {parsed.toc.map((entry) => (
                      <li key={entry.id}>
                        <a
                          href={`#${entry.id}`}
                          className="block text-muted-foreground transition-colors hover:text-primary"
                        >
                          {entry.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            )}

            <div className={parsed.toc.length > 0 ? "lg:col-span-9" : "lg:col-span-8"}>
              <div className="editorial-prose">
                {parsed.blocks.map((block, idx) => {
                  if (block.type === "heading") {
                    return (
                      <h2 key={block.id} id={block.id} className="scroll-mt-24">
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.type === "list") {
                    return (
                      <ul key={idx}>
                        {block.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={idx}>{block.text}</p>;
                })}
              </div>

              <div className="mt-12 max-w-[68ch] rounded-xl border border-border bg-card p-5 text-xs leading-relaxed text-muted-foreground">
                {t.insightsPage.disclaimer}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Continue Reading */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
              {t.insightsPage.relatedHeading}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id || item.slug}
                  to={`/insights/${item.slug}`}
                  className="hover-lift group rounded-xl border border-border bg-background p-6"
                >
                  <p className="text-xs text-muted-foreground">
                    {formatDate(item.publishedDate)}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {pick(item, "title")}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pick(item, "excerpt")}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationCtaBand />
    </main>
  );
}
