import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { image } from "@/lib/images";
import { useLang, fieldText } from "@/lib/haven-i18n";
import { PROPERTIES, locById } from "@/data/properties";
import { fmtNum } from "@/lib/format";
import PropertyCard from "@/components/haven/PropertyCard";
import Gallery from "@/components/haven/Gallery";
import MortgageCalculator from "@/components/haven/MortgageCalculator";
import VirtualTour from "@/components/haven/VirtualTour";
import ViewingForm from "@/components/haven/ViewingForm";
import { HeartButton } from "@/components/haven/HeartButton";
import { useConsult } from "@/components/haven/ConsultModal";
import Icon from "@/components/haven/Icon";

function NotFound({ t }) {
  return (
    <div className="container empty-state" style={{ padding: "110px 0" }}>
      <Icon name="search" size={46} />
      <h3>{t("property.notFoundT")}</h3>
      <p>{t("property.notFoundP")}</p>
      <Link className="btn btn-gold" to="/listings">{t("property.notFoundBtn")}</Link>
    </div>
  );
}

export default function Property() {
  const { locale, t } = useLang();
  const { id } = useParams();
  const prop = PROPERTIES.find((p) => p.id === id);
  const [tour, setTour] = useState(false);
  const { openConsult } = useConsult();

  useEffect(() => {
    if (!prop) return;
    const name = prop[lang].name;
    document.title = locale === "fa" ? `${name} — هیون ریلتی` : `${name} — Haven Realty`;
  }, [prop, locale]);

  if (!prop) return <NotFound t={t} />;

  const loc = locById(prop.locationId);
  const typeName = t(`type.${prop.typeId.replace("single-family", "singleFamily").replace("beach-house", "beachHouse")}`);
  const lang = locale === "fa" ? "fa" : "en";
  const name = prop[lang].name;
  const desc = (prop[lang]?.description ?? []).join(" ");
  const amenities = prop[lang]?.amenities ?? [];
  const similar = PROPERTIES
    .filter((p) => p.id !== prop.id && (p.locationId === prop.locationId || p.typeId === prop.typeId))
    .slice(0, 3);

  const facts = [
    [prop.beds, "common.beds"], [prop.baths, "common.baths"],
    [fmtNum(prop.sqft, locale), "common.sqft"], [prop.year, "property.built"],
  ];

  const extraFacts = [
    ["property.hoa", prop.hoa ? `$${fmtNum(prop.hoa, locale)}/mo` : "—"],
    ["property.garage", prop.garage ? fieldText(prop.garage, locale) : "—"],
    ["property.floor", prop.floor ? fieldText(prop.floor, locale) : "—"],
    ["property.lot", prop.lot ? `${fmtNum(prop.lot, locale)} ${t("common.sqft")}` : "—"],
    ["property.type", typeName],
    ["property.neighborhood", fieldText(loc, locale)],
  ];

  return (
    <>
      <section className="prop-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">{t("nav.home")}</Link>
            <span>/</span>
            <Link to="/listings">{t("nav.listings")}</Link>
            <span>/</span>
            <em>{name}</em>
          </nav>
          <div className="prop-hero-row">
            <div>
              <div className="prop-tags">
                {prop[lang].tag ? <span className="card-tag">{prop[lang].tag}</span> : null}
                <span className="card-tag ghost">{typeName}</span>
                {prop.isNew ? <span className="card-tag card-tag-new">{t("card.new")}</span> : null}
              </div>
              <h1>{name}</h1>
              <p className="prop-addr">
                <Icon name="pin" /> <span><bdi dir="ltr">{prop.address}</bdi> · {fieldText(loc, locale)}</span>
              </p>
            </div>
            <div className="prop-price-box">
              <span className="prop-price"><bdi>{`$${fmtNum(prop.price, locale)}`}</bdi></span>
              <span className="prop-price-note">{t("property.priceNote")}</span>
              <div className="prop-actions">
                <button className="btn btn-gold" onClick={() => document.getElementById("viewing")?.scrollIntoView({ behavior: "smooth", block: "center" })}>
                  {t("property.schedule")}
                </button>
                <HeartButton id={prop.id} className="heart-lg" label={t("property.saveListing")} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container prop-layout">
        <div className="prop-main">
          <Gallery prop={prop} />

          <div className="prop-headrow">
            <div className="spec-strip">
              {facts.map(([v, key]) => (
                <div className="spec" key={key}>
                  <Icon name={key === "common.beds" ? "bed" : key === "common.baths" ? "bath" : key === "common.sqft" ? "area" : "home"} />
                  <b><bdi>{v}</bdi></b>
                  <small>{t(key)}</small>
                </div>
              ))}
            </div>
            <div className="tour-cta-row">
              <button className="btn btn-outline-dark tour-btn" onClick={() => setTour(true)}>
                <Icon name="tour" /> {t("property.tour")}
              </button>
              <span className="pano-note"><Icon name="expand" /> {t("property.tourHud")}</span>
            </div>
          </div>

          <section className="prop-section">
            <h2>{t("property.about")}</h2>
            <p className="prop-desc">{desc}</p>
            <div className="facts-grid">
              {extraFacts.map(([k, v]) => (
                <div className="fact" key={k}>
                  <small>{t(k)}</small>
                  <b><bdi>{v}</bdi></b>
                </div>
              ))}
            </div>
          </section>

          <section className="prop-section" id="amenities">
            <h2>{t("property.amenities")}</h2>
            <ul className="amenities">
              {amenities.map((a) => (
                <li key={a}><span className="amen-check"><Icon name="check" /></span>{a}</li>
              ))}
            </ul>
          </section>

          <section className="prop-section agent-strip">
            <div className="agent-avatar"><img src={image("agent")} alt="" /></div>
            <div className="agent-strip-body">
              <b>{locale === "fa" ? "ایزابل دلگادو" : "Isabelle Delgado"}</b>
              <small>{t("agent.role")}</small>
              <div className="agent-strip-cta">
                <a className="btn btn-outline-dark" href="tel:+13055550140"><Icon name="phone" /> <bdi>(305) 555-0140</bdi></a>
                <button className="btn btn-outline-gold" onClick={openConsult}><Icon name="mail" /> {t("property.emailAgent")}</button>
              </div>
            </div>
          </section>

          <section className="prop-section" id="viewing">
            <h2>{t("property.viewing")}</h2>
            <p className="viewing-sub">{t("property.viewingSub")}</p>
            <div className="viewing-grid">
              <div className="viewing-info">
                <span className="tour-mini" style={{ backgroundImage: `url(${image(prop.images[prop.pano || 0])})` }}>
                  <button className="btn btn-light tour-mini-btn" onClick={() => setTour(true)}>
                    <Icon name="tour" /> {t("property.virtualTour")}
                  </button>
                </span>
                <ul className="viewing-points">
                  <li><Icon name="check" /> {t("property.point1")}</li>
                  <li><Icon name="check" /> {t("property.point2")}</li>
                  <li><Icon name="check" /> {t("property.point3")}</li>
                </ul>
              </div>
              <div className="side-card">
                <h3>{t("property.formTitle")}</h3>
                <ViewingForm prop={prop} />
              </div>
            </div>
          </section>

          <section className="prop-section calc-inline">
            <h2>{t("property.calcTitle")}</h2>
            <MortgageCalculator prop={prop} />
          </section>
        </div>

        <aside className="prop-side">
          <div className="side-card sticky">
            <MortgageCalculator prop={prop} />
          </div>
        </aside>
      </div>

      {similar.length ? (
        <section className="section soft">
          <div className="container">
            <div className="section-head split">
              <div>
                <span className="eyebrow">{t("property.similarEyebrow")}</span>
                <h2>{t("property.similar")}</h2>
              </div>
              <Link className="btn-ghost" to="/listings">{t("featured.viewAll")} <Icon name="arrow" className="flip-rtl" /></Link>
            </div>
            <div className="grid-cards">
              {similar.map((p) => <PropertyCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>
      ) : null}

      {tour ? <VirtualTour prop={prop} onClose={() => setTour(false)} /> : null}
    </>
  );
}
