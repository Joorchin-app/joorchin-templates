/**
 * Danjeh Home — exclusive curtain boutique.
 * A self-contained luxury catalog: collections (sheer / blackout / modern /
 * classic / linen), style & light guide, product grid, fabric & texture
 * gallery with colour variations, the ordering process and quotation / on-site
 * measuring / WhatsApp ordering. No fixed prices — every order is bespoke.
 */
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/lib/danjeh-i18n";
import { filterLabel, img, matchesFilter, numText, text, withMessage } from "@/site/shared";
import { useCurtainFilters, useCurtains, useFabrics, useStudio } from "@/site/content";
import { SectionHead, usePageMeta } from "@/components/danjeh/kit";
import { CurtainCard } from "@/components/danjeh/sections";
import MeasureRequest from "@/components/danjeh/MeasureRequest";

export default function Curtains() {
  const { locale, t, tArray } = useLang();
  usePageMeta(t("seo.curtains"), t("seo.curtainsDesc"), img("curtain-hero"));
  const studio = useStudio();
  const { items } = useCurtains();
  const { items: fabrics } = useFabrics();
  const filters = useCurtainFilters();
  const [params, setParams] = useSearchParams();
  const [measureOpen, setMeasureOpen] = useState(false);
  const active = filters.find((f) => f.slug === params.get("collection")) || filters[0];
  const visible = useMemo(() => items.filter((c) => matchesFilter(c, active, "collection")), [items, active]);

  const choose = (slug) => {
    const next = new URLSearchParams(params);
    if (slug === "all") next.delete("collection");
    else next.set("collection", slug);
    setParams(next, { replace: true });
    document.getElementById("dj-catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="dj-boutique">
      <header className="dj-boutique-hero">
        <div className="dj-boutique-hero-media">
          <img src={img("curtain-hero", { width: 2000 })} alt="" aria-hidden="true" data-parallax="0.06" fetchPriority="high" />
        </div>
        <div className="dj-container dj-boutique-hero-inner">
          <span className="dj-eyebrow dj-eyebrow-light">{t("curtainsPage.eyebrow")}</span>
          <h1 className="dj-hero-title">{t("curtainsPage.title")}</h1>
          <p className="dj-hero-sub">{t("curtainsPage.desc")}</p>
          <div className="dj-actions">
            <a href="#dj-catalog" className="dj-btn dj-btn-light">{t("curtainsPage.browse")}</a>
            <button type="button" className="dj-btn dj-btn-outline-light" onClick={() => setMeasureOpen(true)}>{t("curtainsPage.measureCta")}</button>
          </div>
        </div>
      </header>

      <section className="dj-section dj-section-cream">
        <div className="dj-container">
          <SectionHead eyebrow={t("curtainsPage.stylesEyebrow")} title={t("curtainsPage.stylesTitle")} />
          <div className="dj-styles">
            {tArray("curtainsPage.styles").map((s) => (
              <button type="button" key={s.slug} className="dj-style" onClick={() => choose(s.slug)} data-reveal>
                <img
                  src={img({ modern: "fabric-linen", classic: "fabric-velvet", sheer: "curtain-sheer", blackout: "curtain-blackout" }[s.slug], { width: 700 })}
                  alt=""
                  loading="lazy"
                />
                <span className="dj-style-body"><strong>{s.title}</strong><small>{s.desc}</small></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="dj-section" id="dj-catalog">
        <div className="dj-container">
          <div className="dj-toolbar">
            <div className="dj-filters" role="group" aria-label={t("curtainsPage.collections")}>
              {filters.map((f) => (
                <button
                  type="button"
                  key={f.slug}
                  className={`dj-filter ${f.slug === active.slug ? "is-active" : ""}`}
                  aria-pressed={f.slug === active.slug}
                  onClick={() => choose(f.slug)}
                >
                  {filterLabel(f, locale)}
                </button>
              ))}
            </div>
            <p className="dj-count" aria-live="polite">{t("curtainsPage.count", { n: numText(visible.length, locale) })}</p>
          </div>
          {visible.length ? (
            <div className="dj-products">
              {visible.map((c) => <CurtainCard key={c.id} curtain={c} />)}
            </div>
          ) : (
            <div className="dj-empty"><p>{t("curtainsPage.empty")}</p></div>
          )}
        </div>
      </section>

      <section className="dj-section dj-section-ink">
        <div className="dj-container">
          <SectionHead eyebrow={t("curtainsPage.fabricsEyebrow")} title={t("curtainsPage.fabricsTitle")} lead={t("curtainsPage.fabricsLead")} />
          <div className="dj-fabrics">
            {fabrics.map((f) => (
              <figure key={f.id} className="dj-fabric" data-reveal>
                <div className="dj-fabric-media"><img src={img(f.image, { width: 700 })} alt={text(f.name, locale)} loading="lazy" /></div>
                <figcaption>
                  <strong>{text(f.name, locale)}</strong>
                  <small>{text(f.texture, locale)}</small>
                  {Array.isArray(f.colors) ? (
                    <span className="dj-swatches" aria-label={t("curtainsPage.colors")}>
                      {f.colors.map((c, i) => <i key={i} style={{ background: c.hex || "#D0C2B4" }} title={text(c, locale)} />)}
                    </span>
                  ) : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="dj-section">
        <div className="dj-container">
          <SectionHead eyebrow={t("curtainsPage.processEyebrow")} title={t("curtainsPage.processTitle")} />
          <ol className="dj-process">
            {tArray("curtainsPage.process").map((step, i) => (
              <li key={i} data-reveal>
                <span className="dj-step-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dj-section dj-curtains-band">
        <div className="dj-container dj-quote" data-reveal>
          <div>
            <h2 className="dj-h2">{t("curtainsPage.priceTitle")}</h2>
            <p className="dj-lead">{t("curtainsPage.priceLead")}</p>
          </div>
          <div className="dj-actions">
            <button type="button" className="dj-btn dj-btn-light" onClick={() => setMeasureOpen(true)}>{t("curtain.measure")}</button>
            {studio.whatsappHref ? (
              <a className="dj-btn dj-btn-outline-light" href={withMessage(studio.whatsappHref, t("curtain.waGeneral"))} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" /> {t("curtain.whatsapp")}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <MeasureRequest open={measureOpen} onClose={() => setMeasureOpen(false)} />
    </div>
  );
}
