import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  Sun,
  Moon,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { I18nProvider } from "@/site/i18n/I18nProvider";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import BrandMark from "@/components/firm/BrandMark";
import ContactChannels from "@/components/firm/ContactChannels";
import { cn } from "@/lib/utils";

function SiteShell({ children }) {
  const { lang, isRtl, toggleLang, theme, toggleTheme } = useSite();
  const t = useCopy(lang);
  const { pathname, hash } = useLocation();
  const [openForPath, setOpenForPath] = useState(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!hash && typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: "/services", label: t.nav.services },
    { to: "/about", label: t.nav.about },
    { to: "/team", label: t.nav.team },
    { to: "/testimonials", label: t.nav.testimonials },
    { to: "/insights", label: t.nav.insights },
    { to: "/faq", label: t.nav.faq },
  ];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="flex min-h-[100dvh] flex-col bg-background text-foreground"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        {t.skipToContent}
      </a>

      {/* Single-line architectural sticky header (height 68px) */}
      <header className="site-header-surface sticky top-0 z-40 border-b border-border/80">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-foreground transition-opacity hover:opacity-85"
          >
            <BrandMark className="text-primary" />
            <span className="font-heading text-base font-semibold tracking-tight whitespace-nowrap">
              {t.brand}
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label={t.footer.navigation}
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "bg-subtle text-foreground"
                      : "text-muted-foreground hover:bg-subtle/70 hover:text-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Utility actions + Single Primary CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              to="/search"
              aria-label={t.nav.search}
              className="pressable inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-subtle hover:text-foreground"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
              className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-subtle hover:text-foreground"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.nav.switchLangAria}
              className="pressable inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:bg-subtle"
            >
              <Globe className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
              <span>{t.nav.switchLang}</span>
            </button>

            <Link
              to="/contact"
              className="pressable hidden h-9 items-center justify-center whitespace-nowrap rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-92 sm:inline-flex"
            >
              {t.primaryCta}
            </Link>

            <button
              type="button"
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="pressable inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-subtle lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation sheet */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-border bg-background px-4 pb-6 pt-4 lg:hidden"
          >
            <nav aria-label={t.footer.navigation} className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors",
                      isActive
                        ? "bg-subtle text-foreground"
                        : "text-muted-foreground hover:bg-subtle/70 hover:text-foreground",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className="pressable mt-3 flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
              >
                {t.primaryCta}
              </NavLink>
            </nav>
          </div>
        )}
      </header>

      {/* Main page content */}
      <div id="main-content" className="flex-1">
        {children || <Outlet />}
      </div>

      {/* Editorial structured footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand statement */}
            <div className="space-y-4 lg:col-span-4">
              <Link to="/" className="inline-flex items-center gap-2.5 text-foreground">
                <BrandMark className="text-primary" />
                <span className="font-heading text-base font-semibold tracking-tight">
                  {t.brand}
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                {t.brandTagline}
              </p>
              <p className="max-w-sm text-xs leading-relaxed text-muted-foreground/90">
                {t.footer.disclaimer}
              </p>
            </div>

            {/* Practice links */}
            <div className="space-y-3 lg:col-span-2">
              <h2 className="text-sm font-semibold text-foreground">
                {t.footer.navigation}
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/services" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.team}
                  </Link>
                </li>
                <li>
                  <Link to="/testimonials" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.testimonials}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources links */}
            <div className="space-y-3 lg:col-span-2">
              <h2 className="text-sm font-semibold text-foreground">
                {t.footer.resources}
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/insights" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.insights}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.faq}
                  </Link>
                </li>
                <li>
                  <Link to="/search" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.nav.search}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.primaryCta}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Governance + Studio link */}
            <div className="space-y-3 lg:col-span-2">
              <h2 className="text-sm font-semibold text-foreground">
                {t.footer.legal}
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/privacy" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-muted-foreground transition-colors hover:text-foreground">
                    {t.footer.terms}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{t.nav.dashboard}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Dynamic contact channels from contact-info plugin */}
            <div className="space-y-3 lg:col-span-2">
              <h2 className="text-sm font-semibold text-foreground">
                {t.footer.contact}
              </h2>
              <ContactChannels placement="footer" compact />
              <Link
                to="/contact"
                className="inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {t.nav.contact}
              </Link>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleLang}
                className="cursor-pointer font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.nav.switchLang}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="cursor-pointer font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {theme === "dark" ? t.nav.themeLight : t.nav.themeDark}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <Toaster position={isRtl ? "bottom-left" : "bottom-right"} />
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <I18nProvider>
      <SiteShell>{children}</SiteShell>
    </I18nProvider>
  );
}
