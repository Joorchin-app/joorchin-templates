import { image } from "@/lib/images";
import SalonLayout from "@/sections/salon/Layout.jsx";
import { useSalonI18n } from "@/sections/salon/i18n.jsx";
import { CtaBand, PageHero, SectionHeading, Testimonials } from "@/sections/salon/blocks.jsx";

function AboutContent() {
  const { t } = useSalonI18n();
  const team = Object.values(t("team.items"));
  const why = Object.values(t("why.items"));
  return (
    <>
      <PageHero eyebrow={t("brand.tagline")} title={t("intro.title")} imageKey="about" />
      <section className="section-padding">
        <div className="container-max grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow={t("nav.about")} title={t("brand.tagline")} center={false} />
            <p className="mt-6 text-lg leading-relaxed text-muted">{t("intro.text")}</p>
            <p className="mt-4 leading-relaxed text-muted">{t("footer.about")}</p>
            <dl className="mt-10 grid grid-cols-3 gap-6 rounded-[var(--radius-xl)] bg-brand-50 p-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="text-center">
                  <dt className="font-heading text-3xl font-semibold text-brand-700">{t(`hero.stat${n}Value`)}</dt>
                  <dd className="mt-1 text-xs text-muted">{t(`hero.stat${n}Label`)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src={image("gallery-2")} alt="" className="aspect-[4/5] w-full rounded-[2.5rem] rounded-se-[8rem] object-cover shadow-md" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max">
          <SectionHeading title={t("team.title")} subtitle={t("team.subtitle")} />
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {team.map((m) => (
              <div key={m.name} className="group text-center">
                <div className="overflow-hidden rounded-[var(--radius-xl)] shadow-sm">
                  <img src={image(m.image)} alt={m.name} loading="lazy" className="salon-card-img aspect-[4/5] w-full object-cover" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-brand-950">{m.name}</h3>
                <p className="text-sm text-gold-700">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.title} className="rounded-[var(--radius-xl)] border border-brand-100 bg-white p-7 shadow-sm">
              <div className="salon-divider" />
              <h3 className="mt-5 text-lg font-semibold text-brand-950">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Testimonials />
      <div className="pt-24">
        <CtaBand />
      </div>
    </>
  );
}

export default function About() {
  return (
    <SalonLayout>
      <AboutContent />
    </SalonLayout>
  );
}
