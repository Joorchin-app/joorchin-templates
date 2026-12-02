import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/lib/haven-i18n";
import { PROPERTIES } from "@/data/properties";
import { FAVORITES } from "@/lib/favorites";
import { useFavorites, publishToast } from "@/components/haven/HeartButton";
import PropertyCard from "@/components/haven/PropertyCard";
import Icon from "@/components/haven/Icon";

export default function Favorites() {
  const { locale, t } = useLang();
  const favs = useFavorites();
  const list = PROPERTIES.filter((p) => favs.includes(p.id));

  useEffect(() => {
    document.title = locale === "fa"
      ? "علاقه‌مندی‌های ذخیره‌شده — هیون ریلتی"
      : "Saved Favorites — Haven Realty Miami";
  }, [locale]);

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t("favorites.eyebrow")}</span>
          <h1>{t("favorites.title")}</h1>
          <p>{t("favorites.sub")}</p>
        </div>
      </section>
      <div className="container" style={{ padding: "52px 0 90px" }}>
        <div className="toolbar">
          <div className="result-count">
            {list.length ? t("favorites.considering", { n: list.length }) : t("favorites.none")}
          </div>
          {list.length ? (
            <button
              className="btn btn-outline-dark"
              onClick={() => { FAVORITES.clear(); publishToast(t("favorites.cleared")); }}
            >
              <Icon name="trash" /> {t("favorites.clear")}
            </button>
          ) : null}
        </div>
        {list.length ? (
          <div className="grid-cards">
            {list.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
        ) : (
          <div className="empty-state">
            <Icon name="heart" size={46} />
            <h3>{t("favorites.emptyT")}</h3>
            <p>{t("favorites.emptyP")}</p>
            <Link className="btn btn-gold" to="/listings">{t("favorites.explore")}</Link>
          </div>
        )}
      </div>
    </>
  );
}
