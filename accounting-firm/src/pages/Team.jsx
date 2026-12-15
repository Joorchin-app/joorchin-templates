import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, GraduationCap, Languages, Award } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage, labelOf } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  CardsSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const SPECIALTIES = ["all", "leadership", "tax", "bookkeeping", "advisory", "audit"];

export default function Team() {
  const { lang, isRtl, pick, formatNumber } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [specialty, setSpecialty] = useState("all");
  const [activeMember, setActiveMember] = useState(null);

  const teamQuery = useEntityList("team_member", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 40,
  });

  const filteredMembers = useMemo(() => {
    const rows = teamQuery.data ?? [];
    if (specialty === "all") return rows;
    return rows.filter((m) => m.specialty === specialty);
  }, [teamQuery.data, specialty]);

  return (
    <main>
      <SeoHead title={t.teamPage.seoTitle} description={t.teamPage.seoDesc} />

      {/* Header + Specialty Tabs */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              {t.nav.team}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {t.teamPage.headline}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {t.teamPage.lead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.nav.team}
            className="mt-10 flex flex-wrap gap-2 border-t border-border pt-7"
          >
            {SPECIALTIES.map((spec) => {
              const selected = specialty === spec;
              return (
                <button
                  key={spec}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSpecialty(spec)}
                  className={cn(
                    "pressable cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
                  )}
                >
                  {labelOf(t.specialties, spec)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2-Column Editorial Partner Dossiers */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {teamQuery.isLoading ? (
            <CardsSkeleton count={4} columns="lg:grid-cols-2" />
          ) : teamQuery.isError ? (
            <ErrorNotice error={teamQuery.error} onRetry={teamQuery.refetch} />
          ) : filteredMembers.length === 0 ? (
            <EmptyNotice
              title={t.states.emptyTeam}
              hint={t.states.emptyTeamHint}
            />
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {filteredMembers.map((member, idx) => {
                const portrait = managedImage(member.imageKey, "teamTara", {
                  width: 720,
                  format: "webp",
                });
                const name = pick(member, "name");
                const bio = String(pick(member, "bio") || "");
                const previewBio =
                  bio.length > 200 ? `${bio.slice(0, 197).trim()}...` : bio;

                return (
                  <Reveal key={member.id || member.slug} delayMs={idx * 45}>
                    <article className="grid h-full grid-cols-1 gap-6 rounded-xl border border-border bg-card p-6 sm:grid-cols-12 sm:p-7">
                      <div className="sm:col-span-5">
                        <div className="overflow-hidden rounded-lg border border-border bg-subtle">
                          <img
                            src={portrait.src}
                            alt={name}
                            loading="lazy"
                            className="aspect-[4/5] w-full object-cover object-top"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col justify-between space-y-5 sm:col-span-7">
                        <div className="space-y-3">
                          <div>
                            <span className="text-xs font-medium text-primary">
                              {labelOf(t.specialties, member.specialty)}
                            </span>
                            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                              {name}
                            </h2>
                            <p className="text-sm font-medium text-muted-foreground">
                              {pick(member, "role")}
                            </p>
                          </div>

                          {member.credentials && (
                            <p className="font-mono text-xs text-foreground">
                              {member.credentials}
                              {Number(member.experienceYears) > 0
                                ? ` · ${formatNumber(member.experienceYears)} ${t.teamPage.experienceLabel}`
                                : ""}
                            </p>
                          )}

                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {previewBio}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
                          <button
                            type="button"
                            onClick={() => setActiveMember(member)}
                            className="pressable cursor-pointer rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-subtle"
                          >
                            {t.teamPage.readBio}
                          </button>
                          <Link
                            to={`/contact?advisor=${encodeURIComponent(member.slug || name)}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 hover:underline"
                          >
                            <span>{t.teamPage.consultWith} {name.split(" ")[0]}</span>
                            <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Standards Band */}
      <section
        className="border-t border-border py-16 sm:py-20"
        style={{ backgroundColor: "var(--surface-tint)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.teamPage.standardsTitle}
              </h2>
            </div>
            <p className="text-base leading-relaxed text-muted-foreground lg:col-span-7">
              {t.teamPage.standardsBody}
            </p>
          </div>
        </div>
      </section>

      <ConsultationCtaBand secondaryTo="/about" secondaryLabel={t.nav.about} />

      {/* Advisor Full Profile Modal (Radix Dialog) */}
      <Dialog
        open={Boolean(activeMember)}
        onOpenChange={(open) => {
          if (!open) setActiveMember(null);
        }}
      >
        <DialogContent className="max-w-2xl border-border bg-card text-foreground">
          {activeMember && (
            <div dir={isRtl ? "rtl" : "ltr"} className="space-y-6">
              <DialogHeader className="text-start">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {labelOf(t.specialties, activeMember.specialty)}
                </p>
                <DialogTitle className="text-2xl font-semibold text-foreground">
                  {pick(activeMember, "name")}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {pick(activeMember, "role")}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <img
                    src={managedImage(activeMember.imageKey, "teamTara", { width: 560, format: "webp" }).src}
                    alt={pick(activeMember, "name")}
                    className="aspect-[4/5] w-full rounded-lg border border-border object-cover object-top"
                  />
                </div>
                <div className="space-y-4 sm:col-span-8">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pick(activeMember, "bio")}
                  </p>
                  <dl className="space-y-2.5 border-t border-border pt-4 text-xs">
                    {activeMember.credentials && (
                      <div className="flex items-start gap-2.5">
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                        <dd className="font-mono text-foreground">{activeMember.credentials}</dd>
                      </div>
                    )}
                    {pick(activeMember, "education") && (
                      <div className="flex items-start gap-2.5">
                        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <dt className="text-muted-foreground">{t.teamPage.educationLabel}</dt>
                          <dd className="text-foreground">{pick(activeMember, "education")}</dd>
                        </div>
                      </div>
                    )}
                    {pick(activeMember, "languages") && (
                      <div className="flex items-start gap-2.5">
                        <Languages className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
                        <div>
                          <dt className="text-muted-foreground">{t.teamPage.languagesLabel}</dt>
                          <dd className="text-foreground">{pick(activeMember, "languages")}</dd>
                        </div>
                      </div>
                    )}
                  </dl>
                </div>
              </div>

              <div className="flex justify-end border-t border-border pt-4">
                <Link
                  to={`/contact?advisor=${encodeURIComponent(activeMember.slug || pick(activeMember, "name"))}`}
                  onClick={() => setActiveMember(null)}
                  className="pressable inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-92"
                >
                  <span>
                    {t.teamPage.consultWith} {pick(activeMember, "name").split(" ")[0]}
                  </span>
                  <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
