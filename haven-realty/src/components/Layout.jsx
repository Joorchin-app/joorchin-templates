import { useEffect, useState } from "react";
import { useContactInfo } from "@/api/plugins/contact-info";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { HavenI18nProvider, useLang } from "@/lib/haven-i18n";
import { useFavorites, ToastHost } from "@/components/haven/HeartButton";
import { ConsultProvider, useConsult } from "@/components/haven/ConsultModal";
import { LOCS } from "@/data/properties";
import Icon from "@/components/haven/Icon";

function Logo() {
  const { t } = useLang();
  return (
    <Link className="brand" to="/" aria-label="Haven Realty">
      <span className="logo-mark">H</span>
      <span className="brand-text">
        <span className="brand-name">{t("brand.name")}</span>
        <span className="brand-sub">{t("brand.sub")}</span>
      </span>
    </Link>
  );
}

function Header() {
  const { locale, toggleLocale, t } = useLang();
  const favs = useFavorites();
  const { openConsult } = useConsult();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Primary">
          <ul>
            <li><NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>{t("nav.home")}</NavLink></li>
            <li><NavLink to="/listings" className={({ isActive }) => (isActive ? "active" : "")}>{t("nav.listings")}</NavLink></li>
            <li><Link to="/#neighborhoods">{t("nav.neighborhoods")}</Link></li>
            <li><Link to="/#agent">{t("nav.about")}</Link></li>
            <li>
              <NavLink to="/favorites" className={({ isActive }) => (isActive ? "active fav-link" : "fav-link")}>
                <Icon name="heart" />
                {t("nav.favorites")}
                <span className={`fav-count ${favs.length ? "show" : ""}`}><bdi>{favs.length}</bdi></span>
              </NavLink>
            </li>
          </ul>
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLocale}
            aria-label={locale === "en" ? "Switch to Persian" : "تغییر به انگلیسی"}
            title={locale === "en" ? "فارسی" : "English"}
          >
            <span className={`lang-opt ${locale === "en" ? "on" : ""}`}>EN</span>
            <span className="lang-sep">/</span>
            <span className={`lang-opt ${locale === "fa" ? "on" : ""}`}>فا</span>
          </button>
          <button className="btn btn-outline-dark btn-consult" onClick={openConsult}>{t("nav.consult")}</button>
          <button className="nav-burger" aria-label="Menu" onClick={() => setOpen((v) => !v)}><span className="bars" /></button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { byKind, channels } = useContactInfo();
  const footerEmail = (byKind.email && byKind.email[0]) || channels.find((c) => c.group === "email") || null;
  const { locale, t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <Logo />
            <p>{t("footer.about")}</p>
            <div className="social-row">
              <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></svg></a>
              <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M14 8h3V4.5h-3A4.5 4.5 0 0 0 9.5 9v3H6.5v3.5h3V21H13v-5.5h3.2l.8-3.5H13V9a1 1 0 0 1 1-1Z" /></svg></a>
              <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V17M8 7.2v.2M12 17v-4a2.2 2.2 0 0 1 4.4 0v4" /></svg></a>
            </div>
          </div>
          <div className="footer-col">
            <h4 className="footer-h">{t("footer.explore")}</h4>
            <ul>
              <li><Link to="/listings">{t("footer.all")}</Link></li>
              <li><Link to="/listings?type=penthouse">{t("footer.penthouses")}</Link></li>
              <li><Link to="/listings?type=beach-house">{t("footer.beach")}</Link></li>
              <li><Link to="/favorites">{t("footer.favs")}</Link></li>
              <li><Link to="/#agent">{t("footer.aboutHaven")}</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-h">{t("footer.neighborhoods")}</h4>
            <ul>
              {LOCS.slice(0, 5).map((l) => (
                <li key={l.id}><Link to={`/listings?location=${l.id}`}>{field(l, locale)}</Link></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-h">{t("footer.contact")}</h4>
            <ul className="footer-contact">
              <li><Icon name="pin" /><span>{t("footer.address")}</span></li>
              <li><Icon name="phone" /><a href="tel:+13055550140"><bdi>(305) 555-0140</bdi></a></li>
              {footerEmail ? (
                <li><Icon name="mail" /><a href={footerEmail.href || `mailto:${footerEmail.value}`}><bdi dir="ltr">{footerEmail.value}</bdi></a></li>
              ) : null}
              <li><Icon name="clock" /><span>{t("footer.hours")}</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© <bdi>{year}</bdi> {t("footer.rights")} · {t("footer.license")}</span>
          <span className="eqh">
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M6 26V14l10-8 10 8v12H6Z" /><path d="M6 26h20M6 22h20M6 18h20" /></svg>
            {t("footer.eqh")}
          </span>
        </div>
      </div>
    </footer>
  );
}

function field(l, locale) {
  return l[locale] ?? l.en;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout({ children }) {
  // The platform passes <Outlet /> as children; both conventions are supported.
  return (
    <HavenI18nProvider>
      <ConsultProvider>
        <div className="haven-site">
          <Header />
          <ScrollToTop />
          <main>{children || <Outlet />}</main>
          <Footer />
          <ToastHost />
        </div>
      </ConsultProvider>
    </HavenI18nProvider>
  );
}
