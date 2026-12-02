import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { image } from "@/lib/images";
import { formatMoney } from "@/lib/money";
import { useT } from "@/lib/store-i18n";
import { PRODUCTS, SHOP } from "@/data/catalog";
import { ProductCard } from "@/components/tt/bits.jsx";

const COLLECTIONS = [
  { to: "/shop?gender=Men", img: "collection-men", titleKey: "nav.men", subKey: "collections.menSub" },
  { to: "/shop?gender=Women", img: "collection-women", titleKey: "nav.women", subKey: "collections.womenSub" },
  { to: "/shop?cat=Accessories", img: "collection-accessories", titleKey: "nav.accessories", subKey: "collections.accSub" },
];

const IG_TILES = [
  { img: "ig-1", likes: 986 },
  { img: "ig-2", likes: 742 },
  { img: "p-hoodie", likes: 1200 },
  { img: "p-dress", likes: 3200 },
  { img: "collection-men", likes: 1800 },
  { img: "p-tee-2", likes: 2400 },
];

const VALUES = [
  { icon: "leaf", titleKey: "values.orgTitle", textKey: "values.orgText", statKey: "values.orgStat", tone: "sage" },
  { icon: "award", titleKey: "values.fairTitle", textKey: "values.fairText", statKey: "values.fairStat", tone: "terra" },
  { icon: "globe", titleKey: "values.carbonTitle", textKey: "values.carbonText", statKey: "values.carbonStat", tone: "sand" },
];

function ValueIcon({ name }) {
  const paths = {
    leaf: <><path d="M5.5 18.5C5 10.5 11 4.9 19.5 4.9c0 8.6-5.8 14.3-14 13.6Z" /><path d="M5.5 18.5C8.8 12.4 12.6 9 17 7.3" /></>,
    award: <><circle cx="12" cy="9" r="5" /><path d="m8.8 13.4-1.9 5.9 5.1-2.5 5.1 2.5-1.9-5.9" /></>,
    globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.3 3.9 5 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5-3.9-8.5s1.3-6.2 3.9-8.5Z" /></>,
  };
  return (
    <svg className="ic ic--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Bestsellers() {
  const { t, locale } = useT();
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const bestsellers = PRODUCTS.filter((p) => p.badge === "Bestseller");

  const sync = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft); // RTL-safe: scrollLeft is negative in RTL
    setAtStart(pos < 10);
    setAtEnd(pos > max - 10);
  };

  useEffect(() => {
    sync();
  }, [locale]);

  function scroll(direction) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild;
    const step = (card ? card.getBoundingClientRect().width : 300) + 16;
    // In RTL "next" items live to the left, so the sign flips.
    const sign = document.documentElement.dir === "rtl" ? -1 : 1;
    el.scrollBy({ left: direction * sign * step, behavior: "smooth" });
  }

  return (
    <section className="section" id="bestsellers" style={{ paddingTop: 0 }}>
      <div className="wrap section-head">
        <div>
          <p className="eyebrow">{t("best.eyebrow")}</p>
          <h2>{t("best.title")}</h2>
        </div>
        <div className="carousel-nav">
          <button type="button" className="icon-btn" onClick={() => scroll(-1)} disabled={atStart} aria-label="←">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          </button>
          <button type="button" className="icon-btn" onClick={() => scroll(1)} disabled={atEnd} aria-label="→">
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <div className="carousel-viewport">
        <div className="carousel-track no-scrollbar" ref={trackRef} onScroll={sync} aria-label={t("best.title")}>
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, num } = useT();
  const location = useLocation();
  const valuesRef = useRef(null);
  const free = formatMoney(SHOP.freeShip, "IRT");

  useEffect(() => {
    document.title = t("doc.home");
  }, [t]);

  // "Our story" links scroll to the values section on the homepage.
  useEffect(() => {
    if (location.state?.scrollTo === "values") {
      valuesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.state]);

  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">{t("home.eyebrow")}</p>
            <h1 className="hero__title" dangerouslySetInnerHTML={{ __html: t("home.title") }} />
            <p className="hero__sub">{t("home.sub")}</p>
            <div className="hero__cta">
              <Link className="btn btn--primary" to="/shop">
                {t("home.ctaShop")}
              </Link>
              <Link className="btn btn--ghost" to="/" state={{ scrollTo: "values" }}>
                {t("home.ctaStory")}
              </Link>
            </div>
            <ul className="hero__trust" role="list">
              <li>{t("home.trustReviews")}</li>
              <li>{t("home.trustShip", { free })}</li>
              <li>{t("home.trustReturns")}</li>
            </ul>
          </div>
          <div className="hero__media">
            <img src={image("hero", { width: 1200, format: "webp" })} alt={t("home.heroAlt")} />
            <div className="hero__chip">
              <span className="chip-ic">
                <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5.5 18.5C5 10.5 11 4.9 19.5 4.9c0 8.6-5.8 14.3-14 13.6Z" /><path d="M5.5 18.5C8.8 12.4 12.6 9 17 7.3" /></svg>
              </span>
              <div>
                <strong>{t("home.chipTitle")}</strong>
                <span>{t("home.chipSub")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" id="collections">
        <div className="section-head">
          <div>
            <p className="eyebrow">{t("collections.eyebrow")}</p>
            <h2>{t("collections.title")}</h2>
          </div>
          <Link className="link-arrow" to="/shop">
            {t("common.viewAll")}
          </Link>
        </div>
        <div className="collections">
          {COLLECTIONS.map((c) => (
            <Link className="collection-card" key={c.to} to={c.to}>
              <img src={image(c.img, { width: 900, format: "webp" })} alt={t(c.titleKey)} loading="lazy" />
              <div className="collection-card__label">
                <span>{t(c.titleKey)}</span>
                <em>{t(c.subKey)}</em>
              </div>
              <span className="go">
                <svg className="ic ic--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Bestsellers />

      <section className="section wrap" id="values" ref={valuesRef}>
        <div className="section-head center">
          <p className="eyebrow">{t("values.eyebrow")}</p>
          <h2>{t("values.title")}</h2>
          <p className="section-sub">{t("values.sub")}</p>
        </div>
        <div className="values">
          {VALUES.map((v) => (
            <article className="value-card" key={v.titleKey}>
              <div className={`value-card__icon icon--${v.tone}`}>
                <ValueIcon name={v.icon} />
              </div>
              <h3>{t(v.titleKey)}</h3>
              <p>{t(v.textKey)}</p>
              <span className="value-card__stat">{t(v.statKey)}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="gallery" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="eyebrow">{t("ig.eyebrow")}</p>
            <h2>{t("ig.title")}</h2>
          </div>
          <a
            className="link-arrow"
            href="#gallery"
            onClick={(e) => e.preventDefault()}
            title={t("ig.toast")}
          >
            {t("ig.follow")}
          </a>
        </div>
        <div className="ig-grid">
          {IG_TILES.map((tile) => (
            <figure className="ig-tile" key={tile.img}>
              <img src={image(tile.img, { width: 700, format: "webp" })} alt={t("ig.title")} loading="lazy" />
              <figcaption className="ig-tile__overlay">
                <span className="in">
                  <svg className="ic ic--sm" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M12 20.5C7 16.9 3.8 13.6 3.8 9.9 3.8 7 6 5 8.5 5c1.6 0 2.9.8 3.5 2 .6-1.2 1.9-2 3.5-2 2.5 0 4.7 2 4.7 4.9 0 3.7-3.2 7-8.2 10.6Z" /></svg>
                  {num(tile.likes)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
