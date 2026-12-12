/**
 * Danjeh Home layout — platform-discovered via src/components/Layout.jsx.
 * Sticky editorial header with the six-item navigation and the «درخواست مشاوره»
 * CTA, a floating consultation button on mobile, smooth page transitions,
 * scroll-reveal and subtle parallax (both disabled for reduced motion), and
 * the studio footer. Renders <Outlet/> for the active page route.
 */
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Instagram, Menu, MessageCircle, Phone, X } from "lucide-react";
import { DanjehI18nProvider, useLang } from "@/lib/danjeh-i18n";
import { text, useSiteImagesVersion } from "@/site/shared";
import { useStudio } from "@/site/content";
import config from "@/site/config.json";
import ConsultModal from "@/components/danjeh/ConsultModal";
import { ConsultProvider, useConsult } from "@/components/danjeh/kit";

const NAV = config.nav;
// Detail routes are singular (/project/:id, /curtain/:id) — keep their list item lit.
const isSection = (pathname, path) => path !== "/" && path.endsWith("s") && pathname.startsWith(`${path.slice(0, -1)}/`);
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Scroll to top on route change. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

/** Reveal [data-reveal] elements as they enter the viewport. */
function useRevealObserver() {
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      root.classList.remove("dj-motion");
      return undefined;
    }
    root.classList.add("dj-motion");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
}

/** Refined parallax for [data-parallax] images (translate only, rAF-throttled). */
function useParallax() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (reducedMotion()) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const r = el.parentElement?.getBoundingClientRect();
        if (!r || r.bottom < 0 || r.top > vh) return;
        const factor = Number(el.dataset.parallax) || 0.12;
        const offset = (r.top + r.height / 2 - vh / 2) * -factor;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.08)`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
}

function Wordmark({ light = false }) {
  const { t } = useLang();
  return (
    <Link to="/" className={`dj-wordmark ${light ? "is-light" : ""}`} aria-label={t("brand.full")}>
      <span className="dj-wordmark-mark" aria-hidden="true">د</span>
      <span className="dj-wordmark-text">
        <span className="dj-wordmark-fa">{t("brand.name")}</span>
        <span className="dj-wordmark-en">{t("brand.sub")}</span>
      </span>
    </Link>
  );
}

function Header() {
  const { locale, setLocale, t } = useLang();
  const { pathname } = useLocation();
  const { open: openConsult } = useConsult();
  const studio = useStudio();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`dj-header ${pathname === "/" ? "is-home" : ""} ${overHero ? "is-over-hero" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <div className="dj-container dj-header-inner">
        <Wordmark light={overHero} />

        <nav className="dj-nav" aria-label={t("nav.menu")}>
          {NAV.map((item) => (
            <NavLink key={item.slug} to={item.path} end={item.path === "/"} className={({ isActive }) => `dj-nav-link${isActive || isSection(pathname, item.path) ? " active" : ""}`}>
              {text(item.label, locale)}
            </NavLink>
          ))}
        </nav>

        <div className="dj-header-actions">
          <button
            type="button"
            onClick={() => setLocale(locale === "fa" ? "en" : "fa")}
            className="dj-lang"
            lang={locale === "fa" ? "en" : "fa"}
          >
            {locale === "fa" ? "EN" : "فا"}
          </button>
          <button type="button" className="dj-btn dj-btn-primary dj-header-cta" onClick={() => openConsult()}>
            {t("nav.consult")}
          </button>
          <button
            type="button"
            className="dj-menu-btn"
            aria-label={t("nav.menu")}
            aria-expanded={menuOpen}
            aria-controls="dj-mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div id="dj-mobile-nav" className={`dj-mobile-nav ${menuOpen ? "is-open" : ""}`} hidden={!menuOpen}>
        <nav className="dj-container">
          {NAV.map((item, i) => (
            <NavLink key={item.slug} to={item.path} end={item.path === "/"} className={({ isActive }) => `dj-mobile-link${isActive || isSection(pathname, item.path) ? " active" : ""}`}>
              <span className="dj-mobile-index">{String(i + 1).padStart(2, "0")}</span>
              {text(item.label, locale)}
            </NavLink>
          ))}
          <div className="dj-mobile-meta">
            {studio.instagramUrl ? (
              <a href={studio.instagramUrl} target="_blank" rel="noreferrer"><Instagram className="h-4 w-4" /> @{studio.instagramHandle}</a>
            ) : null}
            {studio.whatsappHref ? (
              <a href={studio.whatsappHref} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> {t("contact.whatsapp")}</a>
            ) : null}
          </div>
        </nav>
      </div>
    </header>
  );
}

function FloatingConsult() {
  const { t } = useLang();
  const { open } = useConsult();
  const { pathname } = useLocation();
  if (pathname === "/contact") return null;
  return (
    <button type="button" className="dj-fab" onClick={() => open()}>
      <MessageCircle className="h-4 w-4" />
      {t("nav.consult")}
    </button>
  );
}

function Footer() {
  const { locale, t } = useLang();
  const studio = useStudio();
  return (
    <footer className="dj-footer">
      <div className="dj-container dj-footer-grid">
        <div className="dj-footer-brand">
          <Wordmark light />
          <p>{t("footer.about")}</p>
        </div>
        <div>
          <h2 className="dj-footer-title">{t("footer.explore")}</h2>
          <ul>
            {NAV.map((item) => (
              <li key={item.slug}><Link to={item.path}>{text(item.label, locale)}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="dj-footer-title">{t("footer.contact")}</h2>
          <ul>
            {studio.address ? <li>{text(studio.address, locale)}</li> : null}
            {studio.phoneHref ? (
              <li><a href={studio.phoneHref} dir="ltr"><Phone className="inline h-3.5 w-3.5" /> {studio.phone}</a></li>
            ) : null}
            {studio.whatsappHref ? (
              <li><a href={studio.whatsappHref} target="_blank" rel="noreferrer">{t("contact.whatsapp")}</a></li>
            ) : null}
            {studio.instagramUrl ? (
              <li><a href={studio.instagramUrl} target="_blank" rel="noreferrer" dir="ltr">@{studio.instagramHandle}</a></li>
            ) : null}
          </ul>
        </div>
      </div>
      <div className="dj-container dj-footer-bottom">
        <p>{t("footer.rights", { year: new Date().toLocaleDateString(locale === "fa" ? "fa-IR-u-ca-persian" : "en-US", { year: "numeric" }) })}</p>

      </div>
    </footer>
  );
}

function Shell() {
  const { t } = useLang();
  const { pathname } = useLocation();
  const imagesVersion = useSiteImagesVersion();
  useRevealObserver();
  useParallax();
  if (pathname.startsWith("/dashboard")) {
    return (
      <div className="min-h-screen bg-[#F3EDE3]">
        <ScrollToTop />
        <Outlet />
      </div>
    );
  }
  return (
    <ConsultProvider render={(props) => <ConsultModal {...props} />}>
      <div className="dj-site">
        <a href="#main" className="dj-skip">{t("common.skip")}</a>
        <ScrollToTop />
        <Header />
        <main id="main" className="dj-main">
          <div key={`${pathname}:${imagesVersion}`} className="dj-page">
            <Outlet />
          </div>
        </main>
        <Footer />
        <FloatingConsult />
      </div>
    </ConsultProvider>
  );
}

export default function Layout() {
  return (
    <DanjehI18nProvider>
      <Shell />
    </DanjehI18nProvider>
  );
}
