/**
 * Danjeh Home — architecture services.
 * The seven core services as editorial chapters (image, summary, scope) with
 * a per-service consultation request, followed by the project lifecycle.
 */
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { img, text } from "@/site/shared";
import { useServices } from "@/site/content";
import { useConsult, usePageMeta } from "@/components/danjeh/kit";
import { FinalCta, Timeline } from "@/components/danjeh/sections";

export default function Services() {
  const { locale, t, dir } = useLang();
  usePageMeta(t("seo.services"), t("seo.servicesDesc"), img("service-architecture"));
  const { open } = useConsult();
  const { items } = useServices();
  const Forward = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <>
      <section className="dj-page-head">
        <div className="dj-container">
          <span className="dj-eyebrow">{t("servicesPage.eyebrow")}</span>
          <h1 className="dj-h1">{t("servicesPage.title")}</h1>
          <p className="dj-lead">{t("servicesPage.desc")}</p>
          <nav className="dj-service-index" aria-label={t("servicesPage.title")}>
            {items.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}><span className="dj-num">{String(i + 1).padStart(2, "0")}</span> {text(s.title, locale)}</a>
            ))}
          </nav>
        </div>
      </section>

      <section className="dj-section dj-pt-0">
        <div className="dj-container dj-chapters">
          {items.map((s, i) => (
            <article key={s.id} id={s.id} className={`dj-chapter ${i % 2 ? "is-flip" : ""}`} data-reveal>
              <div className="dj-chapter-media">
                <img src={img(s.image, { width: 1400 })} alt={text(s.title, locale)} loading="lazy" />
              </div>
              <div className="dj-chapter-body">
                <span className="dj-step-num">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="dj-h2">{text(s.title, locale)}</h2>
                <p className="dj-lead">{text(s.summary, locale)}</p>
                {Array.isArray(s.scope) && s.scope.length ? (
                  <>
                    <h3 className="dj-label">{t("servicesPage.scope")}</h3>
                    <ul className="dj-materials">
                      {s.scope.map((x, j) => <li key={j}>{text(x, locale)}</li>)}
                    </ul>
                  </>
                ) : null}
                <div className="dj-actions">
                  <button type="button" className="dj-btn dj-btn-primary" onClick={() => open({ type: text(s.title, locale), services: [text(s.title, "fa")] })}>
                    {t("servicesPage.request")}
                  </button>
                  {s.id === "curtains" ? (
                    <Link to="/curtains" className="dj-link">{t("curtainsHome.cta")} <Forward className="h-4 w-4" /></Link>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Timeline />
      <FinalCta title={t("servicesPage.noStartTitle")} lead={t("servicesPage.noStartLead")} />
    </>
  );
}
