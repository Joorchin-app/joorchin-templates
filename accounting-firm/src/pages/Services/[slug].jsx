import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Users,
} from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage, labelOf } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  ProseSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const { lang, isRtl, pick, pickList, formatMoney } = useSite();
  const t = useCopy(lang);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const [openFaqId, setOpenFaqId] = useState(null);

  const serviceQuery = useEntityList("service", {
    filter: { slug, published: true },
    limit: 1,
  });

  const relatedQuery = useEntityList("service", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 6,
  });

  const storyQuery = useEntityList("testimonial", {
    filter: { serviceSlug: slug, published: true },
    sort: "sortOrder",
    limit: 2,
  });

  const faqQuery = useEntityList("faq_item", {
    filter: { serviceSlug: slug, published: true },
    sort: "sortOrder",
    limit: 6,
  });

  const service = (serviceQuery.data ?? [])[0] ?? null;
  const relatedServices = useMemo(
    () => (relatedQuery.data ?? []).filter((s) => s.slug !== slug).slice(0, 3),
    [relatedQuery.data, slug],
  );
  const stories = storyQuery.data ?? [];
  const faqs = faqQuery.data ?? [];

  const title = service ? pick(service, "title") : t.servicesPage.seoTitle;
  const summary = service ? pick(service, "summary") : t.servicesPage.seoDesc;
  const heroImg = managedImage(service?.imageKey, "card0", { width: 1300, format: "webp" });

  const serviceJsonLd = useMemo(() => {
    if (!service) return null;
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: pick(service, "title"),
      description: pick(service, "summary"),
      provider: {
        "@type": "AccountingService",
        name: t.brand,
      },
    };
  }, [service, pick, t.brand]);

  if (serviceQuery.isLoading) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <ProseSkeleton />
      </main>
    );
  }

  if (serviceQuery.isError) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorNotice error={serviceQuery.error} onRetry={serviceQuery.refetch} />
      </main>
    );
  }

  if (!service) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <SeoHead title={t.notFound.seoTitle} description={t.notFound.body} />
        <EmptyNotice
          title={t.notFound.headline}
          hint={t.notFound.body}
          action={
            <Link
              to="/services"
              className="pressable inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
            >
              <BackArrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.servicesPage.backToServices}</span>
            </Link>
          }
        />
      </main>
    );
  }

  const deliverables = pickList(service, "deliverables");
  const benefits = pickList(service, "benefits");
  const paragraphs = String(pick(service, "description") || "")
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main>
      <SeoHead
        title={`${title} | ${t.brand}`}
        description={summary}
        ogImage={heroImg.src}
        jsonLd={serviceJsonLd}
      />

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <BackArrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>{t.servicesPage.backToServices}</span>
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Primary 8-column dossier narrative */}
            <div className="space-y-10 lg:col-span-8">
              <div className="space-y-4">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {labelOf(t.categories, service.category)}
                </span>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {title}
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {summary}
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-subtle">
                <img
                  src={heroImg.src}
                  alt={title}
                  fetchPriority="high"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              {paragraphs.length > 0 && (
                <div className="editorial-prose max-w-none space-y-4">
                  {paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              )}

              {/* Deliverables & Outcomes */}
              <div className="grid grid-cols-1 gap-8 border-t border-border pt-10 md:grid-cols-2">
                {deliverables.length > 0 && (
                  <Reveal>
                    <div className="space-y-4">
                      <h2 className="text-xl font-semibold text-foreground">
                        {t.servicesPage.deliverablesLabel}
                      </h2>
                      <ul className="space-y-3">
                        {deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )}

                {benefits.length > 0 && (
                  <Reveal delayMs={50}>
                    <div className="space-y-4">
                      <h2 className="text-xl font-semibold text-foreground">
                        {t.servicesPage.benefitsLabel}
                      </h2>
                      <ul className="space-y-3">
                        {benefits.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                )}
              </div>

              {/* Client Outcome linked to this service */}
              {stories.length > 0 && (
                <Reveal>
                  <div className="space-y-5 border-t border-border pt-10">
                    <h2 className="text-xl font-semibold text-foreground">
                      {t.servicesPage.relatedStory}
                    </h2>
                    {stories.map((story, idx) => (
                      <article
                        key={story._id || story.id || idx}
                        className="rounded-xl border border-border bg-card p-7"
                      >
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            {labelOf(t.industries, story.industry)}
                          </span>
                          {pick(story, "outcomeMetric") && (
                            <span
                              className="rounded-md px-2.5 py-1 text-xs font-medium tabular-nums"
                              style={{
                                backgroundColor: "var(--brand-soft)",
                                color: "var(--brand-soft-ink)",
                              }}
                            >
                              {pick(story, "outcomeMetric")}
                            </span>
                          )}
                        </div>
                        <blockquote className="text-base leading-relaxed text-foreground">
                          “{pick(story, "quote")}”
                        </blockquote>
                        <p className="mt-4 text-sm font-medium text-muted-foreground">
                          {pick(story, "clientName")} · {pick(story, "company")}
                        </p>
                      </article>
                    ))}
                  </div>
                </Reveal>
              )}

              {/* Practice-specific FAQs */}
              {faqs.length > 0 && (
                <Reveal>
                  <div className="space-y-5 border-t border-border pt-10">
                    <h2 className="text-xl font-semibold text-foreground">
                      {t.servicesPage.relatedFaqs}
                    </h2>
                    <div className="divide-y divide-border border-y border-border">
                      {faqs.map((item, idx) => {
                        const key = String(item._id || item.id || idx);
                        const isOpen = openFaqId === key;
                        return (
                          <div key={key}>
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaqId(isOpen ? null : key)}
                              className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-start text-base font-medium text-foreground transition-colors hover:text-primary"
                            >
                              <span>{pick(item, "question")}</span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                                  isOpen && "rotate-180",
                                )}
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                            </button>
                            {isOpen && (
                              <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                                {pick(item, "answer")}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sticky 4-column Scope & Consultation Summary Rail */}
            <aside className="lg:sticky lg:top-24 lg:col-span-4">
              <div className="space-y-6 rounded-xl border border-border bg-card p-7">
                {Number(service.startingPriceUsd) > 0 && (
                  <div className="border-b border-border pb-5">
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {t.servicesPage.startingFrom}
                    </span>
                    <div className="mt-1 font-mono text-2xl font-semibold text-foreground tabular-nums">
                      {formatMoney(service.startingPriceUsd)}
                    </div>
                  </div>
                )}

                <dl className="space-y-4 text-sm">
                  {pick(service, "idealFor") && (
                    <div className="flex items-start gap-3">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-muted-foreground">
                          {t.servicesPage.idealForLabel}
                        </dt>
                        <dd className="mt-0.5 font-medium text-foreground">
                          {pick(service, "idealFor")}
                        </dd>
                      </div>
                    </div>
                  )}

                  {pick(service, "turnaround") && (
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-muted-foreground">
                          {t.servicesPage.cadenceLabel}
                        </dt>
                        <dd className="mt-0.5 font-medium text-foreground">
                          {pick(service, "turnaround")}
                        </dd>
                      </div>
                    </div>
                  )}
                </dl>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.slug)}`}
                  className="pressable inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-92"
                >
                  <span>{t.servicesPage.requestThisService}</span>
                  <ForwardArrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {t.home.heroCaption}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Complementary Practices */}
      {relatedServices.length > 0 && (
        <section className="border-t border-border bg-card py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
              {t.servicesPage.relatedServices}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id || rel.slug}
                  to={`/services/${rel.slug}`}
                  className="hover-lift group rounded-xl border border-border bg-background p-6"
                >
                  <span className="text-xs font-medium text-primary">
                    {labelOf(t.categories, rel.category)}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {pick(rel, "title")}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pick(rel, "summary")}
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
