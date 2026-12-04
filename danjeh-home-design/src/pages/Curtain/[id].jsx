/**
 * Danjeh Home — bespoke curtain detail page.
 * Model story, fabric/opacity/color selector, a rough size calculator
 * and the measurement/order CTA.
 */
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { text, img } from "@/site/shared";
import { CURTAINS, WHATSAPP_NUMBER } from "@/site/data";
import MeasureRequest from "@/components/danjeh/MeasureRequest";

const CALC_WASTE = 1.25; // fabric with pleats/seams allowance

export default function CurtainDetail() {
  const { id } = useParams();
  const { locale, t } = useLang();
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [color, setColor] = useState(0);
  const [lightbox, setLightbox] = useState(0);
  const [measureOpen, setMeasureOpen] = useState(false);

  const curtain = useMemo(() => CURTAINS.find((c) => c.id === id), [id]);

  if (!curtain) {
    return (
      <section className="danjeh-notfound">
        <div className="container">
          <h1>{t("curtain.notFoundT")}</h1>
          <p>{t("curtain.notFoundP")}</p>
          <Link to="/curtains" className="btn btn-primary mt-6">
            {t("curtain.notFoundBtn")}
          </Link>
        </div>
      </section>
    );
  }

  const gallery = curtain.gallery?.length ? curtain.gallery : [curtain.image];
  const width = Math.max(0, Number(w) || 0);
  const height = Math.max(0, Number(h) || 0);
  const area = width * height;
  const meters = width > 0 && height > 0 ? (width / 100) * CALC_WASTE * (height / 100) : 0;

  return (
    <>
      <section className="danjeh-section">
        <div className="container">
          <Link
            to="/curtains"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> {t("curtain.back")}
          </Link>

          <div className="danjeh-split mt-6">
            <div className="danjeh-split-media">
              <img src={img(gallery[lightbox])} alt={text(curtain.name, locale)} />
            </div>
            <div>
              <span className="danjeh-eyebrow-ink">{text(curtain.collection, locale)}</span>
              <h1 className="mt-2">{text(curtain.name, locale)}</h1>
              <p className="danjeh-muted mt-3 leading-relaxed">{text(curtain.description, locale)}</p>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex gap-3">
                  <dt className="w-28 shrink-0 text-muted-foreground">{t("curtain.fabric")}</dt>
                  <dd>{text(curtain.fabric, locale)}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-28 shrink-0 text-muted-foreground">{t("curtain.style")}</dt>
                  <dd>{text(curtain.style, locale)}</dd>
                </div>
                <div>
                  <dt className="mb-1.5 text-muted-foreground">{t("curtain.opacity")}</dt>
                  <div className="danjeh-opacity-track" aria-hidden="true">
                    <i style={{ width: `${100 - curtain.opacityPct}%` }} />
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {text(curtain.opacity, locale)} · {curtain.opacityPct}%
                  </p>
                </div>
              </dl>

              <div className="mt-6">
                <p className="mb-2 text-sm font-medium">{t("curtain.colors")}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {(curtain.colors || []).map((c, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => setColor(i)}
                      className={
                        "danjeh-color-chip" +
                        (i === color ? " ring-2 ring-[var(--stone)] ring-offset-2" : "")
                      }
                      title={text(c, locale)}
                      aria-label={text(c, locale)}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground">
                    {text(curtain.colors?.[color], locale)}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setMeasureOpen(true)}
                >
                  <MessageCircle className="h-4 w-4" /> {t("curtain.order")}
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  {t("curtain.inquiry")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="danjeh-section danjeh-section-alt">
        <div className="container">
          <div className="danjeh-section-head">
            <span className="danjeh-eyebrow-ink">{t("curtain.sizeTitle")}</span>
            <h2>{t("curtain.sizeTitle")}</h2>
          </div>
          <div className="danjeh-size-calc mt-8 max-w-2xl">
            <div className="danjeh-size-row">
              <label className="danjeh-field w-full">
                <span className="text-sm font-medium">{t("curtain.sizeW")}</span>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={w}
                  onChange={(e) => setW(e.target.value)}
                  className="danjeh-input mt-1.5"
                  placeholder="cm"
                />
              </label>
              <span className="danjeh-input w-16 text-center" aria-hidden="true">
                cm
              </span>
            </div>
            <div className="danjeh-size-row">
              <label className="danjeh-field w-full">
                <span className="text-sm font-medium">{t("curtain.sizeH")}</span>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  value={h}
                  onChange={(e) => setH(e.target.value)}
                  className="danjeh-input mt-1.5"
                  placeholder="cm"
                />
              </label>
              <span className="danjeh-input w-16 text-center" aria-hidden="true">
                cm
              </span>
            </div>

            {area > 0 ? (
              <div className="danjeh-size-result">
                <div className="danjeh-size-cell">
                  <b>{area.toLocaleString(locale === "fa" ? "fa-IR" : "en-US")}</b>
                  {t("curtain.area")}
                </div>
                <div className="danjeh-size-cell">
                  <b>{meters.toFixed(1)}</b>
                  {t("curtain.meters")}
                </div>
              </div>
            ) : null}
            <p className="danjeh-sample-note">{t("curtain.sizeNote")}</p>
          </div>
        </div>
      </section>

      <section className="danjeh-section">
        <div className="container">
          <div className="danjeh-section-head">
            <span className="danjeh-eyebrow-ink">{t("curtain.relatedTitle")}</span>
            <h2>{t("curtain.relatedTitle")}</h2>
            <p className="lead">{t("curtain.relatedLead")}</p>
          </div>
          <div className="danjeh-gallery mt-8">
            {CURTAINS.filter((c) => c.id !== curtain.id)
              .slice(0, 4)
              .map((other) => (
                <Link
                  to={`/curtains/${other.id}`}
                  key={other.id}
                  className="danjeh-card"
                >
                  <div className="danjeh-card-media !aspect-square">
                    <img src={img(other.image)} alt={text(other.name, locale)} loading="lazy" />
                  </div>
                  <div className="danjeh-card-body !py-3 text-center">
                    <h3 className="text-sm">{text(other.name, locale)}</h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="danjeh-section danjeh-section-alt">
        <div className="container">
          <div className="danjeh-cta">
            <h2>{t("curtainsPage.measureTitle")}</h2>
            <p>{t("curtainsPage.measureLead")}</p>
            <div className="danjeh-hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setMeasureOpen(true)}
              >
                <MessageCircle className="h-4 w-4" /> {t("curtain.order")}
              </button>
            </div>
          </div>
        </div>
      </section>

      <MeasureRequest open={measureOpen} onClose={() => setMeasureOpen(false)} />
    </>
  );
}
