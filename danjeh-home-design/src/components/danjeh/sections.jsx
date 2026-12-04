/**
 * Danjeh Home shared page sections: project / curtain cards, the
 * design-to-execution timeline and the final consultation CTA.
 */
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { img, text } from "@/site/shared";
import { useTimeline } from "@/site/content";
import { SampleBadge, SectionHead, useConsult } from "@/components/danjeh/kit";

export function useArrows() {
  const { dir } = useLang();
  return dir === "rtl"
    ? { Forward: ArrowLeft, Out: ArrowUpLeft }
    : { Forward: ArrowRight, Out: ArrowUpRight };
}

export function ProjectCard({ project, size = "", eager = false }) {
  const { locale, t } = useLang();
  const { Forward } = useArrows();
  return (
    <Link to={`/project/${project.id}`} className={`dj-project ${size}`} data-reveal>
      <div className="dj-project-media">
        <img src={img(project.image, { width: 1400 })} alt={text(project.title, locale)} loading={eager ? "eager" : "lazy"} />
        <SampleBadge show={project.isSample} className="dj-project-badge" />
      </div>
      <div className="dj-project-meta">
        <span className="dj-project-cat">{text(project.category, locale)}</span>
        <h3 className="dj-project-title">{text(project.title, locale)}</h3>
        <p className="dj-project-info">
          {[text(project.location, locale), text(project.status, locale)].filter(Boolean).join(" · ")}
        </p>
        <span className="dj-project-more">{t("featured.story")} <Forward className="h-3.5 w-3.5" /></span>
      </div>
    </Link>
  );
}

export function CurtainCard({ curtain }) {
  const { locale, t } = useLang();
  return (
    <Link to={`/curtain/${curtain.id}`} className="dj-product" data-reveal>
      <div className="dj-product-media">
        <img src={img(curtain.image, { width: 900 })} alt={text(curtain.name, locale)} loading="lazy" />
        <SampleBadge show={curtain.isSample} className="dj-project-badge" />
      </div>
      <div className="dj-product-body">
        <span className="dj-project-cat">{text(curtain.collection, locale)}</span>
        <h3>{text(curtain.name, locale)}</h3>
        <p>{text(curtain.fabric, locale)}</p>
        {Array.isArray(curtain.colors) && curtain.colors.length ? (
          <span className="dj-swatches" aria-label={t("curtain.colors")}>
            {curtain.colors.map((c, i) => (
              <i key={i} style={{ background: c.hex || "#D0C2B4" }} title={text(c, locale)} />
            ))}
          </span>
        ) : null}
        <span className="dj-product-price">{t("curtain.noPrice")}</span>
      </div>
    </Link>
  );
}

export function Timeline({ compact = false }) {
  const { locale, t } = useLang();
  const { items } = useTimeline();
  return (
    <section className={`dj-section ${compact ? "" : "dj-section-cream"}`} aria-labelledby="dj-timeline-title">
      <div className="dj-container">
        <SectionHead eyebrow={t("timeline.eyebrow")} title={<span id="dj-timeline-title">{t("timeline.title")}</span>} lead={t("timeline.lead")} />
        <ol className="dj-timeline">
          {items.map((step, i) => (
            <li key={i} className="dj-step" data-reveal>
              <figure className="dj-step-media">
                <img src={img(step.image, { width: 1200 })} alt={text(step.media || step.title, locale)} loading="lazy" />
                {step.media ? <figcaption>{text(step.media, locale)}</figcaption> : null}
              </figure>
              <div className="dj-step-body">
                <span className="dj-step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{text(step.title, locale)}</h3>
                <p>{text(step.desc, locale)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta({ title, lead } = {}) {
  const { t } = useLang();
  const { open } = useConsult();
  return (
    <section className="dj-final" aria-labelledby="dj-final-title">
      <div className="dj-container dj-final-inner" data-reveal>
        <h2 id="dj-final-title" className="dj-final-title">{title || t("cta.title")}</h2>
        <p className="dj-lead">{lead || t("cta.lead")}</p>
        <div className="dj-actions">
          <button type="button" className="dj-btn dj-btn-primary" onClick={() => open()}>{t("cta.consult")}</button>
        </div>
      </div>
    </section>
  );
}

