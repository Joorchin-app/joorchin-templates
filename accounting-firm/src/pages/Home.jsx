import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, Calendar, Clock } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage, labelOf } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import AnimatedFigure from "@/components/firm/AnimatedFigure";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  RowsSkeleton,
  MetricsSkeleton,
  CardsSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const SERVICE_TABS = ["all", "bookkeeping", "tax", "advisory", "audit", "payroll"];

export default function Home() {
  const { lang, isRtl, pick, formatMoney, formatDate } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [activeCategory, setActiveCategory] = useState("all");

  const metricsQuery = useEntityList("firm_metric", {
    filter: { published: true, category: "stat" },
    sort: "sortOrder",
    limit: 4,
  });

  const servicesQuery = useEntityList("service", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 12,
  });

  const testimonialsQuery = useEntityList("testimonial", {
    filter: { published: true, featured: true },
    sort: "sortOrder",
    limit: 3,
  });

  const articlesQuery = useEntityList("article", {
    filter: { published: true },
    sort: "-publishedDate",
    limit: 3,
  });

  const heroImg = managedImage("hero", "hero", { width: 1400, format: "webp" });
  const studioImg = managedImage("aboutStudio", "hero", { width: 1200, format: "webp" });

  const metrics = metricsQuery.data ?? [];
  const testimonials = testimonialsQuery.data ?? [];
  const articles = articlesQuery.data ?? [];

  const filteredServices = useMemo(() => {
    const rows = servicesQuery.data ?? [];
    const subset =
      activeCategory === "all"
        ? rows
        : rows.filter((s) => s.category === activeCategory);
    return subset.slice(0, 6);
  }, [servicesQuery.data, activeCategory]);

  const leadTestimonial = testimonials[0] ?? null;
  const secondaryTestimonials = testimonials.slice(1, 3);
  const leadArticle = articles[0] ?? null;
  const sideArticles = articles.slice(1, 3);

  const orgJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "AccountingService",
      name: t.brand,
      description: t.home.seoDesc,
      availableLanguage: ["English", "Persian"],
      areaServed: "Global",
    }),
    [t.brand, t.home.seoDesc],
  );

  return (
    <main>
      <SeoHead
        title={t.home.seoTitle}
        description={t.home.seoDesc}
        ogImage={heroImg.src}
        jsonLd={orgJsonLd}
      />

      {/* 1. Asymmetric Architectural Split Hero */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-7 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {t.home.eyebrow}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
                {t.home.heroHeadline}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t.home.heroSubtext}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  className="pressable inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-92"
                >
                  <span>{t.primaryCta}</span>
                  <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="pressable inline-flex h-11 items-center justify-center whitespace-nowrap rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground hover:bg-subtle"
                >
                  {t.home.heroSecondaryCta}
                </Link>
              </div>

              <p className="border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
                {t.home.heroCaption}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-border bg-subtle">
                <img
                  src={heroImg.src}
                  alt={t.brandTagline}
                  width={1408}
                  height={768}
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Practice Ledger Metrics Strip */}
      <section
        aria-labelledby="metrics-heading"
        className="border-b border-border bg-card py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="metrics-heading"
              className="text-sm font-semibold uppercase tracking-[0.1em] text-muted-foreground"
            >
              {t.home.metricsHeading}
            </h2>
          </div>

          {metricsQuery.isLoading ? (
            <MetricsSkeleton count={4} />
          ) : metricsQuery.isError ? (
            <ErrorNotice error={metricsQuery.error} onRetry={metricsQuery.refetch} />
          ) : metrics.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.states.emptyMetrics}</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
              {metrics.map((item, idx) => (
                <Reveal key={item.id || idx} delayMs={idx * 45}>
                  <div className="border-t border-border pt-5">
                    <div className="font-heading text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl">
                      <AnimatedFigure value={pick(item, "value")} lang={lang} />
                    </div>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {pick(item, "label")}
                    </p>
                    {pick(item, "context") && (
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {pick(item, "context")}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Interactive Category-Filtered Services Ledger */}
      <section aria-labelledby="services-heading" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-7">
              <h2
                id="services-heading"
                className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                {t.home.servicesHeading}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                {t.home.servicesSub}
              </p>
            </div>
            <div className="lg:col-span-5 lg:justify-self-end">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <span>{t.home.servicesLink}</span>
                <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label={t.nav.services}
            className="mb-8 flex flex-wrap gap-2"
          >
            {SERVICE_TABS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "pressable cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
                  )}
                >
                  {labelOf(t.categories, cat)}
                </button>
              );
            })}
          </div>

          {servicesQuery.isLoading ? (
            <RowsSkeleton count={4} />
          ) : servicesQuery.isError ? (
            <ErrorNotice error={servicesQuery.error} onRetry={servicesQuery.refetch} />
          ) : filteredServices.length === 0 ? (
            <EmptyNotice
              title={t.states.emptyServices}
              hint={t.states.emptyServicesHint}
            />
          ) : (
            <div className="divide-y divide-border border-y border-border">
              {filteredServices.map((service, idx) => (
                <Reveal key={service.id || service.slug} delayMs={idx * 35}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group grid grid-cols-1 items-baseline gap-4 py-7 transition-colors hover:bg-card/70 sm:px-4 md:grid-cols-12"
                  >
                    <div className="md:col-span-4">
                      <span className="text-xs font-medium text-primary">
                        {labelOf(t.categories, service.category)}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                        {pick(service, "title")}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground md:col-span-5">
                      {pick(service, "summary")}
                    </p>

                    <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                      {Number(service.startingPriceUsd) > 0 && (
                        <div className="text-start md:text-end">
                          <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
                            {t.servicesPage.startingFrom}
                          </span>
                          <span className="font-mono text-sm font-medium text-foreground tabular-nums">
                            {formatMoney(service.startingPriceUsd)}
                          </span>
                        </div>
                      )}
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                        <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Why Choose Us — Sticky Narrative + Architectural Photo + 4 Governance Pillars */}
      <section
        aria-labelledby="why-heading"
        className="border-y border-border py-20 sm:py-28"
        style={{ backgroundColor: "var(--surface-tint)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
              <h2
                id="why-heading"
                className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
              >
                {t.home.whyHeading}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.home.whyLead}
              </p>
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <img
                  src={studioImg.src}
                  alt={t.about.headline}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>

            <div className="divide-y divide-border border-t border-border lg:col-span-7">
              {t.home.pillars.map((pillar, idx) => (
                <Reveal key={pillar.title} delayMs={idx * 45}>
                  <div className="py-8 first:pt-7">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Client Outcomes (Pull-Quote + Companion Stories) */}
      <section aria-labelledby="testimonials-heading" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="testimonials-heading"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {t.home.testimonialsHeading}
            </h2>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>{t.home.testimonialsLink}</span>
              <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          {testimonialsQuery.isLoading ? (
            <CardsSkeleton count={3} />
          ) : testimonialsQuery.isError ? (
            <ErrorNotice
              error={testimonialsQuery.error}
              onRetry={testimonialsQuery.refetch}
            />
          ) : !leadTestimonial ? (
            <EmptyNotice
              title={t.states.emptyTestimonials}
              hint={t.states.emptyTestimonialsHint}
            />
          ) : (
            <div className="space-y-8">
              <Reveal>
                <article className="grid grid-cols-1 gap-8 rounded-xl border border-border bg-card p-8 sm:p-10 lg:grid-cols-12 lg:p-12">
                  <div className="space-y-6 lg:col-span-8">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {labelOf(t.industries, leadTestimonial.industry)}
                    </span>
                    <blockquote className="font-heading text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
                      “{pick(leadTestimonial, "quote")}”
                    </blockquote>
                    <div className="text-sm">
                      <p className="font-semibold text-foreground">
                        {pick(leadTestimonial, "clientName")}
                      </p>
                      <p className="text-muted-foreground">
                        {pick(leadTestimonial, "role")}, {pick(leadTestimonial, "company")}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col justify-between border-t border-border pt-6 lg:col-span-4 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
                    <div className="space-y-2">
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {t.testimonialsPage.resultLabel}
                      </span>
                      <p className="font-heading text-2xl font-semibold text-primary tabular-nums">
                        {pick(leadTestimonial, "outcomeMetric")}
                      </p>
                      {pick(leadTestimonial, "caseResult") && (
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {pick(leadTestimonial, "caseResult")}
                        </p>
                      )}
                    </div>
                    {leadTestimonial.serviceSlug && (
                      <Link
                        to={`/services/${leadTestimonial.serviceSlug}`}
                        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
                      >
                        <span>{t.servicesPage.viewDetails}</span>
                        <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>

              {secondaryTestimonials.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {secondaryTestimonials.map((item, idx) => (
                    <Reveal key={item.id || idx} delayMs={(idx + 1) * 45}>
                      <article className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-7">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs font-medium text-muted-foreground">
                              {labelOf(t.industries, item.industry)}
                            </span>
                            {pick(item, "outcomeMetric") && (
                              <span
                                className="rounded-md px-2.5 py-1 text-xs font-medium tabular-nums"
                                style={{
                                  backgroundColor: "var(--brand-soft)",
                                  color: "var(--brand-soft-ink)",
                                }}
                              >
                                {pick(item, "outcomeMetric")}
                              </span>
                            )}
                          </div>
                          <blockquote className="text-base leading-relaxed text-foreground">
                            “{pick(item, "quote")}”
                          </blockquote>
                        </div>
                        <div className="mt-6 border-t border-border pt-4 text-sm">
                          <p className="font-semibold text-foreground">
                            {pick(item, "clientName")}
                          </p>
                          <p className="text-muted-foreground">
                            {pick(item, "role")}, {pick(item, "company")}
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 6. Recent Financial Briefings — Asymmetric Lead + Typographic Stack */}
      <section
        aria-labelledby="insights-heading"
        className="border-t border-border bg-card py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="insights-heading"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              {t.home.insightsHeading}
            </h2>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>{t.home.insightsLink}</span>
              <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          {articlesQuery.isLoading ? (
            <CardsSkeleton count={3} />
          ) : articlesQuery.isError ? (
            <ErrorNotice error={articlesQuery.error} onRetry={articlesQuery.refetch} />
          ) : !leadArticle ? (
            <EmptyNotice
              title={t.states.emptyArticles}
              hint={t.states.emptyArticlesHint}
            />
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <Link
                  to={`/insights/${leadArticle.slug}`}
                  className="hover-lift group block overflow-hidden rounded-xl border border-border bg-background"
                >
                  <div className="overflow-hidden bg-subtle">
                    <img
                      src={managedImage(leadArticle.imageKey, "card1", { width: 1100, format: "webp" }).src}
                      alt={pick(leadArticle, "title")}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-3 p-7">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        {formatDate(leadArticle.publishedDate)}
                      </span>
                      {leadArticle.readingMinutes && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                          {leadArticle.readingMinutes} {t.insightsPage.minRead}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {pick(leadArticle, "title")}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pick(leadArticle, "excerpt")}
                    </p>
                  </div>
                </Link>
              </Reveal>

              <div className="flex flex-col justify-between divide-y divide-border border-y border-border lg:col-span-5">
                {sideArticles.map((article, idx) => (
                  <Reveal key={article.id || article.slug} delayMs={(idx + 1) * 50}>
                    <Link
                      to={`/insights/${article.slug}`}
                      className="group flex flex-col gap-3 py-7 first:pt-6 last:pb-6"
                    >
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{formatDate(article.publishedDate)}</span>
                        {article.readingMinutes && (
                          <span>
                            {article.readingMinutes} {t.insightsPage.minRead}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                        {pick(article, "title")}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {pick(article, "excerpt")}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                        <span>{t.insightsPage.readArticle}</span>
                        <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Consultation CTA Band */}
      <ConsultationCtaBand
        secondaryTo="/faq"
        secondaryLabel={t.nav.faq}
      />
    </main>
  );
}
