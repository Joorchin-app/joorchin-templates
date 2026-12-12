/**
 * Site chrome for the Maya Torres portfolio: language-aware header/footer,
 * page-wipe overlay, custom cursor, grain. Wraps every routed page.
 * Mounted by the platform router as `src/components/Layout.jsx`.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { LangProvider, useLang } from "@/content/i18n";
import { NavProvider, AppLink, useNav } from "./nav";
import { useSiteContact } from "@/lib/use-site-contact";

const NAV_ITEMS = [
  { path: "/", key: "home" },
  { path: "/work", key: "work" },
  { path: "/about", key: "about" },
  { path: "/contact", key: "contact" },
];

function SiteChrome({ children }) {
  const { email, socials } = useSiteContact();
  const { d, locale, setLocale } = useLang();
  const { wipe, label } = useNav();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const cursorRef = useRef(null);
  const dRef = useRef(d);
  useEffect(() => {
    dRef.current = d;
  }, [d]);

  /* Mark the document as JS-driven before first paint so reveal/hero
     pre-hide states apply without a flash. */
  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    document.title = d.meta.title;
  }, [d]);

  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => document.body.classList.add("is-loaded"));
    });
    const safety = setTimeout(() => document.body.classList.add("is-loaded"), 2200);
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(safety);
    };
  }, []);

  /* Route change always closes the fullscreen menu. */
  useEffect(() => {
    // Sync DOM-ish behaviour on navigation: the fullscreen menu must never
    // survive a route change, including popstate back/forward.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /* frosted header once the page scrolls */
  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return undefined;
    const onScroll = () =>
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---------- custom cursor (fine pointers only) ---------- */
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return undefined;
    const root = cursorRef.current;
    if (!root) return undefined;
    const ring = root.querySelector(".cursor-ring");
    const labelEl = root.querySelector(".cursor-label");
    document.documentElement.classList.add("has-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let my2 = my;
    let seen = false;
    let raf = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        seen = true;
        rx = mx;
        my2 = my;
        root.classList.add("is-active");
      }
    };
    const tick = () => {
      rx += (mx - rx) * 0.16;
      my2 += (my - my2) * 0.16;
      root.style.transform = `translate3d(${mx}px,${my}px,0)`;
      if (ring) {
        ring.style.transform = `translate3d(${rx - mx}px,${my2 - my}px,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onOver = (e) => {
      const target = e.target.closest
        ? e.target.closest("[data-cursor], a, button, input, textarea, select, label")
        : null;
      root.classList.remove("is-link", "is-view");
      if (!target) return;
      const mode = target.getAttribute("data-cursor");
      if (mode === "view" || mode === "open") {
        if (labelEl) {
          labelEl.textContent =
            mode === "view" ? dRef.current.work.view : dRef.current.work.open;
        }
        root.classList.add("is-view");
      } else {
        root.classList.add("is-link");
      }
    };
    const onLeave = () => root.classList.remove("is-active");
    const onEnter = () => seen && root.classList.add("is-active");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  const isActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        {d.a11y.skip}
      </a>

      {/* page transition wipe */}
      <div
        className={`pw${wipe === "cover" ? " is-active" : ""}${
          wipe === "leave" ? " is-leaving" : ""
        }`}
        aria-hidden="true"
      >
        <div className="pw__panel">
          <span className="pw__label">{label || "Maya Torres"}</span>
        </div>
      </div>

      {/* custom cursor */}
      <div className="cursor" ref={cursorRef} aria-hidden="true">
        <div className="cursor-dot" />
        <div className="cursor-ring">
          <span className="cursor-label">{d.work.view}</span>
        </div>
      </div>

      {/* film grain */}
      <div className="grain" aria-hidden="true" />

      <header className={`site-header${menuOpen ? " is-menu-open" : ""}`} id="top">
        <AppLink
          className="brand"
          to="/"
          label={d.nav.home}
          aria-label="Maya Torres — home"
          data-cursor="link"
        >
          <span className="brand-mark">MT</span>
          <span className="brand-name">Maya Torres</span>
        </AppLink>

        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <AppLink
                  to={item.path}
                  label={d.nav[item.key]}
                  className={isActive(item.path) ? "is-active" : undefined}
                  aria-current={isActive(item.path) ? "page" : undefined}
                >
                  {d.nav[item.key]}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="lang-switch"
          role="group"
          aria-label={d.a11y.lang}
        >
          <button
            type="button"
            className={locale === "en" ? "is-active" : undefined}
            aria-pressed={locale === "en"}
            onClick={() => setLocale("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={locale === "fa" ? "is-active" : undefined}
            aria-pressed={locale === "fa"}
            onClick={() => setLocale("fa")}
          >
            فا
          </button>
        </div>

        <AppLink className="btn btn--neon header-cta" to="/contact" label={d.nav.contact}>
          {d.nav.cta}
        </AppLink>

        <button
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? d.a11y.menuClose : d.a11y.menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        id="mobile-menu"
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul>
            {NAV_ITEMS.map((item, i) => (
              <li key={item.key} style={{ "--i": i }}>
                <AppLink
                  to={item.path}
                  label={d.nav[item.key]}
                  className={isActive(item.path) ? "is-current" : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {d.nav[item.key]}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu-foot">
          {email ? <a href={`mailto:${email}`}>{email}</a> : null}
          <span>{d.hero.place}</span>
        </div>
      </div>

      <main id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="footer-top">
          <p className="footer-kicker">
            <span className="status-dot" aria-hidden="true" /> {d.footer.kicker}
          </p>
          {email ? (
            <a className="footer-mail" href={`mailto:${email}`}>
              {email}
            </a>
          ) : null}
          <ul className="footer-social">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          Maya <em>{d.footer.wordmarkEm}</em>
        </div>
        <div className="footer-bottom">
          <span>{d.footer.rights}</span>
          <span>{d.footer.loc}</span>
          <a href="#top">{d.footer.top} ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <LangProvider>
      <NavProvider>
        <SiteChrome>{children}</SiteChrome>
      </NavProvider>
    </LangProvider>
  );
}
