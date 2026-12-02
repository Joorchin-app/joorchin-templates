import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { image } from "@/lib/images";
import { useLang, fieldText } from "@/lib/haven-i18n";
import { PROPERTIES, NEIGHBORHOODS, AGENT, LOCS } from "@/data/properties";
import PropertyCard from "@/components/haven/PropertyCard";
import { useConsult } from "@/components/haven/ConsultModal";
import { fmtShortPrice } from "@/lib/format";
import Icon from "@/components/haven/Icon";

function HeroSearch() {
  const { locale, t } = useLang();
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    for (const k of ["location", "price", "beds", "type"]) {
      const v = String(fd.get(k) || "");
      if (v) params.set(k, v);
    }
    navigate(`/listings${params.toString() ? `?${params}` : ""}`);
  }
  return (
    <form className="search-panel" onSubmit={submit} aria-label={t("hero.search")}>
      <div className="search-grid">
        <div className="search-field">
          <label htmlFor="s-location">{t("hero.location")}</label>
          <select id="s-location" name="location" defaultValue="">
            <option value="">{t("hero.locationAll")}</option>
            {LOCS.map((l) => (
              <option key={l.id} value={l.id}>{fieldText(l, locale)}</option>
            ))}
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="s-price">{t("hero.price")}</label>
          <select id="s-price" name="price" defaultValue="">
            <option value="">{t("hero.priceAny")}</option>
            <option value="0-1">{t("hero.priceB1")}</option>
            <option value="1-3">{t("hero.price13")}</option>
            <option value="3-5">{t("hero.price35")}</option>
            <option value="5-10">{t("hero.price510")}</option>
            <option value="10-99">{t("hero.price10")}</option>
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="s-beds">{t("hero.beds")}</label>
          <select id="s-beds" name="beds" defaultValue="0">
            <option value="0">{t("hero.bedsAny")}</option>
            {[2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{t("listings.bedsN", { n })}</option>
            ))}
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="s-type">{t("hero.type")}</label>
          <select id="s-type" name="type" defaultValue="">
            <option value="">{t("hero.typeAll")}</option>
            <option value="penthouse">{t("type.penthouse")}</option>
            <option value="condominium">{t("type.condominium")}</option>
            <option value="single-family">{t("type.singleFamily")}</option>
            <option value="beach-house">{t("type.beachHouse")}</option>
            <option value="estate">{t("type.estate")}</option>
          </select>
        </div>
        <button className="search-submit" type="submit">
          <Icon name="search" /> {t("hero.search")}
        </button>
      </div>
    </form>
  );
}

export default function Home() {
  const { locale, t } = useLang();
  const { openConsult } = useConsult();

  useEffect(() => {
    document.title = locale === "fa"
      ? "هیون ریلتی — کنودومینیوم‌های لوکس و خانه‌های ساحلی میامی"
      : "Haven Realty — Luxury Condos & Beach Homes in Miami";
  }, [locale]);

  const featured = PROPERTIES.filter((p) => p.featured).slice(0, 6);
  const hoodLabel = (n) => n[locale]?.name ?? n.en.name;
  const hoodBlurb = (n) => n[locale]?.blurb ?? n.en.blurb;

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img src={image("hero")} alt={t("hero.credit")} />
        </div>
        <div className="hero-overlay" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">{t("hero.eyebrow")}</span>
            <h1>
              {locale === "fa" ? (
                <>
                  {t("hero.titleA")} <em>{t("hero.titleEm")}</em>
                  <br />
                  {t("hero.titleB")}
                </>
              ) : (
                <>
                  {t("hero.titleA")} <em>{t("hero.titleEm")}</em>
                  <br />
                  {t("hero.titleB")}
                </>
              )}
            </h1>
            <p>{t("hero.subtitle")}</p>
          </div>
          <HeroSearch />
        </div>
        <span className="hero-credit">{t("hero.credit")}</span>
      </section>

      {/* STATS */}
      <section className="stats-band">
        <div className="container stats-grid">
          {[
            ["v1", "l1"], ["v2", "l2"], ["v3", "l3"], ["v4", "l4"],
          ].map(([v, l], i) => (
            <div className={`stat reveal ${["", "d1", "d2", "d3"][i]}`} key={l}>
              <b><bdi>{t(`stats.${v}`)}</bdi></b>
              <small>{t(`stats.${l}`)}</small>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="section" id="featured">
        <div className="container">
          <div className="section-head split">
            <div className="sh-left">
              <span className="eyebrow">{t("featured.eyebrow")}</span>
              <h2>{t("featured.title")}</h2>
              <p>{t("featured.sub")}</p>
            </div>
            <Link className="btn-ghost" to="/listings">
              {t("featured.viewAll")} <Icon name="arrow" className="flip-rtl" />
            </Link>
          </div>
          <div className="grid-cards">
            {featured.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
          <div className="center-cta">
            <Link className="btn btn-outline-dark btn-lg" to="/listings">{t("featured.browse")}</Link>
          </div>
        </div>
      </section>

      {/* NEIGHBORHOODS */}
      <section className="section soft" id="neighborhoods">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow center">{t("hoods.eyebrow")}</span>
            <h2>{t("hoods.title")}</h2>
            <p>{t("hoods.sub")}</p>
          </div>
          <div className="hood-grid">
            {NEIGHBORHOODS.map((n, i) => (
              <Link key={n.id} className={`hood-card reveal ${["", "d1", "d2", "d3", "d4"][i]}`} to={`/listings?location=${n.id}`}>
                <img src={image(n.image)} alt={hoodLabel(n)} loading="lazy" />
                <div className="hood-body">
                  <span className="hood-med"><bdi>{t("hoods.median")} · {fmtShortPrice(n.median, locale)}</bdi></span>
                  <h3>{hoodLabel(n)}</h3>
                  <p className="hood-blurb">{hoodBlurb(n)}</p>
                  <span className="hood-link">{t("hoods.explore")} <Icon name="arrow" className="flip-rtl" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AGENT */}
      <section className="section" id="agent">
        <div className="container agent-split">
          <div className="agent-photo-wrap reveal">
            <div className="agent-photo">
              <img src={image(AGENT.image)} alt={t("property.agentAlt")} />
            </div>
            <div className="agent-badge">
              <Icon name="shield" />
              <span><b>{t("agent.badgeT")}</b><small>{t("agent.badgeS")}</small></span>
            </div>
          </div>
          <div className="agent-content reveal d1">
            <span className="eyebrow">{t("agent.eyebrow")}</span>
            <h2>{locale === "fa" ? AGENT.nameFa : AGENT.name}</h2>
            <span className="agent-role">{t("agent.role")}</span>
            <p>{t("agent.p1")}</p>
            <p>{t("agent.p2")}</p>
            <blockquote className="agent-quote">"{t("agent.quote")}"</blockquote>
            <div className="agent-stats">
              {AGENT.stats.map((s) => (
                <div className="agent-stat" key={s.en}>
                  <b><bdi>{locale === "fa" ? s.vf : s.v}</bdi></b>
                  <small>{s[locale] ?? s.en}</small>
                </div>
              ))}
            </div>
            <div className="agent-cta">
              <button className="btn btn-gold" onClick={openConsult}>{t("agent.work")}</button>
              <Link className="btn btn-outline-dark" to="/listings">{t("agent.view")}</Link>
            </div>
            <span className="sig" style={locale === "fa" ? { transform: "none", fontFamily: "inherit", fontStyle: "normal" } : undefined}>
              {locale === "fa" ? AGENT.nameFa : AGENT.name}
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band" id="contact">
        <div className="container">
          <span className="eyebrow center">{t("cta.eyebrow")}</span>
          <h2>
            {t("cta.titleA")} <em>{t("cta.titleEm")}</em>
          </h2>
          <p>{t("cta.sub")}</p>
          <div className="cta-actions">
            <button className="btn btn-gold btn-lg" onClick={openConsult}>{t("cta.schedule")}</button>
            <a className="btn btn-outline-light btn-lg" href={`tel:${AGENT.phone}`}>
              <Icon name="phone" /> <bdi>{AGENT.phoneDisplay}</bdi>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
