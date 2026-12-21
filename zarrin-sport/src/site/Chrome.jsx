import { Link, NavLink } from "react-router-dom";
import { APP_ID } from "@/api/joorchin";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { getCart, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { useCustomerProfile, AUTH_LOGIN_PATH } from "@/api/plugins/auth";
import { useContactInfo } from "@/api/plugins/contact-info";
import { queryKeys } from "@/api/hooks";
import config from "./config.json";
import { text, words, bagCount, validateBag } from "./shared";
import { BagContext, useDemoBag, useLanguage } from "./state";
import "./template.css";
import "./storefront.css";

export { useLanguage };

function CartIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 7h12l1.2 12.2a1.8 1.8 0 0 1-1.8 2H6.6a1.8 1.8 0 0 1-1.8-2Z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5" />
    </svg>
  );
}

/** Small channel links rendered from the contact-info plugin only. */
export function ContactChannels({ placement = "footer", lang }) {
  const { byPlacement, loading } = useContactInfo();
  const channels = byPlacement?.[placement] || [];
  if (loading) return <p className="contact-empty">{words[lang].loading}</p>;
  if (!channels.length)
    return <p className="contact-empty">{words[lang].contactEmpty}</p>;
  return (
    <ul className="contact-list">
      {channels.map((channel) => (
        <li key={channel.id || channel.kind}>
          <a href={channel.href} rel="noreferrer">
            {channel.label || channel.value}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Chrome({ children }) {
  const [lang, setLang] = useLanguage();
  const t = words[lang];
  const bag = useDemoBag(validateBag);
  const configured = Boolean(APP_ID?.trim());

  const profile = useCustomerProfile({ enabled: configured });
  const cartCount = useQuery({
    queryKey: [...queryKeys.plugin("ecommerce"), "cart-count"],
    queryFn: getCart,
    enabled: configured,
    staleTime: 15_000,
    select: (cart) =>
      (cart?.items || []).reduce(
        (sum, line) => sum + (Number(line?.qty) || 0),
        0,
      ),
  });

  const count = bagCount(bag.rows) + (configured ? cartCount.data || 0 : 0);
  const signedIn = Boolean(profile.data && (profile.data.user || profile.data.id));

  const toggle = (
    <Button
      variant="outline"
      size="sm"
      type="button"
      aria-label={t.language}
      onClick={() => setLang(lang === "fa" ? "en" : "fa")}
    >
      {lang === "fa" ? "English" : "فارسی"}
    </Button>
  );

  return (
    <BagContext.Provider value={bag}>
      <div className={`template ${lang === "fa" ? "is-fa" : ""}`}>
        <a className="skip" href="#main">
          {t.home}
        </a>
        <header className="masthead">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
                <rect x="1" y="1" width="24" height="24" rx="7" fill="currentColor" />
                <path
                  d="M8 18.5 13 7l5 11.5h-2.6L13 12.2 10.6 18.5Z"
                  fill="var(--paper)"
                />
              </svg>
            </span>
            <span className="brand-name">{text(config.brand, lang)}</span>
          </Link>
          <nav className="main-nav" aria-label={t.home}>
            <NavLink to="/" end>
              {t.home}
            </NavLink>
            <NavLink to="/catalog">{t.catalog}</NavLink>
            <NavLink to="/about">{t.about}</NavLink>
          </nav>
          <div className="masthead-actions">
            <Link
              className="icon-link"
              to={signedIn ? SHOP_ROUTES.account : AUTH_LOGIN_PATH}
            >
              <UserIcon />
              <span>{signedIn ? t.account : t.signIn}</span>
            </Link>
            <Link className="icon-link cart-link" to="/shop/cart">
              <CartIcon />
              <span>{t.cart}</span>
              {count > 0 && <span className="cart-badge">{count}</span>}
            </Link>
            {toggle}
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="footer-grid">
            <div>
              <Link className="brand" to="/">
                {text(config.brand, lang)}
              </Link>
              <p className="footer-tagline">{text(config.tagline, lang)}</p>
            </div>
            <nav aria-label={t.categories}>
              <h3>{t.categories}</h3>
              <ul>
                {config.categories.map((category) => (
                  <li key={category.id}>
                    <Link to={`/categories/${category.id}`}>
                      {text(category.title, lang)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t.catalog}>
              <h3>{t.catalog}</h3>
              <ul>
                <li>
                  <Link to="/catalog">{t.catalog}</Link>
                </li>
                <li>
                  <Link to="/about">{t.about}</Link>
                </li>
                <li>
                  <Link to="/shop/cart">{t.cart}</Link>
                </li>
              </ul>
            </nav>
            <div>
              <h3>{t.contact}</h3>
              <ContactChannels placement="footer" lang={lang} />
            </div>
          </div>
          <div className="footer-base">
            <p>
              © {new Date().getFullYear()} {text(config.brand, lang)} — {t.rights}
            </p>
            <p className="footer-note">{t.demoFooter}</p>
            {toggle}
          </div>
        </footer>
      </div>
    </BagContext.Provider>
  );
}
