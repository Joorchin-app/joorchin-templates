import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLang, fieldText } from "@/lib/haven-i18n";
import { PROPERTIES, LOCS, locById } from "@/data/properties";
import { FAVORITES } from "@/lib/favorites";
import { useFavorites } from "@/components/haven/HeartButton";
import PropertyCard from "@/components/haven/PropertyCard";
import MapView from "@/components/haven/MapView";
import Icon from "@/components/haven/Icon";

const PRICE_STEPS = [1e6, 2e6, 3e6, 5e6, 7.5e6, 1e7, 1.5e7];

function applyFilters(state, favs) {
  let list = PROPERTIES.filter((p) => {
    if (state.location && p.locationId !== state.location) return false;
    if (state.type && p.typeId !== state.type) return false;
    if (state.min && p.price < +state.min) return false;
    if (state.max && p.price > +state.max) return false;
    if (state.beds && p.beds < state.beds) return false;
    if (state.savedOnly && !favs.includes(p.id)) return false;
    return true;
  });
  switch (state.sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "sqft": list.sort((a, b) => b.sqft - a.sqft); break;
    case "new": list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
  return list;
}

export default function Listings() {
  const { locale, t } = useLang();
  const favs = useFavorites();
  const [searchParams, setSearchParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);

  // Initial state from URL (hero search, footer links)
  const [state, setState] = useState(() => {
    const price = searchParams.get("price") || "";
    const [a, b] = price.split("-").map((v) => (parseInt(v, 10) || 0) * 1e6);
    return {
      location: searchParams.get("location") || "",
      type: searchParams.get("type") || "",
      beds: parseInt(searchParams.get("beds"), 10) || 0,
      min: a ? String(a) : "",
      max: b && b < 99e6 ? String(b) : "",
      savedOnly: false,
      sort: "featured",
      view: searchParams.get("view") === "map" ? "map" : "grid",
    };
  });

  useEffect(() => {
    document.title = locale === "fa"
      ? "ملک‌های میامی — هیون ریلتی"
      : "Property Listings — Haven Realty Miami";
  }, [locale]);

  // Keep the URL in sync (shareable filter states)
  useEffect(() => {
    const params = new URLSearchParams();
    if (state.location) params.set("location", state.location);
    if (state.type) params.set("type", state.type);
    if (state.beds) params.set("beds", String(state.beds));
    if (state.min || state.max) {
      const a = state.min ? String(+state.min / 1e6) : "0";
      const b = state.max ? String(+state.max / 1e6) : "99";
      params.set("price", `${a}-${b}`);
    }
    if (state.view === "map") params.set("view", "map");
    setSearchParams(params, { replace: true });
  }, [state, setSearchParams]);

  const list = useMemo(() => applyFilters(state, favs), [state, favs]);
  const set = (patch) => setState((s) => ({ ...s, ...patch }));
  const locName = (id) => fieldText(locById(id), locale);

  function resetAll() {
    setState({ location: "", type: "", beds: 0, min: "", max: "", savedOnly: false, sort: state.sort, view: state.view });
  }

  const countLine = list.length
    ? t("listings.showing", { n: list.length }) +
      (state.location ? t("listings.in", { x: locName(state.location) }) : ` ${t("listings.across")}`)
    : t("listings.showing", { n: 0 });

  return (
    <>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">{t("listings.eyebrow")}</span>
          <h1>{t("listings.title")}</h1>
          <p>{t("listings.sub")}</p>
        </div>
      </section>

      <div className="container listings-layout">
        <aside className={`filters ${drawer ? "open" : ""}`} aria-label={t("listings.refine")}>
          <div className="filters-head">
            <h3>{t("listings.refine")}</h3>
            <button className="filters-reset" type="button" onClick={resetAll}>
              {t("listings.reset")} <Icon name="reset" />
            </button>
          </div>
          <div className="filter-group">
            <label htmlFor="f-location">{t("listings.location")}</label>
            <div className="select-wrap">
              <select id="f-location" value={state.location} onChange={(e) => set({ location: e.target.value })}>
                <option value="">{t("listings.allLocations")}</option>
                {LOCS.map((l) => (
                  <option key={l.id} value={l.id}>{fieldText(l, locale)}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="filter-group">
            <label>{t("listings.priceRange")}</label>
            <div className="price-row">
              <div className="select-wrap">
                <select aria-label="Min" value={state.min} onChange={(e) => set({ min: e.target.value })}>
                  <option value="">{t("listings.noMin")}</option>
                  {PRICE_STEPS.slice(0, 6).map((v) => (
                    <option key={v} value={v}>{"$" + Intl.NumberFormat("en-US").format(v)}</option>
                  ))}
                </select>
              </div>
              <div className="select-wrap">
                <select aria-label="Max" value={state.max} onChange={(e) => set({ max: e.target.value })}>
                  <option value="">{t("listings.noMax")}</option>
                  {PRICE_STEPS.map((v) => (
                    <option key={v} value={v}>{"$" + Intl.NumberFormat("en-US").format(v)}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="filter-group">
            <label htmlFor="f-type">{t("listings.propertyType")}</label>
            <div className="select-wrap">
              <select id="f-type" value={state.type} onChange={(e) => set({ type: e.target.value })}>
                <option value="">{t("listings.allTypes")}</option>
                <option value="penthouse">{t("type.penthouse")}</option>
                <option value="condominium">{t("type.condominium")}</option>
                <option value="single-family">{t("type.singleFamily")}</option>
                <option value="beach-house">{t("type.beachHouse")}</option>
                <option value="estate">{t("type.estate")}</option>
              </select>
            </div>
          </div>
          <div className="filter-group">
            <label>{t("listings.bedrooms")}</label>
            <div className="seg">
              {[0, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" className={state.beds === n ? "on" : ""}
                  onClick={() => set({ beds: n })}>
                  {n === 0 ? t("listings.bedsAny") : t("listings.bedsN", { n })}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <button
              type="button"
              className={`switch-row ${state.savedOnly ? "on" : ""}`}
              role="switch"
              aria-checked={state.savedOnly}
              onClick={() => set({ savedOnly: !state.savedOnly })}
            >
              <span><Icon name="heart" /> {t("listings.savedOnly")}</span>
              <span className="switch" />
            </button>
          </div>
          <button className="btn btn-gold btn-block" type="button" onClick={() => setDrawer(false)}>
            {t("listings.showResults")}
          </button>
        </aside>
        <div className={`filter-drawer-overlay ${drawer ? "show" : ""}`} onClick={() => setDrawer(false)} />

        <main aria-label={t("listings.title")}>
          <div className="toolbar">
            <div className="result-count">{countLine}</div>
            <div className="toolbar-right">
              <button className="btn btn-outline-dark btn-filter-mobile" onClick={() => setDrawer(true)}>
                <Icon name="sliders" /> {t("listings.filters")}
              </button>
              <div className="sort-wrap">
                <label htmlFor="f-sort">{t("listings.sort")}</label>
                <select id="f-sort" value={state.sort} onChange={(e) => set({ sort: e.target.value })}>
                  <option value="featured">{t("listings.sortFeatured")}</option>
                  <option value="new">{t("listings.sortNew")}</option>
                  <option value="price-asc">{t("listings.sortPriceAsc")}</option>
                  <option value="price-desc">{t("listings.sortPriceDesc")}</option>
                  <option value="sqft">{t("listings.sortSqft")}</option>
                </select>
              </div>
              <div className="view-toggle" role="tablist" aria-label="View mode">
                <button className={state.view === "grid" ? "on" : ""} onClick={() => set({ view: "grid" })}>
                  <Icon name="grid" /> {t("listings.grid")}
                </button>
                <button className={state.view === "map" ? "on" : ""} onClick={() => set({ view: "map" })}>
                  <Icon name="map" /> {t("listings.map")}
                </button>
              </div>
            </div>
          </div>

          {state.view === "grid" ? (
            list.length ? (
              <div className="grid-cards">
                {list.map((p) => <PropertyCard key={p.id} p={p} />)}
              </div>
            ) : (
              <div className="empty-state">
                <Icon name="search" size={46} />
                <h3>{t("listings.emptyT")}</h3>
                <p>{t("listings.emptyP")}</p>
                <button className="btn btn-outline-gold" type="button" onClick={resetAll}>{t("listings.emptyBtn")}</button>
              </div>
            )
          ) : (
            <MapView list={list} />
          )}
        </main>
      </div>
    </>
  );
}
