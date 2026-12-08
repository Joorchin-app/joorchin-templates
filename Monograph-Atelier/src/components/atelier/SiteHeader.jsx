import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useArtworks } from "./artworks-context";

const NAV_LINKS = [
  { to: "/portfolio-wall", label: "آثار", index: "01" },
  { to: "/series-index", label: "سری‌ها", index: "02" },
  { to: "/darkroom", label: "دارک‌روم", index: "03" },
  { to: "/prints-wall", label: "نسخه‌های محدود", index: "04" },
  { to: "/services-ledger", label: "خدمات", index: "05" },
  { to: "/booking-section", label: "تماس", index: "06" },
];

export default function SiteHeader({ overHero = true }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { setCmsOpen, artworks } = useArtworks();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className={`site-header ${overHero ? "is-over-hero" : ""} ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <Link className="header-brand" to="/" aria-label="آتلیه مونوگراف — صفحه اصلی">
            <span className="brand-fa">آتلیه مونوگراف</span>
            <span className="brand-slash">//</span>
            <span className="brand-en">MONOGRAPH</span>
          </Link>

          <nav className="header-nav" aria-label="ناوبری اصلی">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                <span className="nav-index">{link.index}</span>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            {/* <button
              type="button"
              className="cms-trigger"
              onClick={() => setCmsOpen(true)}
              aria-label="مدیریت آثار"
            >
              [ + مدیریت آثار ]
            </button> */}
            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={menuOpen}
              aria-label="بازکردن منو"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer-backdrop" onClick={closeMenu} />
        <div className="mobile-drawer-panel" role="dialog" aria-label="منوی موبایل">
          <div className="mobile-drawer-head">
            <span className="header-brand">
              <span className="brand-fa">آتلیه مونوگراف</span>
              <span className="brand-slash">//</span>
            </span>
            <button type="button" className="cms-close" onClick={closeMenu} aria-label="بستن منو">
              ×
            </button>
          </div>
          <nav className="mobile-drawer-nav">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} onClick={closeMenu}>
                <span>{link.index}</span>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-drawer-foot">
            <button
              type="button"
              className="btn-ghost"
              style={{ width: "100%", marginBottom: "1rem" }}
              onClick={() => {
                closeMenu();
                setCmsOpen(true);
              }}
            >
              [ + مدیریت آثار — {artworks.length} قاب ]
            </button>
            Where light becomes memory.
          </div>
        </div>
      </div>
    </>
  );
}
