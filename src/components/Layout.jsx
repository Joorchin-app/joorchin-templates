import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { createEntity } from "@/api/joorchin";
import { formatMoney } from "@/lib/money";
import { LocaleProvider, useT } from "@/lib/store-i18n";
import { StoreCartProvider, useStoreCart } from "@/lib/store-cart";
import { SHOP, productById } from "@/data/catalog";
import { productName, sizeLabel } from "@/components/tt/bits.jsx";

function LogoMark() {
  return (
    <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#4E5C3E" />
      <path d="M11.5 28.5c9.5 1 17-6.5 17-17-10.5 0-18 7.5-17 17Z" fill="#EFE9DA" />
      <path d="M11.5 28.5c4-7.5 8.5-11 13.5-13" stroke="#4E5C3E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function LangSwitch() {
  const { locale, setLocale, t } = useT();
  return (
    <div className="lang-switch" role="group" aria-label={t("common.language")}>
      <button
        type="button"
        className={locale === "en" ? "on" : ""}
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={locale === "fa" ? "on" : ""}
        aria-pressed={locale === "fa"}
        onClick={() => setLocale("fa")}
      >
        فا
      </button>
    </div>
  );
}

function CartDrawer() {
  const { t, locale, num } = useT();
  const cart = useStoreCart();
  const free = formatMoney(SHOP.freeShip, "IRT");
  const itemsCount = cart.count;

  useEffect(() => {
    document.body.classList.toggle("tt-no-scroll", cart.open);
    return () => document.body.classList.remove("tt-no-scroll");
  }, [cart.open]);

  useEffect(() => {
    if (!cart.open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") cart.closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cart]);

  const itemsCountLabel = itemsCount === 1 ? t("cart.itemOne") : t("cart.itemsMany", { n: num(itemsCount) });
  const left = SHOP.freeShip - cart.subtotal;
  const progressPct = Math.min(100, (cart.subtotal / SHOP.freeShip) * 100);

  return (
    <div aria-hidden={!cart.open}>
      <div className="cart-backdrop" onClick={cart.closeCart} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label={t("cart.title")}>
        <div className="cart-drawer__head">
          <h2>
            {t("cart.title")} <span>{itemsCount > 0 ? itemsCountLabel : ""}</span>
          </h2>
          <button type="button" className="icon-btn" onClick={cart.closeCart} aria-label={t("common.close")}>
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="cart-items">
            <div className="cart-empty">
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.4 8.5h11.2l-.9 11a1.7 1.7 0 0 1-1.7 1.5H9a1.7 1.7 0 0 1-1.7-1.5l-.9-11Z" /><path d="M9 10.5V6.8A3 3 0 0 1 12 4a3 3 0 0 1 3 2.8v3.7" /></svg>
              <p>
                <strong>{t("cart.emptyTitle")}</strong>
                <br />
                {t("cart.emptyText")}
              </p>
              <Link className="btn btn--dark" to="/shop" onClick={cart.closeCart}>
                {t("cart.browse")}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="ship-progress">
              {left > 0 ? t("cart.progressLeft", { left: formatMoney(left, "IRT") }) : t("cart.progressDone")}
              <div className="ship-progress__track">
                <span className="ship-progress__bar" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
            <div className="cart-items">
              {cart.items.map((item, index) => {
                const p = productById(item.id);
                if (!p) return null;
                return (
                  <div className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                    <Link className="cart-item__media" to={`/product/${p.id}`} onClick={cart.closeCart}>
                      <img src={image(p.imageKey, { width: 300, format: "webp" })} alt={productName(p, locale)} loading="lazy" />
                    </Link>
                    <div className="cart-item__info">
                      <p className="cart-item__name">{productName(p, locale)}</p>
                      <p className="cart-item__meta">
                        {item.color} · {t("product.size")} {sizeLabel(item.size, locale)}
                      </p>
                      <div className="qty">
                        <button type="button" onClick={() => cart.setQty(index, item.qty - 1)} aria-label="−">
                          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
                        </button>
                        <span>{num(item.qty)}</span>
                        <button type="button" onClick={() => cart.setQty(index, item.qty + 1)} aria-label="+">
                          <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                        </button>
                      </div>
                    </div>
                    <div className="cart-item__right">
                      <p className="cart-item__price">{formatMoney(p.price * item.qty, "IRT")}</p>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => cart.remove(index)}
                        aria-label={t("cart.remove", { name: productName(p, locale) })}
                      >
                        <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7M7 6.5l.8 12.2c.1.8.8 1.3 1.5 1.3h5.4c.7 0 1.4-.5 1.5-1.3l.8-12.2" /></svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="cart-drawer__foot">
              <div className="cart-foot-row">
                <span>{t("cart.subtotal")}</span>
                <strong>{formatMoney(cart.subtotal, "IRT")}</strong>
              </div>
              <p className="cart-foot-note">{t("cart.note")}</p>
              <Link className="btn btn--primary btn--wide" to="/checkout" onClick={cart.closeCart}>
                {t("cart.checkoutWith", { total: formatMoney(cart.subtotal, "IRT") })}
              </Link>
              <Link className="cart-foot-link" to="/shop" onClick={cart.closeCart}>
                {t("cart.continue")}
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Toast() {
  const cart = useStoreCart();
  if (!cart.toast) return null;
  return (
    <div className="toast show" role="status" aria-live="polite">
      {cart.toast}
    </div>
  );
}

function Shell({ children }) {
  const { t, locale } = useT();
  const cart = useStoreCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close transient UI whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    cart.closeCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const free = formatMoney(SHOP.freeShip, "IRT");
  const navItems = [
    { to: "/shop", label: t("nav.shopAll") },
    { to: "/shop?gender=Men", label: t("nav.men") },
    { to: "/shop?gender=Women", label: t("nav.women") },
    { to: "/shop?cat=Accessories", label: t("nav.accessories") },
    { to: "/", label: t("nav.story"), state: { scrollTo: "values" } },
  ];

  const navLinks = navItems.map((item) => (
    <NavLink
      key={item.label}
      to={item.to}
      state={item.state}
      className={({ isActive }) => (isActive && item.to === "/shop" ? "is-active" : "")}
      end={item.to === "/"}
    >
      {item.label}
    </NavLink>
  ));

  return (
    <div className="tt-site">
      <div className="announce">{t("announce", { free })}</div>
      <header className="site-header">
        <div className="wrap header__inner">
          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label={t("common.menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
          <Link className="logo" to="/" aria-label="Terra & Thread">
            <LogoMark />
            <span>
              Terra <i>&amp;</i> Thread
            </span>
          </Link>
          <nav className="nav" aria-label="Primary">
            {navLinks}
          </nav>
          <div className="header__actions">
            <LangSwitch />
            <button type="button" className="cart-btn" onClick={cart.openCart} aria-label={t("common.bag")}>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.4 8.5h11.2l-.9 11a1.7 1.7 0 0 1-1.7 1.5H9a1.7 1.7 0 0 1-1.7-1.5l-.9-11Z" /><path d="M9 10.5V6.8A3 3 0 0 1 12 4a3 3 0 0 1 3 2.8v3.7" /></svg>
              {cart.count > 0 ? <span className="cart-count">{num(cart.count)}</span> : null}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="mobile-nav" aria-label="Mobile">
            {navItems.map((item) => (
              <Link key={`m-${item.label}`} to={item.to} state={item.state} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="main">{children}</main>

      <section className="newsletter-wrap wrap">
        <Newsletter />
      </section>

      <footer className="site-footer">
        <div className="wrap">
          <div className="footer__grid">
            <div className="footer__brand">
              <Link className="logo" to="/" style={{ color: "#F4EFE2" }}>
                <LogoMark />
                <span>
                  Terra <i style={{ color: "#D9A284" }}>&amp;</i> Thread
                </span>
              </Link>
              <p>{t("footer.tagline")}</p>
              <div className="cert-pills">
                <span>GOTS Certified</span>
                <span>Fair Trade Factory</span>
                <span>Climate Neutral</span>
                <span>1% for the Planet</span>
              </div>
            </div>
            <div className="footer__col">
              <h4>{t("footer.shopCol")}</h4>
              <Link to="/shop?gender=Men">{t("nav.men")}</Link>
              <Link to="/shop?gender=Women">{t("nav.women")}</Link>
              <Link to="/shop?cat=Accessories">{t("nav.accessories")}</Link>
              <Link to="/shop">{t("footer.best")}</Link>
            </div>
            <FooterCol
              title={t("footer.helpCol")}
              links={[t("footer.sizeGuide"), t("footer.shipping"), t("footer.care"), t("footer.contact")]}
            />
            <FooterCol
              title={t("footer.aboutCol")}
              links={[t("footer.story"), t("footer.materials"), t("footer.impact"), t("footer.careers")]}
              firstReal
            />
          </div>
          <div className="footer__bottom">
            <span>
              © {new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US").format(new Date().getFullYear())} Terra &amp; Thread · {t("footer.demo")}
            </span>
            <span>{t("footer.whisper")}</span>
          </div>
        </div>
      </footer>

      <CartDrawer />
      <Toast />
    </div>
  );
}

function FooterCol({ title, links, firstReal = false }) {
  const { t } = useT();
  const cart = useStoreCart();
  return (
    <div className="footer__col">
      <h4>{title}</h4>
      {links.map((label, i) =>
        firstReal && i === 0 ? (
          <Link key={label} to="/">
            {label}
          </Link>
        ) : (
          <button key={label} type="button" className="footer-dead" onClick={() => cart.notify(t("toast.demoLink"))}>
            {label}
          </button>
        ),
      )}
    </div>
  );
}

function Newsletter() {
  const { t } = useT();
  const cart = useStoreCart();
  const [email, setEmail] = useState("");
  const configured = Boolean(import.meta.env.VITE_APP_ID);

  async function submit(e) {
    e.preventDefault();
    const value = email || t("newsletter.placeholder");
    // The scaffold's canonical `inquiry` model is the newsletter intake.
    // Without app identity (local preview) nothing is written — demo mode.
    if (configured) {
      try {
        await createEntity("inquiry", { name: value.slice(0, 120), message: "Newsletter subscription request" });
      } catch {
        /* never block the UX on intake writes */
      }
    }
    cart.notify(t("newsletter.toast", { email: value }));
    setEmail("");
  }

  return (
    <div className="newsletter">
      <h2>{t("newsletter.title")}</h2>
      <p>{t("newsletter.sub")}</p>
      <form className="newsletter__form" onSubmit={submit} noValidate>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("newsletter.placeholder")}
          aria-label={t("checkout.email")}
          dir="ltr"
        />
        <button className="btn btn--light" type="submit">
          {t("newsletter.button")}
        </button>
      </form>
      <small>{t("newsletter.small")}</small>
    </div>
  );
}

/**
 * Layout wraps every discovered page route (see src/App.jsx conventions).
 * Locale + demo cart providers live here so every page shares them.
 */
export default function Layout({ children }) {
  return (
    <LocaleProvider>
      <StoreCartProvider>{children ? <Shell>{children}</Shell> : <Shell />}</StoreCartProvider>
    </LocaleProvider>
  );
}
