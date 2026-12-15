import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import AnimatedFigure from "@/components/firm/AnimatedFigure";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  MetricsSkeleton,
  CardsSkeleton,
} from "@/components/firm/DataStates";

export default function About() {
  const { lang, isRtl, pick } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const metricsQuery = useEntityList("firm_metric", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 12,
  });

  const teamQuery = useEntityList("team_member", {
    filter: { published: true, featured: true },
    sort: "sortOrder",
    limit: 4,
  });

  const allMetrics = metricsQuery.data ?? [];
  const stats = allMetrics.filter((m) => m.category === "stat");
  const credentials = allMetrics.filter((m) => m.category === "credential");
  const team = teamQuery.data ?? [];

  const studioImg = managedImage("aboutStudio", "hero", { width: 1440, format: "webp" });

  return (
    <main>
      <SeoHead title={t.about.seoTitle} description={t.about.seoDesc} ogImage={studioImg.src} />

      {/* Editorial Opening + Panoramic Horizon Frame */}
      <section className="border-b border-border py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {t.about.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {t.about.headline}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t.about.lead}
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-xl border border-border bg-subtle">
            <img
              src={studioImg.src}
              alt={t.brand}
              fetchPriority="high"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>

          {/* Open Two-Column Mission & Vision Folio */}
          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-border pt-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <div className="space-y-3">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {t.about.missionTitle}
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {t.about.missionBody}
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={60}>
              <div className="space-y-3">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {t.about.visionTitle}
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {t.about.visionBody}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operating Principles — Clean Hairline Rows */}
      <section className="bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.about.valuesHeading}
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {t.about.values.map((val, idx) => (
              <Reveal key={val.title} delayMs={idx * 45}>
                <div className="border-t border-border pt-6">
                  <h3 className="text-xl font-semibold text-foreground">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-muted-foreground">
                    {val.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Practice Milestones & Credentials */}
      <section
        className="border-y border-border py-20 sm:py-24"
        style={{ backgroundColor: "var(--surface-tint)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.about.credentialsHeading}
          </h2>

          {metricsQuery.isLoading ? (
            <MetricsSkeleton count={4} />
          ) : metricsQuery.isError ? (
            <ErrorNotice error={metricsQuery.error} onRetry={metricsQuery.refetch} />
          ) : allMetrics.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.states.emptyMetrics}</p>
          ) : (
            <div className="space-y-12">
              {stats.length > 0 && (
                <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                  {stats.map((m, idx) => (
                    <Reveal key={m.id || idx} delayMs={idx * 40}>
                      <div className="border-t border-border pt-5">
                        <div className="font-heading text-3xl font-semibold text-foreground tabular-nums sm:text-4xl">
                          <AnimatedFigure value={pick(m, "value")} lang={lang} />
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground">
                          {pick(m, "label")}
                        </p>
                        {pick(m, "context") && (
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {pick(m, "context")}
                          </p>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}

              {credentials.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {credentials.map((cred, idx) => (
                    <Reveal key={cred.id || idx} delayMs={idx * 40}>
                      <div className="rounded-xl border border-border bg-card p-5">
                        <div className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                          {pick(cred, "value")}
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground">
                          {pick(cred, "label")}
                        </p>
                        {pick(cred, "context") && (
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {pick(cred, "context")}
                          </p>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {t.about.teamHeading}
            </h2>
            <Link
              to="/team"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>{t.about.teamLink}</span>
              <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          {teamQuery.isLoading ? (
            <CardsSkeleton count={4} columns="sm:grid-cols-2 lg:grid-cols-4" />
          ) : teamQuery.isError ? (
            <ErrorNotice error={teamQuery.error} onRetry={teamQuery.refetch} />
          ) : team.length === 0 ? (
            <EmptyNotice
              title={t.states.emptyTeam}
              hint={t.states.emptyTeamHint}
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, idx) => (
                <Reveal key={member.id || member.slug} delayMs={idx * 45}>
                  <article className="space-y-4">
                    <div className="overflow-hidden rounded-xl border border-border bg-subtle">
                      <img
                        src={managedImage(member.imageKey, "teamTara", { width: 700, format: "webp" }).src}
                        alt={pick(member, "name")}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {pick(member, "name")}
                      </h3>
                      <p className="text-sm text-primary">
                        {pick(member, "role")}
                      </p>
                      {member.credentials && (
                        <p className="mt-1 font-mono text-xs text-muted-foreground">
                          {member.credentials}
                        </p>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4-Stage Engagement Methodology */}
      <section className="border-t border-border bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.about.processHeading}
          </h2>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {t.about.steps.map((step, idx) => (
              <Reveal key={step.title} as="li" delayMs={idx * 50}>
                <div className="h-full border-t-2 border-primary/70 pt-5">
                  <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
                    {lang === "fa" ? `گام ${idx + 1}` : `Stage ${idx + 1}`}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ConsultationCtaBand secondaryTo="/services" secondaryLabel={t.nav.services} />
    </main>
  );
}
