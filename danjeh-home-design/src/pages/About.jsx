/**
 * Danjeh Home — about the studio.
 * Studio introduction, design philosophy, expertise, studio photography,
 * design & execution methodology, core values and team profiles (sample
 * profiles are labelled until the studio supplies real ones).
 */
import { useLang } from "@/lib/danjeh-i18n";
import { img, text } from "@/site/shared";
import { useTeam } from "@/site/content";
import { SampleBadge, SectionHead, usePageMeta } from "@/components/danjeh/kit";
import { FinalCta, Timeline } from "@/components/danjeh/sections";

export default function About() {
  const { locale, t, tArray } = useLang();
  usePageMeta(t("seo.about"), t("seo.aboutDesc"), img("studio"));
  const { items: team } = useTeam();
  const anySample = team.some((m) => m.isSample);

  return (
    <>
      <section className="dj-page-head">
        <div className="dj-container">
          <span className="dj-eyebrow">{t("about.eyebrow")}</span>
          <h1 className="dj-h1">{t("about.title")}</h1>
          <p className="dj-lead">{t("about.desc")}</p>
        </div>
      </section>

      <section className="dj-section dj-pt-0">
        <div className="dj-container dj-about-intro">
          <figure className="dj-about-photo" data-reveal>
            <img src={img("studio", { width: 1600 })} alt={t("about.studioTitle")} data-parallax="0.05" />
          </figure>
          <div data-reveal>
            <span className="dj-eyebrow">{t("about.introTitle")}</span>
            <p className="dj-story-lead">{t("about.introP1")}</p>
            <p className="dj-lead">{t("about.introP2")}</p>
          </div>
        </div>
      </section>

      <section className="dj-section dj-section-cream">
        <div className="dj-container dj-philosophy" data-reveal>
          <span className="dj-eyebrow">{t("about.philosophyEyebrow")}</span>
          <blockquote className="dj-quote-big">{t("about.philosophy")}</blockquote>
          <p className="dj-lead">{t("about.philosophyP")}</p>
        </div>
      </section>

      <section className="dj-section">
        <div className="dj-container dj-expertise">
          <SectionHead eyebrow={t("about.expertiseEyebrow")} title={t("about.expertiseTitle")} />
          <ol className="dj-expertise-list">
            {tArray("about.expertise").map((x, i) => (
              <li key={x} data-reveal><span className="dj-num">{String(i + 1).padStart(2, "0")}</span>{x}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dj-section dj-pt-0">
        <div className="dj-container dj-studio-strip">
          {["sketch-concept", "moodboard", "drawing-plan"].map((key) => (
            <figure key={key} data-reveal><img src={img(key, { width: 900 })} alt={t("about.studioTitle")} loading="lazy" /></figure>
          ))}
          <div className="dj-studio-text" data-reveal>
            <span className="dj-eyebrow">{t("about.studioEyebrow")}</span>
            <h2 className="dj-h3">{t("about.studioTitle")}</h2>
            <p className="dj-lead">{t("about.studioLead")}</p>
          </div>
        </div>
      </section>

      <Timeline />

      <section className="dj-section">
        <div className="dj-container">
          <SectionHead eyebrow={t("about.valuesEyebrow")} title={t("about.valuesTitle")} />
          <div className="dj-values">
            {tArray("about.values").map((v, i) => (
              <div key={i} className="dj-value" data-reveal>
                <span className="dj-step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dj-section dj-section-cream">
        <div className="dj-container">
          <SectionHead eyebrow={t("about.teamEyebrow")} title={t("about.teamTitle")} lead={anySample ? t("about.teamLead") : undefined} />
          <div className="dj-team">
            {team.map((m, i) => (
              <figure key={i} className="dj-member" data-reveal>
                <div className="dj-member-photo">
                  <img src={img(m.image, { width: 600 })} alt={text(m.name, locale)} loading="lazy" />
                  <SampleBadge show={m.isSample} className="dj-project-badge" />
                </div>
                <figcaption>
                  <strong>{text(m.name, locale)}</strong>
                  <span>{text(m.role, locale)}</span>
                  <p>{text(m.bio, locale)}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
