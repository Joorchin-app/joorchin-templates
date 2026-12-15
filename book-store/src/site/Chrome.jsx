import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import config from "./config.json";
import { text, words } from "./shared";
import "./template.css";

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(`${config.slug}:language`) === "fa" ? "fa" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("is-fa", lang === "fa");
    document.title = text(config.brand, lang);
    try {
      localStorage.setItem(`${config.slug}:language`, lang);
    } catch {
      /* storage is optional */
    }
  }, [lang]);
  return [lang, setLang];
}

export default function Chrome({ children, lang, setLang, workspace = false }) {
  const t = words[lang];
  const location = useLocation();
  const mobileMenuRef = useRef(null);

  const toggle = (
    <button
      className="language-toggle"
      type="button"
      aria-label={t.language}
      onClick={() => setLang(lang === "en" ? "fa" : "en")}
    >
      {lang === "en" ? "فارسی" : "English"}
    </button>
  );

  const navLinks = [
    { path: "/", label: t.home },
    { path: "/products", label: t.catalog || "Books" },
    { path: "/genres", label: words[lang].genres || "Genres" },
    { path: "/authors", label: words[lang].authors || "Authors" },
    { path: "/about", label: words[lang].about || "About" },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const handleMenuClick = () => {
    const nav = mobileMenuRef.current?.querySelector("nav");
    if (nav) {
      nav.classList.toggle("mobile-open");
    }
  };

  return (
    <div
      className={`template ${workspace ? "workspace" : ""} ${lang === "fa" ? "is-fa" : ""}`}
      style={{ "--accent": config.accent }}
      dir={lang === "fa" ? "rtl" : "ltr"}
    >
      <a className="skip" href="#main">
        {t.explore}
      </a>

      <header className="masthead">
        <Link className="brand" to="/">
          <div className="brand-mark">M</div>
          <span style={{ fontFamily: "var(--font-display)" }}>
            {text(config.brand, lang)}
          </span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={handleMenuClick}
          aria-label={lang === "fa" ? "منو" : "Menu"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <nav ref={mobileMenuRef} aria-label={t.home}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path) ? "active" : ""}
              onClick={() => {
                if (mobileMenuRef.current?.querySelector("nav")) {
                  mobileMenuRef.current.querySelector("nav").classList.remove("mobile-open");
                }
              }}
            >
              {link.label}
            </Link>
          ))}
          {!workspace && (
            <>
              <span style={{ width: "1px", height: "24px", background: "var(--line)", margin: "0 4px" }} />
              <Link to="/contact">{t.contact || "Contact"}</Link>
            </>
          )}
          {toggle}
        </nav>
      </header>

      {children}

      <footer style={{ paddingTop: "32px" }}>
        <div className="footer-content" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div>
            <div className="footer-brand">
              <div className="brand-mark" style={{ width: "28px", height: "28px", background: "var(--accent)", borderRadius: "8px", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "var(--font-display)", fontSize: "0.875rem", fontWeight: "700", marginBottom: "8px" }}>
                M
              </div>
              {text(config.brand, lang)}
            </div>
            <p className="footer-brand-desc" style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.6)", lineHeight: "1.6" }}>
              {lang === "fa"
                ? "کتابخانه آنلاین برای خوانندگان کنجکاو"
                : "An online library for curious readers"}
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 4s-.7 2.1-1.4 3.4c1.6 10-9.4 19.5-13.3 19.5-3.1 0-5.8-.9-7.7-2.4 2.6.8 4.9 1.2 7.3 1.2 2.4 0 4.7-.6 6.6-1.6-.8 2.6-3 4.2-5.4 4.2-4.8 0-7.8-3.9-7.8-8 0-1.8 1-3.4 2.5-4.2 1.6-1 3.4-1 4.5-1 1.1 0 2.2.3 3.1.8 1-1.4 2.4-2.2 4-2.2 1.6 0 3 .6 4.1 1.6 1.1-.7 2.3-1.3 3.5-1.7-.4 1.1-.7 2.2-.7 3.4 0 2.2.8 4.2 2.4 5.6 1.6 1.4 3.5 2.4 5.7 2.4 6.4 0 10-4.9 10-11.5 0-1.7-.2-3.4-.6-4.9 0 0-.5 1.3-1.4 2.9-1.2 1.4-2.7 2.2-4.3 2.2z" />
                </svg>
              </a>
              <a href="#" aria-label="Goodreads">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 21V3h18v18H3z" />
                  <path d="M9 10l2 2 4-4" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4 style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>
              {lang === "fa" ? "کتابخانه" : "Library"}
            </h4>
            <ul>
              <li>
                <Link to="/products" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {words[lang].catalog || "Book Catalog"}
                </Link>
              </li>
              <li>
                <Link to="/genres" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {words[lang].genres || "Genres"}
                </Link>
              </li>
              <li>
                <Link to="/authors" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {words[lang].authors || "Authors"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>
              {lang === "fa" ? "شرکت" : "Company"}
            </h4>
            <ul>
              <li>
                <Link to="/about" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {words[lang].about || "About Us"}
                </Link>
              </li>
              <li>
                <Link to="/contact" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {t.contact || "Contact"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4 style={{ fontSize: "0.75rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)", marginBottom: "16px" }}>
              {lang === "fa" ? "قوانین" : "Legal"}
            </h4>
            <ul>
              <li>
                <a href="#" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {lang === "fa" ? "قوانین استفاده" : "Terms of Use"}
                </a>
              </li>
              <li>
                <a href="#" style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#fff"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.7)"}
                >
                  {lang === "fa" ? "حریم خصوصی" : "Privacy Policy"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <p>
            © {new Date().getFullYear()} {text(config.brand, lang)}. All rights reserved.
          </p>
          <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>
            {lang === "fa" ? "طراحی شده با عشق برای خوانندگان" : "Designed with love for readers"}
          </p>
        </div>
      </footer>
    </div>
  );
}
