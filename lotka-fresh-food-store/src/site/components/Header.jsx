import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpLeft, Menu, ShoppingBag, UserRound, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useSiteLanguage } from "@/site/lib/i18n";
import Logo from "@/site/components/Logo";

const NAV_ITEMS = [
  ["/", "nav.home"],
  ["/products", "nav.products"],
  ["/services", "nav.services"],
  ["/gallery", "nav.gallery"],
  ["/faq", "nav.faq"],
  ["/contact", "nav.contact"],
];

export default function Header() {
  const { pathname } = useLocation();
  const { locale, setLocale, t } = useSiteLanguage();
  const cart = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnHistoryNavigation = () => setMenuOpen(false);
    window.addEventListener("popstate", closeOnHistoryNavigation);
    return () => window.removeEventListener("popstate", closeOnHistoryNavigation);
  }, []);

  return (
    <header className="site-header" dir={locale === "fa" ? "rtl" : "ltr"}>
      <div className="topline">
        <div className="site-shell topline-inner">
          <p><span className="topline-dot" />{locale === "fa" ? "پیشخوان تازهٔ کرانهٔ خزر" : "A considered fresh-food counter from the Caspian coast"}</p>
          <Link to="/services">{t("nav.services")} <ArrowUpLeft size={14} /></Link>
        </div>
      </div>
      <div className="nav-shell site-shell">
        <Link to="/" className="brand-lockup" aria-label={`${t("brand.name")} home`}>
          <Logo className="brand-logo" />
          <span className="brand-wordmark"><strong>{t("brand.name")}</strong><small>{t("brand.tagline")}</small></span>
        </Link>
        <nav className="desktop-nav" aria-label={t("nav.menu")}>
          {NAV_ITEMS.map(([path, key]) => (
            <Link className={pathname === path ? "nav-link is-active" : "nav-link"} key={path} to={path} aria-current={pathname === path ? "page" : undefined}>{t(key)}</Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="language-switch" type="button" onClick={() => setLocale(locale === "fa" ? "en" : "fa")} aria-label={t("nav.language")}>
            <span>{locale === "fa" ? "EN" : "فا"}</span><span className="language-switch-label">{t("nav.language")}</span>
          </button>
          <Link className="account-link" to="/auth" aria-label={t("nav.account")}><UserRound size={17} /><span>{t("nav.account")}</span></Link>
          <button className="cart-trigger" type="button" onClick={() => cart.setOpen(true)} aria-label={`${t("nav.cart")}, ${cart.count}`}>
            <ShoppingBag size={18} /><span className="cart-trigger-label">{t("nav.cart")}</span><span className="cart-count">{cart.count}</span>
          </button>
          <button className="mobile-menu-trigger" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? t("common.close") : t("nav.menu")}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="mobile-nav site-shell" aria-label={t("nav.menu")}>
          {NAV_ITEMS.map(([path, key]) => <Link className={pathname === path ? "mobile-nav-link is-active" : "mobile-nav-link"} key={path} to={path} onClick={() => setMenuOpen(false)}>{t(key)}</Link>)}
          <Link className="mobile-nav-link" to="/auth" onClick={() => setMenuOpen(false)}>{t("nav.account")}</Link>
          <Link className="mobile-nav-link" to="/dashboard" onClick={() => setMenuOpen(false)}>{t("nav.dashboard")}</Link>
        </nav>
      ) : null}
    </header>
  );
}
