/**
 * Danjeh Home — bespoke curtain boutique listing page.
 * Collection filters, fabric samples and the measurement request CTA.
 */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img, filterLabel, matchesQuery } from "@/site/shared";
import { CURTAINS, CURTAIN_FILTERS } from "@/site/data";
import MeasureRequest from "@/components/danjeh/MeasureRequest";

export default function Curtains() {
  const { locale, t, tArray } = useLang();
  const [filter, setFilter] = useState(0);
  const [query, setQuery] = useState("");
  const [measureOpen, setMeasureOpen] = useState(false);

  const visible = useMemo(() => {
    const label = filterLabel(CURTAIN_FILTERS[filter], locale);
    const byCollection =
      label === filterLabel(CURTAIN_FILTERS[0], locale)
        ? CURTAINS
        : CURTAINS.filter((c) => text(c.collection, locale) === label);
    return byCollection.filter((c) => matchesQuery(c, query, locale));
  }, [filter, query, locale]);

  return (
    <>
      <section className="danjeh-hero-sm" style={{ background: "var(--stone-deep)" }}>
        <div className="container py-16 text-white">
          <span className="danjeh-eyebrow !border-white/30">{t("curtainsPage.eyebrow")}</span>
          <h1 className="mt-3 max-w-3xl">{t("curtainsPage.title")}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/80">{t("curtainsPage.desc")}</p>
        </div>
      </section>

      <section className="danjeh-section pt-10">
        <div className="container">
          <div className="danjeh-chips mb-6">
            {CURTAIN_FILTERS.map((entry, i) => (
              <button
                type="button"
                key={i}
                className={"danjeh-chip" + (i === filter ? " active" : "")}
                onClick={() => setFilter(i)}
              >
                {filterLabel(entry, locale)}
              </button>
            ))}
          </div>

          <div className="mb-8 max-w-sm">
            <label className="danjeh-field block">
              <span className="text-sm font-medium">{t("projects.search")}</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="danjeh-input mt-1.5"
                placeholder={t("projects.search")}
              />
            </label>
          </div>

          <p className="mb-6 text-sm text-muted-foreground">
            {t("curtainsPage.count", { n: visible.length })}
          </p>

          {visible.length === 0 ? (
            <div className="danjeh-empty">{t("curtainsPage.empty")}</div>
          ) : (
            <div className="danjeh-grid danjeh-grid-3">
              {visible.map((curtain) => (
                <Link to={`/curtains/${curtain.id}`} className="danjeh-card" key={curtain.id}>
                  <div className="danjeh-card-media">
                    <img src={img(curtain.image)} alt={text(curtain.name, locale)} loading="lazy" />
                  </div>
                  <div className="danjeh-card-body">
                    <span className="danjeh-tag">{text(curtain.collection, locale)}</span>
                    <h3 className="mt-2.5">{text(curtain.name, locale)}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {text(curtain.fabric, locale)} · {text(curtain.style, locale)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="danjeh-section danjeh-section-alt">
        <div className="container">
          <div className="danjeh-section-head">
            <span className="danjeh-eyebrow-ink">{t("curtains.fabricTitle")}</span>
            <h2>{t("curtains.fabricTitle")}</h2>
            <p className="lead">{t("curtains.fabricLead")}</p>
          </div>
          <div className="danjeh-fabrics mt-10">
            {["fabric-satin", "fabric-linen", "fabric-silk", "fabric-velvet"].map((key) => {
              const sample = CURTAINS.find((c) => c.image === key);
              return (
                <figure className="danjeh-fabric" key={key}>
                  <img src={img(key)} alt={sample ? text(sample.fabric, locale) : t("curtains.fabricTitle")} loading="lazy" />
                  <figcaption>{sample ? text(sample.fabric, locale) : t("curtains.fabricTitle")}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section className="danjeh-section">
        <div className="container">
          <div className="danjeh-section-head">
            <span className="danjeh-eyebrow-ink">{t("curtainsPage.processTitle")}</span>
            <h2>{t("curtainsPage.processTitle2")}</h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tArray("curtainsPage.process").map((step, i) => (
              <li key={i} className="danjeh-card p-5">
                <span className="danjeh-step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-base">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="danjeh-section danjeh-section-alt">
        <div className="container">
          <div className="danjeh-cta">
            <h2>{t("curtainsPage.measureTitle")}</h2>
            <p>{t("curtainsPage.measureLead")}</p>
            <div className="danjeh-hero-actions">
              <button type="button" className="btn btn-primary" onClick={() => setMeasureOpen(true)}>
                {t("curtainsPage.measureTitle")}
              </button>
            </div>
          </div>
        </div>
      </section>

      <MeasureRequest open={measureOpen} onClose={() => setMeasureOpen(false)} />
    </>
  );
}
