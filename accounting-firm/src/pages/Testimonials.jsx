import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { labelOf } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  RowsSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const INDUSTRIES = [
  "all",
  "technology",
  "manufacturing",
  "healthcare",
  "hospitality",
  "professional",
  "family_office",
];

export default function Testimonials() {
  const { lang, isRtl, pick } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [industry, setIndustry] = useState("all");

  const query = useEntityList("testimonial", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 50,
  });

  const filtered = useMemo(() => {
    const rows = query.data ?? [];
    if (industry === "all") return rows;
    return rows.filter((item) => item.industry === industry);
  }, [query.data, industry]);

  return (
    <main>
      <SeoHead
        title={t.testimonialsPage.seoTitle}
        description={t.testimonialsPage.seoDesc}
      />

      {/* Editorial Header + Industry Filter */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {t.nav.testimonials}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {t.testimonialsPage.headline}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t.testimonialsPage.lead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.nav.testimonials}
            className="mt-10 flex flex-wrap gap-2 border-t border-border pt-7"
          >
            {INDUSTRIES.map((ind) => {
              const selected = industry === ind;
              return (
                <button
                  key={ind}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setIndustry(ind)}
                  className={cn(
                    "pressable cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
                  )}
                >
                  {labelOf(t.industries, ind)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Structured Challenge -> Result Case Ledger */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {query.isLoading ? (
            <RowsSkeleton count={4} />
          ) : query.isError ? (
            <ErrorNotice error={query.error} onRetry={query.refetch} />
          ) : filtered.length === 0 ? (
            <EmptyNotice
              title={t.states.emptyTestimonials}
              hint={t.states.emptyTestimonialsHint}
            />
          ) : (
            <div className="space-y-8">
              {filtered.map((story, idx) => (
                <Reveal key={story.id || idx} delayMs={idx * 45}>
                  <article className="overflow-hidden rounded-xl border border-border bg-card">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Left quote & client identity */}
                      <div className="flex flex-col justify-between space-y-6 p-7 sm:p-9 lg:col-span-7">
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                              {labelOf(t.industries, story.industry)}
                            </span>
                            {pick(story, "outcomeMetric") && (
                              <span
                                className="rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums"
                                style={{
                                  backgroundColor: "var(--brand-soft)",
                                  color: "var(--brand-soft-ink)",
                                }}
                              >
                                {pick(story, "outcomeMetric")}
                              </span>
                            )}
                          </div>
                          <blockquote className="font-heading text-xl font-medium leading-snug text-foreground sm:text-2xl">
                            “{pick(story, "quote")}”
                          </blockquote>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-sm">
                          <div>
                            <p className="font-semibold text-foreground">
                              {pick(story, "clientName")}
                            </p>
                            <p className="text-muted-foreground">
                              {pick(story, "role")}, {pick(story, "company")}
                            </p>
                          </div>
                          {story.serviceSlug && (
                            <Link
                              to={`/services/${story.serviceSlug}`}
                              className="inline-flex items-center gap-1.5 font-medium text-primary underline-offset-4 hover:underline"
                            >
                              <span>{t.servicesPage.viewDetails}</span>
                              <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      </div>

                      {/* Right structured Challenge & Result breakdown */}
                      <div
                        className="flex flex-col justify-center space-y-5 border-t border-border p-7 sm:p-9 lg:col-span-5 lg:border-s lg:border-t-0"
                        style={{ backgroundColor: "var(--surface-tint)" }}
                      >
                        {pick(story, "caseChallenge") && (
                          <div>
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                              {t.testimonialsPage.challengeLabel}
                            </h2>
                            <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                              {pick(story, "caseChallenge")}
                            </p>
                          </div>
                        )}
                        {pick(story, "caseResult") && (
                          <div className="border-t border-border pt-5">
                            <h2 className="text-xs font-semibold uppercase tracking-wider text-primary">
                              {t.testimonialsPage.resultLabel}
                            </h2>
                            <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                              {pick(story, "caseResult")}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {t.testimonialsPage.confidentialityNote}
          </p>
        </div>
      </section>

      <ConsultationCtaBand secondaryTo="/services" secondaryLabel={t.nav.services} />
    </main>
  );
}
