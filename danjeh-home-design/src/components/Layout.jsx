/**
 * Danjeh Home layout — platform-discovered via src/components Layout.jsx.
 * Wraps every page in the site chrome: brand header with bilingual navigation,
 * a language toggle, a consultation CTA, and the studio footer. Renders
 * <Outlet/> for the active page route.
 */
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Instagram, MessageCircle, Menu, Phone, X } from "lucide-react";
import { DanjehI18nProvider, useLang } from "@/lib/danjeh-i18n";
import { text } from "@/site/shared";
import config from "@/site/config.json";

const NAV = config.nav;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Header() {
  const { locale, dir, setLocale, t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [dir]);

  const linkClass = ({ isActive }) =>
    "text-sm font-medium transition-colors " +
    (isActive
      ? "text-primary"
      : "text-muted-foreground hover:text-foreground");

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary font-semibold text-primary-foreground">
            دانژه
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-foreground">
              {text(config.brand, locale)}
            </span>
            <span className="text-[10px] tracking-[0.18em] text-muted-foreground">
              {t("brand.sub")}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <NavLink key={item.slug} to={item.path} end={item.path === "/"} className={linkClass}>
              {text(item.label, locale)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocale(locale === "fa" ? "en" : "fa")}
            className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {locale === "fa" ? "EN" : "FA"}
          </button>
          <a
            href={config.studio.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-md border border-border px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground sm:block"
            aria-label={t("nav.contact")}
          >
            <Instagram className="h-4 w-4" />
          </a>
          <Link
            to="/contact"
            className="hidden rounded-md bg-primary px-3.5 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:block"
          >
            {t("nav.consult")}
          </Link>
          <button
            type="button"
            className="rounded-md border border-border p-2 text-muted-foreground lg:hidden"
            aria-label={t("nav.menu")}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            {NAV.map((item) => (
              <NavLink
                key={item.slug}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  "rounded-md px-3 py-2 text-sm " +
                  (isActive
                    ? "bg-accent text-foreground"
                    : "text-muted-foreground")
                }
              >
                {text(item.label, locale)}
              </NavLink>
            ))}
            <a
              href={config.studio.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground"
            >
              <Instagram className="h-4 w-4" /> {t("footer.studio")} Instagram
            </a>
            <a
              href={`https://wa.me/${config.studio.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground"
            >
              <Phone className="h-4 w-4" /> {t("contact.whatsapp")}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { locale, t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary font-semibold text-primary-foreground">
              دانژه
            </span>
            <span className="text-sm font-semibold">{text(config.brand, locale)}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {t("footer.about")}
          </p>
          <a
            href={config.studio.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <Instagram className="h-4 w-4" /> {config.studio.instagramHandle}
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">{t("footer.quick")}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.slug}>
                <Link
                  to={item.path}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {text(item.label, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">{t("footer.services")}</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              { label: t("services.title") },
              { label: t("curtainsPage.eyebrow") },
              { label: t("about.eyebrow") },
            ].map((x, i) => (
              <li key={i} className="text-muted-foreground">
                {x.label}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">{t("footer.studio")}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>{text(config.studio.address, locale)}</li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href={`https://wa.me/${config.studio.whatsapp}`} target="_blank" rel="noreferrer">
                {t("contact.whatsapp")}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <span>{config.studio.phone.en}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground sm:px-6">
          <p>{t("footer.rights").replace("{year}", String(year))}</p>
          <p className="mt-1">{t("footer.sampleNote")}</p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <DanjehI18nProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <ScrollToTop />
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </DanjehI18nProvider>
  );
}
