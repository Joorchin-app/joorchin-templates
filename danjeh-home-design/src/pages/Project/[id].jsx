/**
 * Danjeh Home — project story page.
 * Full-width hero → overview & concept → optional specifications, drawings,
 * moodboard, renders, progress, interactive before/after, and final gallery →
 * consultation CTA and the next project.
 */
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { img, numText, text } from "@/site/shared";
import { useProjects } from "@/site/content";
import { BeforeAfter, Gallery, SectionHead, useConsult, usePageMeta } from "@/components/danjeh/kit";

const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);

export default function ProjectDetail() {
  const { id } = useParams();
  const { locale, t, dir } = useLang();
  const { open } = useConsult();
  const { items, isLoading } = useProjects();
  const index = items.findIndex((p) => p.id === id);
  const project = items[index];
  const title = project ? text(project.title, locale) : t("project.notFoundT");
  usePageMeta(
    project ? `${title} | ${t("brand.full")}` : t("project.notFoundT"),
    project ? text(project.overview, locale).slice(0, 160) : t("project.notFoundP"),
    project ? img(project.heroImage || project.image) : undefined,
  );
  const Back = dir === "rtl" ? ArrowRight : ArrowLeft;
  const Forward = dir === "rtl" ? ArrowLeft : ArrowRight;

  if (!project) {
    if (isLoading) return <div className="dj-loading" aria-busy="true" />;
    return (
      <section className="dj-notfound">
        <div className="dj-container">
          <h1 className="dj-h1">{t("project.notFoundT")}</h1>
          <p className="dj-lead">{t("project.notFoundP")}</p>
          <Link to="/projects" className="dj-btn dj-btn-primary">{t("project.notFoundBtn")}</Link>
        </div>
      </section>
    );
  }

  const gallery = list(project.gallery).length ? list(project.gallery) : (project.image ? [project.image] : []);
  const drawings = list(project.drawings);
  const moodboard = list(project.moodboard);
  const renders = list(project.renders);
  const materials = list(project.materials);
  const progress = list(project.progress);
  const hasBeforeAfter = Boolean(project.beforeImage && project.afterImage);
  const hasSpecs = list(project.specs).length > 0;
  const overviewText = text(project.overview, locale);
  const conceptText = text(project.concept, locale);
  const next = items[(index + 1) % items.length];

  return (
    <article>
      <header className="dj-story-hero">
        <div className="dj-story-hero-media">
          <img src={img(project.heroImage || project.image, { width: 2000 })} alt={title} data-parallax="0.06" fetchPriority="high" />
        </div>
        <div className="dj-container dj-story-hero-cap">
          <Link to="/projects" className="dj-back"><Back className="h-4 w-4" /> {t("project.back")}</Link>
          <div className="dj-story-tags">
            {text(project.category, locale) ? <span>{text(project.category, locale)}</span> : null}
            {list(project.tags).map((tag, i) => <span key={i}>{text(tag, locale)}</span>)}
          </div>
          <h1 className="dj-story-title">{title}</h1>
          <p className="dj-story-meta">
            {[text(project.location, locale), text(project.area, locale), project.year, text(project.status, locale)].filter(Boolean).join(" · ")}
          </p>
        </div>
      </header>

      {overviewText || conceptText ? (
        <section className="dj-section">
          <div className="dj-container dj-story-intro">
            {overviewText ? (
              <div data-reveal>
                <span className="dj-eyebrow">{t("project.overview")}</span>
                <p className="dj-story-lead">{overviewText}</p>
              </div>
            ) : null}
            <div data-reveal>
              {conceptText ? (
                <>
                  <span className="dj-eyebrow">{t("project.concept")}</span>
                  <p className="dj-lead">{conceptText}</p>
                </>
              ) : null}
              <button type="button" className="dj-btn dj-btn-primary" onClick={() => open({ type: text(project.category, locale), subject: title })}>
                {t("project.startSimilar")}
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {hasSpecs ? (
        <section className="dj-section dj-pt-0" aria-labelledby="dj-specs">
          <div className="dj-container">
            <h2 id="dj-specs" className="dj-h3">{t("project.specs")}</h2>
            <dl className="dj-specs">
              {project.specs.map((s, i) => (
                <div key={i} data-reveal>
                  <dt>{text(s.label, locale)}</dt>
                  <dd>{text(s.value, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}

      {drawings.length ? (
        <section className="dj-section dj-section-cream">
          <div className="dj-container">
            <SectionHead title={t("project.drawings")} lead={t("project.drawingsLead")} />
            <Gallery images={drawings} alt={`${title} — ${t("project.drawings")}`} className="dj-gallery dj-gallery-drawings" />
          </div>
        </section>
      ) : null}

      {moodboard.length || materials.length ? (
        <section className="dj-section">
          <div className="dj-container dj-mood">
            <div>
              <SectionHead title={t("project.moodboard")} lead={t("project.moodboardLead")} />
              {materials.length ? (
                <ul className="dj-materials">
                  {materials.map((m, i) => <li key={i}>{text(m.name ?? m, locale)}</li>)}
                </ul>
              ) : null}
            </div>
            <Gallery images={moodboard} alt={`${title} — ${t("project.moodboard")}`} className="dj-gallery dj-gallery-single" />
          </div>
        </section>
      ) : null}

      {renders.length ? (
        <section className="dj-section dj-section-cream">
          <div className="dj-container">
            <SectionHead title={t("project.renders")} lead={t("project.rendersLead")} />
            <Gallery images={renders} alt={`${title} — ${t("project.renders")}`} className="dj-gallery dj-gallery-wide" />
          </div>
        </section>
      ) : null}

      {progress.length ? (
        <section className="dj-section">
          <div className="dj-container">
            <SectionHead title={t("project.progress")} lead={t("project.progressLead")} />
            <ol className="dj-progress">
              {progress.map((s, i) => {
                const pct = Math.max(0, Math.min(100, Number(s.pct) || 0));
                return (
                  <li key={i} className={pct >= 100 ? "is-done" : pct > 0 ? "is-active" : ""} data-reveal>
                    <span className="dj-progress-num">{pct >= 100 ? <Check className="h-4 w-4" /> : String(i + 1).padStart(2, "0")}</span>
                    <span className="dj-progress-label">{text(s.label, locale)}</span>
                    <span className="dj-progress-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={text(s.label, locale)}>
                      <i style={{ width: `${pct}%` }} />
                    </span>
                    <span className="dj-progress-pct">{numText(pct, locale)}{locale === "fa" ? "٪" : "%"}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ) : null}

      {hasBeforeAfter ? (
        <section className="dj-section dj-section-cream">
          <div className="dj-container">
            <SectionHead title={t("project.beforeAfter")} lead={t("project.beforeAfterLead")} />
            <BeforeAfter before={project.beforeImage} after={project.afterImage} alt={title} />
          </div>
        </section>
      ) : null}

      {gallery.length ? (
        <section className="dj-section">
          <div className="dj-container">
            <SectionHead title={t("project.final")} lead={t("project.finalLead")} />
            <Gallery images={gallery} alt={title} className="dj-gallery dj-gallery-final" />
          </div>
        </section>
      ) : null}

      <section className="dj-final">
        <div className="dj-container dj-final-inner" data-reveal>
          <h2 className="dj-final-title">{t("cta.title")}</h2>
          <div className="dj-actions">
            <button type="button" className="dj-btn dj-btn-primary" onClick={() => open({ type: text(project.category, locale), subject: title })}>
              {t("project.startSimilar")}
            </button>
          </div>
        </div>
      </section>

      {next && next.id !== project.id ? (
        <Link to={`/project/${next.id}`} className="dj-next">
          <img src={img(next.image, { width: 1600 })} alt="" loading="lazy" />
          <span className="dj-container dj-next-inner">
            <span className="dj-eyebrow dj-eyebrow-light">{t("project.next")}</span>
            <span className="dj-next-title">{text(next.title, locale)} <Forward className="h-6 w-6" /></span>
          </span>
        </Link>
      ) : null}
    </article>
  );
}
