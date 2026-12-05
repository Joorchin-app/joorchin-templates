/**
 * Danjeh Home — curtain product page.
 * Gallery with full-screen lightbox, fabric / light / style details, colour
 * variations, custom dimensions with a rough fabric estimate, price inquiry,
 * WhatsApp ordering, on-site measuring request and related products.
 */
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Maximize2, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { img, numText, text, withMessage } from "@/site/shared";
import { useCurtains, useStudio } from "@/site/content";
import { Lightbox, SampleBadge, usePageMeta } from "@/components/danjeh/kit";
import MeasureRequest from "@/components/danjeh/MeasureRequest";
import { CurtainCard } from "@/components/danjeh/sections";

const FULLNESS = 2.2; // fabric width multiplier for pleats

export default function CurtainDetail() {
  const { id } = useParams();
  const { locale, t, dir } = useLang();
  const studio = useStudio();
  const { items, isLoading } = useCurtains();
  const curtain = items.find((c) => c.id === id);
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [color, setColor] = useState(0);
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [measureOpen, setMeasureOpen] = useState(false);
  const name = curtain ? text(curtain.name, locale) : t("curtain.notFoundT");
  usePageMeta(
    curtain ? `${name} | ${t("seo.curtains")}` : t("curtain.notFoundT"),
    curtain ? text(curtain.description, locale).slice(0, 160) : t("curtain.notFoundP"),
    curtain ? img(curtain.image) : undefined,
  );
  const Back = dir === "rtl" ? ArrowRight : ArrowLeft;

  if (!curtain) {
    if (isLoading) return <div className="dj-loading" aria-busy="true" />;
    return (
      <section className="dj-notfound">
        <div className="dj-container">
          <h1 className="dj-h1">{t("curtain.notFoundT")}</h1>
          <p className="dj-lead">{t("curtain.notFoundP")}</p>
          <Link to="/curtains" className="dj-btn dj-btn-primary">{t("curtain.notFoundBtn")}</Link>
        </div>
      </section>
    );
  }

  const gallery = Array.isArray(curtain.gallery) && curtain.gallery.length ? curtain.gallery : [curtain.image];
  const colors = Array.isArray(curtain.colors) ? curtain.colors : [];
  const features = Array.isArray(curtain.features) ? curtain.features : [];
  const width = Math.max(0, Number(w) || 0);
  const height = Math.max(0, Number(h) || 0);
  const meters = width > 0 && height > 0 ? ((width * FULLNESS) / 100).toFixed(1) : null;
  const colorName = colors[color] ? text(colors[color], locale) : "";
  const message = t("curtain.waMessage", {
    name,
    color: colorName ? t("curtain.waColor", { color: colorName }) : "",
    size: width && height ? t("curtain.waSize", { w: width, h: height }) : "",
  });
  const opacityPct = Math.max(0, Math.min(100, Number(curtain.opacityPct) || 0));
  const related = items
    .filter((c) => c.id !== curtain.id)
    .sort((a, b) => Number(text(b.collection, "en") === text(curtain.collection, "en")) - Number(text(a.collection, "en") === text(curtain.collection, "en")))
    .slice(0, 4);

  return (
    <div className="dj-boutique">
      <section className="dj-section dj-product-page">
        <div className="dj-container">
          <Link to="/curtains" className="dj-back dj-back-dark"><Back className="h-4 w-4" /> {t("curtain.back")}</Link>
          <div className="dj-product-layout">
            <div className="dj-product-gallery">
              <button type="button" className="dj-product-main" onClick={() => setLightbox(active)} aria-label={t("common.viewLarge")}>
                <img src={img(gallery[active], { width: 1400 })} alt={name} />
                <span className="dj-zoom"><Maximize2 className="h-4 w-4" /></span>
              </button>
              {gallery.length > 1 ? (
                <div className="dj-thumbs">
                  {gallery.map((key, i) => (
                    <button type="button" key={`${key}-${i}`} className={i === active ? "is-active" : ""} onClick={() => setActive(i)} aria-label={t("common.photoOf", { n: i + 1, total: gallery.length })} aria-pressed={i === active}>
                      <img src={img(key, { width: 300 })} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="dj-product-info">
              <div className="dj-story-tags dj-story-tags-dark">
                <span>{text(curtain.collection, locale)}</span>
                <SampleBadge show={curtain.isSample} />
              </div>
              <h1 className="dj-h1">{name}</h1>
              <p className="dj-lead">{text(curtain.description, locale)}</p>

              <dl className="dj-product-specs">
                <div><dt>{t("curtain.fabric")}</dt><dd>{text(curtain.fabric, locale)}</dd></div>
                <div><dt>{t("curtain.style")}</dt><dd>{text(curtain.style, locale)}</dd></div>
                <div>
                  <dt>{t("curtain.opacity")}</dt>
                  <dd>
                    {text(curtain.opacity, locale)}
                    <span className="dj-opacity" aria-hidden="true"><i style={{ width: `${opacityPct}%` }} /></span>
                  </dd>
                </div>
              </dl>

              {colors.length ? (
                <fieldset className="dj-colors">
                  <legend>{t("curtain.colors")}: <strong>{colorName}</strong></legend>
                  {colors.map((c, i) => (
                    <label key={i} className={i === color ? "is-active" : ""} title={text(c, locale)}>
                      <input type="radio" name="color" checked={i === color} onChange={() => setColor(i)} className="sr-only" />
                      <i style={{ background: c.hex || "#D0C2B4" }} />
                      <span className="sr-only">{text(c, locale)}</span>
                    </label>
                  ))}
                </fieldset>
              ) : null}

              {features.length ? (
                <ul className="dj-features">
                  {features.map((f, i) => <li key={i}>{text(f, locale)}</li>)}
                </ul>
              ) : null}

              <div className="dj-dims">
                <h2 className="dj-h4">{t("curtain.dims")}</h2>
                <p className="dj-muted text-sm">{t("curtain.dimsLead")}</p>
                <div className="dj-form-row">
                  <label className="dj-field">
                    <span>{t("curtain.width")}</span>
                    <input type="number" min="0" inputMode="numeric" dir="ltr" value={w} onChange={(e) => setW(e.target.value)} />
                  </label>
                  <label className="dj-field">
                    <span>{t("curtain.height")}</span>
                    <input type="number" min="0" inputMode="numeric" dir="ltr" value={h} onChange={(e) => setH(e.target.value)} />
                  </label>
                </div>
                {meters ? (
                  <p className="dj-estimate">
                    {t("curtain.fabricEstimate")}: <strong>{t("curtain.meters", { n: numText(meters, locale) })}</strong>
                  </p>
                ) : null}
                <p className="dj-note">{t("curtain.dimsNote")}</p>
              </div>

              <div className="dj-product-actions">
                {studio.whatsappHref ? (
                  <a className="dj-btn dj-btn-primary" href={withMessage(studio.whatsappHref, message)} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t("curtain.quote")}
                  </a>
                ) : null}
                <button type="button" className="dj-btn dj-btn-outline" onClick={() => setMeasureOpen(true)}>{t("curtain.measure")}</button>
              </div>
              <p className="dj-muted text-sm">
                {t("curtain.noPrice")}
                {studio.whatsappHref ? (
                  <> · <a className="dj-link" href={withMessage(studio.whatsappHref, message)} target="_blank" rel="noreferrer">{t("curtain.whatsapp")}</a></>
                ) : null}
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="dj-section dj-section-cream">
          <div className="dj-container">
            <h2 className="dj-h2">{t("curtain.related")}</h2>
            <div className="dj-products dj-products-4">
              {related.map((c) => <CurtainCard key={c.id} curtain={c} />)}
            </div>
          </div>
        </section>
      ) : null}

      <Lightbox images={gallery} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} alt={name} />
      <MeasureRequest
        open={measureOpen}
        onClose={() => setMeasureOpen(false)}
        model={[name, colorName].filter(Boolean).join(" — ")}
        size={width && height ? `${width}×${height} cm` : ""}
      />
    </div>
  );
}
