/**
 * Danjeh Home — about page.
 * Studio story, philosophy, working method, team and a consultation CTA.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img } from "@/site/shared";
import { TEAM, TIMELINE } from "@/site/data";
import ConsultModal from "@/components/danjeh/ConsultModal";

export default function About() {
  const { locale, t } = useLang();
  const [consultOpen, setConsultOpen] = useState(false);

  const values = [
    t("about.value1"),
    t("about.value2"),
    t("about.value3"),
    t("about.value4"),
  ];

  return (
    <>
      <section className="danjeh-section">
        <div className="container">
          <span className="danjeh-eyebrow-ink">{t("about.eyebrow")}</span>
          <h1 className="mt-2 max-w-3xl">{t("about.title")}</h1>
          <p className="danjeh-muted mt-4 max-w-2xl leading-relaxed">{t("about.desc")}</p>
        </div>
      </section>

      <section className="danjeh-section pt-0">
        <div className="container">
          <div className="danjeh-split">
            <div className="danjeh-split-media">
              <img src={img("intro-small")} alt={t("about.title")} />
            </div>
            <div>
              <span className="danjeh-eyebrow-ink">{t("about.philosophyTitle")}</span>
              <h2 className="mt-2">{t("about.philosophy")}</h2>
              <p className="danjeh-muted mt-4 leading-relaxed">{t("about.philosophy1")}</p>
              <p className="mt-3 leading-relaxed">{t("about.philosophy2")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="danjeh-section danjeh-section-alt">
        <div className="container">
          <div className="danjeh-section-head">
            <span className="danjeh-eyebrow-ink">{t("about.valuesTitle")}</span>
            <h2>{t("about.methodTitle")}</h2>
            <p className="lead">{t("about.methodLead")}</p>
          </div>
          <div className="danjeh-grid danjeh-grid-2 mt-10">
            {values.map((value, i) => (
              <div className="danjeh-card p-6" key={i}>
                <div className="danjeh-step-num">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-1">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="mb-6">{t("about.teamTitle")}</h2>
            <p className="danjeh-sample-note mb-8">{t("about.teamLead")}</p>
            <div className="danjeh-grid danjeh-grid-2">
              {TEAM.map((member, i) => (
                <div className="danjeh-card flex gap-4 p-5" key={i}>
                  <img
                    src={img(member.image)}
                    alt={text(member.name, locale)}
                    className="h-24 w-20 shrink-0 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-base">{text(member.name, locale)}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--stone)]">
                      {text(member.role, locale)}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {text(member.bio, locale)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="danjeh-section">
        <div className="container">
          <div className="danjeh-section-head">
            <span className="danjeh-eyebrow-ink">{t("sections.timeline")}</span>
            <h2>{t("about.methodTitle")}</h2>
          </div>
          <div className="danjeh-timeline mt-10">
            {TIMELINE.map((step, i) => (
              <div className="danjeh-step" key={i}>
                <div className="danjeh-step-media">
                  <img src={img(step.image)} alt={text(step.title, locale)} loading="lazy" />
                </div>
                <div className="danjeh-step-body">
                  <div className="danjeh-step-num">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="mt-1">{text(step.title, locale)}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="danjeh-cta mt-16">
            <h2>{t("cta.title")}</h2>
            <p>{t("cta.lead")}</p>
            <div className="danjeh-hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => setConsultOpen(true)}>
                <MessageCircle className="h-4 w-4" />
                {t("cta.consult")}
              </button>
              <Link to="/services" className="btn btn-ghost">
                {t("about.viewServices")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </>
  );
}
