import { useEffect, useMemo, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { image } from "@/lib/images";
import config from "./config.json";
import { money, text, words } from "./shared";
import { BagContext, useBag, useDemoBag } from "./state";
import "./template.css";

function Nav({ lang, onNavigate, className = "" }) {
  const t = words[lang];
  const cls = ({ isActive }) => (isActive ? "is-active" : undefined);
  return (
    <nav className={className} aria-label={t.menu}>
      <NavLink to="/" end className={cls} onClick={onNavigate}>
        {t.home}
      </NavLink>
      <NavLink to="/shop" className={cls} onClick={onNavigate}>
        {t.shop}
      </NavLink>
      <NavLink to="/collections" className={cls} onClick={onNavigate}>
        {t.collections}
      </NavLink>
      <NavLink to="/atelier" className={cls} onClick={onNavigate}>
        {t.atelier}
      </NavLink>
      <NavLink to="/journal" className={cls} onClick={onNavigate}>
        {t.journal}
      </NavLink>
    </nav>
  );
}

function BagDrawer({ lang, setLang, onClose }) {
  const t = words[lang];
  const { rows, setQty, clear } = useBag();
  const total = rows.reduce((sum, row) => {
    const card = config.products.find((c) => c.id === row.id);
    return sum + (card ? card.price * row.qty : 0);
  }, 0);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="drawer-wrap" role="dialog" aria-modal="true" aria-label={t.bagTitle}>
      <button className="drawer-scrim" aria-label={t.close} onClick={onClose} />
      <aside className="drawer" dir={lang === "fa" ? "rtl" : "ltr"}>
        <header className="drawer-head">
          <div>
            <span className="eyebrow">{t.demoBag}</span>
            <h2>{t.bagTitle}</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label={t.close}>
            ✕
          </button>
        </header>
        <p className="drawer-note">{t.unavailable}</p>
        <div className="drawer-body">
          {rows.length === 0 && <p className="muted">{t.emptyBag}</p>}
          {rows.map((row) => {
            const card = config.products.find((c) => c.id === row.id);
            if (!card) return null;
            return (
              <article className="drawer-line" key={`${row.id}-${row.option}`}>
                <div className="drawer-thumb">
                  <img src={image(card.image)} alt="" aria-hidden="true" />
                </div>
                <div className="drawer-line-body">
                  <strong>{text(card.title, lang)}</strong>
                  <span className="drawer-meta">
                    {text(card.variants[row.option], lang)} ·{" "}
                    {money(card.price, lang)}
                  </span>
                  <div className="qty">
                    <button
                      onClick={() => setQty(row.id, row.option, row.qty - 1)}
                      aria-label={`− ${text(card.title, lang)}`}
                    >
                      −
                    </button>
                    <span aria-live="polite">{row.qty}</span>
                    <button
                      onClick={() => setQty(row.id, row.option, row.qty + 1)}
                      aria-label={`+ ${text(card.title, lang)}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <footer className="drawer-foot">
          <div className="drawer-total">
            <span>{t.subtotal}</span>
            <strong>{money(total, lang)}</strong>
          </div>
          <p className="muted small">{t.demoHint}</p>
          <Link className="btn btn-ghost" to="/shop" onClick={onClose}>
            {t.continueShopping}
          </Link>
          {rows.length > 0 && (
            <button className="link-btn" onClick={clear}>
              {t.clear}
            </button>
          )}
          <div className="drawer-lang">
            <button
              className="link-btn"
              onClick={() => setLang(lang === "en" ? "fa" : "en")}
            >
              {lang === "en" ? "فارسی" : "English"}
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}

export default function Chrome({ children, lang, setLang, validateBag }) {
  const t = words[lang];
  const [open, setOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const bag = useDemoBag(validateBag);
  const bagCount = bag.rows.reduce((n, r) => n + r.qty, 0);

  useEffect(() => {
    document.body.style.overflow = bagOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bagOpen]);

  const value = useMemo(
    () => ({ ...bag, openBag: () => setBagOpen(true) }),
    [bag],
  );

  return (
    <BagContext.Provider value={value}>
      <div
        className={`template ${lang === "fa" ? "is-fa" : ""}`}
        style={{ "--accent": config.accent }}
        dir={lang === "fa" ? "rtl" : "ltr"}
      >
        <a className="skip" href="#main">
          {t.skip}
        </a>
        <header className="masthead">
          <Link className="brand" to="/" aria-label={text(config.brand, lang)}>
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="30" height="30" focusable="false">
                <path
                  d="M6 26V7h10.5c4 0 6.5 2.2 6.5 5.6 0 2.6-1.5 4.4-4 5.1L26 26h-4.2l-6.2-7.6H10V26H6Zm4-11h6c2 0 3-1 3-2.4S18 10.2 16 10.2h-6V15Z"
                  fill="currentColor"
                />
                <circle cx="24.5" cy="6.5" r="2.2" fill="var(--accent)" />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name">{text(config.brand, lang)}</span>
              <span className="brand-sub">{text(config.tagline, lang)}</span>
            </span>
          </Link>

          <Nav lang={lang} className="nav nav-desktop" />

          <div className="masthead-actions">
            <button
              className="link-btn lang-toggle"
              onClick={() => setLang(lang === "en" ? "fa" : "en")}
              aria-label={t.language}
            >
              {lang === "en" ? "فا" : "EN"}
            </button>
            <button
              className="bag-btn"
              onClick={() => setBagOpen(true)}
              aria-label={`${t.bag} · ${bagCount}`}
            >
              <span>{t.bag}</span>
              <span className="bag-count" aria-hidden="true">
                {bagCount}
              </span>
            </button>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? t.close : t.menu}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </header>

        {open && (
          <div className="mobile-nav">
            <Nav
              lang={lang}
              className="nav nav-mobile"
              onNavigate={() => setOpen(false)}
            />
            <button
              className="link-btn"
              onClick={() => {
                setLang(lang === "en" ? "fa" : "en");
                setOpen(false);
              }}
            >
              {lang === "en" ? "فارسی" : "English"}
            </button>
          </div>
        )}

        <main id="main">{children}</main>

        <footer className="site-foot">
          <div className="foot-top">
            <div className="foot-brand">
              <span className="brand-name">{text(config.brand, lang)}</span>
              <p>{text(config.tagline, lang)}</p>
              <button
                className="link-btn"
                onClick={() => setLang(lang === "en" ? "fa" : "en")}
                aria-label={t.language}
              >
                {lang === "en" ? "فارسی" : "English"}
              </button>
            </div>
            <div className="foot-links">
              <h3>{t.shop}</h3>
              <Link to="/shop">{t.products}</Link>
              <Link to="/collections">{t.collections}</Link>
              <Link to="/journal">{t.journal}</Link>
            </div>
            <div className="foot-links">
              <h3>{t.atelier}</h3>
              <Link to="/atelier">{t.atelier}</Link>
              <a href="#newsletter">{t.newsletterLabel}</a>
              <Link to="/atelier#policies">{t.policies}</Link>
            </div>
            <div className="foot-links">
              <h3>{t.legal}</h3>
              <p>{t.policyBody}</p>
            </div>
          </div>
          <div className="foot-bottom">
            <span className="eyebrow">{t.preview}</span>
            <p>{t.footerNote}</p>
            <span className="foot-session">{t.session}</span>
          </div>
        </footer>

        {bagOpen && (
          <BagDrawer
            lang={lang}
            setLang={setLang}
            onClose={() => setBagOpen(false)}
          />
        )}
      </div>
    </BagContext.Provider>
  );
}
