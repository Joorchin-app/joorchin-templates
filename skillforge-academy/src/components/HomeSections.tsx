import { ArrowRight, Award, Compass, GraduationCap, Hammer, MessageCircle, Quote, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/utils/cn";
import { useT } from "@/lib/i18n";
import { Avatar, Button, Chip, Container, GuaranteeBadge, SectionHeading, Stars } from "@/components/ui";

/* ---------------- Stats strip ---------------- */
export function StatsStrip() {
  const { t } = useT();
  const STATS = [
    { value: t("home.stat.vStudents"), label: t("home.stat.students") },
    { value: t("home.stat.vRating"), label: t("home.stat.rating") },
    { value: t("home.stat.vHours"), label: t("home.stat.hours") },
    { value: t("home.stat.vCompletion"), label: t("home.stat.completion") },
  ];
  return (
    <Container className="relative z-10 -mt-6 pb-4">
      <div className="grid grid-cols-2 divide-ink-100 rounded-3xl border-2 border-ink-100 bg-white shadow-card md:grid-cols-4 md:divide-x-2">
        {STATS.map((s) => (
          <div key={s.label} className="flex min-w-0 flex-col items-center px-4 py-6 text-center">
            <span className="tabular text-3xl font-extrabold text-brand-600 md:text-4xl">{s.value}</span>
            <span className="mt-1 text-sm font-semibold text-ink-500">{s.label}</span>
          </div>
        ))}
      </div>
    </Container>
  );
}

/* ---------------- How it works ---------------- */
const STEPS = [
  { k: "s1", icon: Compass },
  { k: "s2", icon: Hammer },
  { k: "s3", icon: GraduationCap },
];

export function HowItWorks() {
  const { t, n } = useT();
  return (
    <section id="how" className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow={t("home.how.eyebrow")} title={t("home.how.title")} subtitle={t("home.how.subtitle")} />
        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-4 border-dashed border-brand-200 md:block" aria-hidden="true" />
          {STEPS.map((s) => (
            <div key={s.k} className="relative rounded-3xl border-2 border-ink-100 bg-cream p-7 text-center shadow-card">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-brand-500 text-ink-900 shadow-[0_5px_0_0_var(--color-brand-700)]">
                <s.icon size={34} />
                <span className="tabular absolute -end-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-sun-300 text-sm font-extrabold text-ink-900 ring-4 ring-white">{n(Number(s.k.slice(1)), { minimumIntegerDigits: 2 })}</span>
              </div>
              <h3 className="mt-6 text-xl font-extrabold text-ink-900">{t(`home.how.${s.k}t`)}</h3>
              <p className="mt-2 leading-relaxed text-ink-500">{t(`home.how.${s.k}d`)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Why SkillForge ---------------- */
const FEATURES = [
  { k: "f1", icon: Hammer, tone: "bg-brand-100 text-brand-700" },
  { k: "f2", icon: MessageCircle, tone: "bg-sun-200 text-ink-900" },
  { k: "f3", icon: ShieldCheck, tone: "bg-coral-100 text-coral-700" },
  { k: "f4", icon: Award, tone: "bg-brand-100 text-brand-700" },
];

export function WhyUs() {
  const { t } = useT();
  return (
    <section id="why" className="scroll-mt-24 py-20">
      <Container>
        <SectionHeading eyebrow={t("home.why.eyebrow")} title={t("home.why.title")} subtitle={t("home.why.subtitle")} />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.k} className="rounded-3xl border-2 border-ink-100 bg-white p-6 shadow-card">
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", f.tone)}>
                <f.icon size={24} />
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-ink-900">{t(`home.why.${f.k}t`)}</h3>
              <p className="mt-2 leading-relaxed text-ink-500">{t(`home.why.${f.k}d`)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
const STORIES = ["t1", "t2", "t3"];

export function Testimonials() {
  const { t, isFa } = useT();
  return (
    <section className="bg-white py-20">
      <Container>
        <SectionHeading eyebrow={t("home.stories.eyebrow")} title={t("home.stories.title")} subtitle={t("home.stories.subtitle")} />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STORIES.map((k) => {
            const text = t(`home.stories.${k}x`);
            const name = t(`home.stories.${k}n`);
            return (
              <figure key={k} className="flex min-w-0 flex-col rounded-3xl border-2 border-ink-100 bg-cream p-7 shadow-card">
                <Quote size={28} className="text-sun-400 rtl:-scale-x-100" fill="currentColor" strokeWidth={0} />
                {/* English quotes "..."; Persian quotes «...» */}
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink-700">{isFa ? `«${text}»` : `"${text}"`}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-ink-200 pt-5">
                  <Avatar name={name} size={44} />
                  <div className="min-w-0 flex-1">
                    <div className="font-extrabold text-ink-900">{name}</div>
                    <div className="truncate text-sm text-ink-500">{t(`home.stories.${k}r`)}</div>
                  </div>
                  <Stars rating={5} size={13} className="shrink-0" />
                </figcaption>
              </figure>
            );
          })}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-ink-500">
          <Users size={16} /> {t("home.stories.join")}
        </p>
      </Container>
    </section>
  );
}

/* ---------------- Guarantee band ---------------- */
export function GuaranteeBand() {
  const { t } = useT();
  return (
    <section id="guarantee" className="scroll-mt-24 py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-700 px-7 py-12 text-white shadow-soft sm:px-10 md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/80" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-brand-800/80" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-6 right-10 h-6 w-6 rotate-12 rounded-md bg-sun-300" aria-hidden="true" />
          <div className="pointer-events-none absolute left-12 top-8 h-4 w-4 rounded-full bg-sun-300" aria-hidden="true" />
          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[auto_1fr_auto]">
            <GuaranteeBadge size={150} className="anim-float-slow mx-auto drop-shadow-lg" />
            <div>
              <Chip tone="sun">{t("home.guarantee.chip")}</Chip>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">{t("home.guarantee.title")}</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">{t("home.guarantee.text")}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Button variant="sun" size="lg" to="/courses">
                {t("home.guarantee.cta")} <ArrowRight size={20} className="rtl:-scale-x-100" />
              </Button>
              <span className="text-center text-sm font-semibold text-brand-100">{t("home.guarantee.note")}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
