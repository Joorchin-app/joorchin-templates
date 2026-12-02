import { useEffect, useState } from "react";
import { useArtworks } from "./ArtworksContext";

const NAV_LINKS = [
  { href: "#portfolio", label: "آثار", index: "01" },
  { href: "#series-index", label: "سری‌ها", index: "02" },
  { href: "#darkroom", label: "دارک‌روم", index: "03" },
  { href: "#prints", label: "نسخه‌های محدود", index: "04" },
  { href: "#services", label: "خدمات", index: "05" },
  { href: "#booking", label: "تماس", index: "06" },
];

export default function SiteHeader() {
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
      <header className={`site-header is-over-hero ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <a className="header-brand" href="#top" aria-label="آتلیه مونوگراف — صفحه اصلی">
            <span className="brand-fa">آتلیه مونوگراف</span>
            <span className="brand-slash">//</span>
            <span className="brand-en">MONOGRAPH</span>
          </a>

          <nav className="header-nav" aria-label="ناوبری اصلی">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                <span className="nav-index">{link.index}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="cms-trigger"
              onClick={() => setCmsOpen(true)}
              aria-label="مدیریت آثار"
            >
              [ + مدیریت آثار ]
            </button>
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
              <a key={link.href} href={link.href} onClick={closeMenu}>
                <span>{link.index}</span>
                {link.label}
              </a>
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
