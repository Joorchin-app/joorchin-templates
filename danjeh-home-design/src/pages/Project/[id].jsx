/**
 * Danjeh Home — project detail page.
 * Hero, gallery with a lightbox, project facts, materials moodboard,
 * progress stages and a consultation CTA.
 */
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img, numText } from "@/site/shared";
import { PROJECTS } from "@/site/data";
import ConsultModal from "@/components/danjeh/ConsultModal";

export default function ProjectDetail() {
  const { id } = useParams();
  const { locale, t } = useLang();
  const [lightbox, setLightbox] = useState(null);
  const [consultOpen, setConsultOpen] = useState(false);

  const project = useMemo(() => PROJECTS.find((p) => p.id === id), [id]);

  if (!project) {
    return (
      <section className="danjeh-notfound">
        <div className="container">
          <h1>{t("project.notFoundT")}</h1>
          <p>{t("project.notFoundP")}</p>
          <Link to="/projects" className="btn btn-primary mt-6">
            {t("project.notFoundBtn")}
          </Link>
        </div>
      </section>
    );
  }

  const gallery = project.gallery?.length ? project.gallery : [project.image];
  const nextProject = PROJECTS.find((p) => p.id !== project.id && p.featured) ?? PROJECTS[0];

  return (
    <>
      <section className="danjeh-hero-sm">
        <img src={img(project.image)} alt={text(project.title, locale)} />
        <div className="danjeh-hero-sm-cap">
          <div className="container">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> {t("project.back")}
            </Link>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="danjeh-tag !bg-white/15 !text-white">
                {text(project.category, locale)}
              </span>
              {project.tags?.map((tag, i) => (
                <span className="danjeh-tag !bg-white/15 !text-white" key={i}>
                  {text(tag, locale)}
                </span>
              ))}
            </div>
            <h1 className="mt-3 max-w-3xl">{text(project.title, locale)}</h1>
            <p className="mt-2 text-sm text-white/80">
              {text(project.location, locale)} · {text(project.status, locale)}
            </p>
          </div>
        </div>
      </section>

      <section className="danjeh-section pt-10">
        <div className="container">
          <div className="danjeh-split">
            <div>
              <span className="danjeh-eyebrow-ink">{text(project.status, locale)}</span>
              <h2 className="mt-2">{t("project.galleryTitle")}</h2>
              <p className="danjeh-muted mt-4 leading-relaxed">{text(project.overview, locale)}</p>
              <p className="mt-4 leading-relaxed">{text(project.concept, locale)}</p>
              <button
                type="button"
                className="btn btn-primary mt-7"
                onClick={() => setConsultOpen(true)}
              >
                <MessageCircle className="h-4 w-4" /> {t("project.startSimilar")}
              </button>
            </div>
            <div>
              <div className="danjeh-gallery">
                {gallery.map((key, i) => (
                  <figure key={i}>
                    <button
                      type="button"
                      onClick={() => setLightbox(i)}
                      className="block w-full text-left"
                      aria-label={t("project.photo", { n: i + 1, total: gallery.length })}
                    >
                      <img src={img(key)} alt={text(project.title, locale)} loading="lazy" />
                    </button>
                  </figure>
                ))}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t("project.viewGallery")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="danjeh-section danjeh-section-alt">
        <div className="container">
          <h2 className="mb-6">{t("project.specs")}</h2>
          <dl className="danjeh-specs">
            {project.specs?.map((spec, i) => (
              <div className="danjeh-spec" key={i}>
                <dt>{text(spec.label, locale)}</dt>
                <dd>{text(spec.value, locale)}</dd>
              </div>
            ))}
          </dl>

          {project.materials?.length > 0 && (
            <div className="mt-12">
              <h3 className="mb-4">{t("project.materialsTitle")}</h3>
              <div className="danjeh-chips">
                {project.materials.map((material, i) => (
                  <span className="danjeh-chip !cursor-default" key={i}>
                    {text(material.name, locale)}
                  </span>
                ))}
              </div>
              <p className="danjeh-sample-note mt-4">{t("project.materialsNote")}</p>
            </div>
          )}

          {project.progress?.length > 0 && (
            <div className="mt-12">
              <h3 className="mb-4">{t("project.progressTitle")}</h3>
              <div className="danjeh-progress">
                {project.progress.map((stage, i) => (
                  <div className="danjeh-progress-row" key={i}>
                    <div className="flex items-center gap-2.5">
                      {stage.pct >= 100 ? (
                        <Check className="h-4 w-4 text-[var(--stone)]" />
                      ) : null}
                      <span className="text-sm font-medium">{text(stage.label, locale)}</span>
                    </div>
                    <div className="w-full max-w-xs">
                      <div className="danjeh-progress-bar">
                        <i style={{ width: `${Math.max(0, Math.min(100, stage.pct))}%` }} />
                      </div>
                      <p className="mt-1 text-right text-xs text-muted-foreground">
                        {numText(stage.pct, locale)}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="danjeh-section">
        <div className="container">
          <div className="danjeh-cta">
            <h2>{t("cta.title")}</h2>
            <p>{t("cta.lead")}</p>
            <div className="danjeh-hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => setConsultOpen(true)}>
                <MessageCircle className="h-4 w-4" />
                {t("project.requestSimilar")}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="danjeh-section pt-0">
        <div className="container">
          <Link
            to={`/projects/${nextProject.id}`}
            className="danjeh-card inline-flex w-full items-center gap-4"
          >
            <img
              src={img(nextProject.image)}
              alt={text(nextProject.title, locale)}
              className="h-20 w-28 shrink-0 rounded-lg object-cover"
            />
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {t("project.nextProject")}
              </p>
              <h3 className="mt-1">{text(nextProject.title, locale)}</h3>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground" />
          </Link>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="danjeh-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <img
            src={img(gallery[lightbox])}
            alt={text(project.title, locale)}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            onClick={() => setLightbox((v) => (v + 1) % gallery.length)}
            className="danjeh-lightbox-next"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label={t("consult.close")}
            className="absolute inset-block-start-4 inset-inline-end-4 rounded-md bg-black/40 p-2 text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      <ConsultModal open={consultOpen} onClose={() => setConsultOpen(false)} />
    </>
  );
}
