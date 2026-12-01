import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, MapPin, Phone, Mail, Instagram, Facebook, Send, Clock } from "lucide-react";
import { createEntity } from "@/api/joorchin";
import { SalonI18nProvider, useSalonI18n } from "./i18n.jsx";

const NAV = [
  { to: "/", key: "nav.home" },
  { to: "/services", key: "nav.services" },
  { to: "/about", key: "nav.about" },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/contact", key: "nav.contact" },
];

export function Logo({ className = "" }) {
  const { lang, t } = useSalonI18n();
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label={t("brand.name")}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="aurora-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#db7f91" />
            <stop offset="1" stopColor="#b8925a" />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="19" fill="none" stroke="url(#aurora-g)" strokeWidth="1.5" />
        <path d="M20 7c4 6 4 10 0 14-4-4-4-8 0-14Z" fill="url(#aurora-g)" />
        <path d="M9 22c6-1 9 1 11 6-5 1-9-1-11-6Z" fill="url(#aurora-g)" opacity=".75" />
        <path d="M31 22c-6-1-9 1-11 6 5 1 9-1 11-6Z" fill="url(#aurora-g)" opacity=".75" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-semibold tracking-tight text-brand-900">
          {lang === "fa" ? t("brand.nameFa") : t("brand.name")}
        </span>
        <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-gold-700">
          {lang === "fa" ? "Beauty Lounge" : "Beauty Lounge"}
        </span>
      </span>
    </Link>
  );
}

export function LanguageToggle({ className = "" }) {
  const { lang, setLang, t } = useSalonI18n();
  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      dir="ltr"
      className={`inline-flex items-center rounded-full border border-brand-200 bg-white/80 p-1 text-xs font-semibold ${className}`}
    >
      {[
        { code: "en", label: "EN" },
        { code: "fa", label: "فا" },
      ].map((opt) => (
        <button
          key={opt.code}
          type="button"
          onClick={() => setLang(opt.code)}
          aria-pressed={lang === opt.code}
          className={`rounded-full px-3 py-1.5 transition ${
            lang === opt.code ? "bg-brand-600 text-on-brand shadow-sm" : "text-brand-800 hover:bg-brand-50"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { t } = useSalonI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkCls = ({ isActive }) =>
    `relative px-1 py-2 text-sm font-medium transition-colors ${
      isActive ? "text-brand-700" : "text-neutral-700 hover:text-brand-700"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all ${
        scrolled ? "border-b border-brand-100 bg-white/85 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-max flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={linkCls}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <Link
            to="/booking"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-on-brand shadow-md transition hover:bg-brand-700"
          >
            {t("common.book")}
          </Link>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-full p-2 text-brand-800 hover:bg-brand-50"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-brand-100 bg-white/95 backdrop-blur md:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base ${isActive ? "bg-brand-50 text-brand-700" : "text-neutral-800"}`
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
            <Link
              to="/booking"
              className="mt-2 rounded-full bg-brand-600 px-5 py-3 text-center font-semibold text-on-brand"
            >
              {t("common.book")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function Newsletter() {
  const { t } = useSalonI18n();
  const [state, setState] = useState("idle");
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email") || "");
    setState("pending");
    try {
      await createEntity("inquiry", { name: email, message: "Newsletter subscription" });
      setState("done");
      form.reset();
    } catch {
      setState("done");
      form.reset();
    }
  }
  return (
    <form onSubmit={submit} className="mt-4 flex gap-2">
      <input
        name="email"
        type="email"
        required
        dir="ltr"
        placeholder={t("footer.emailPlaceholder")}
        className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 outline-none focus:border-gold-300"
      />
      <button
        type="submit"
        disabled={state === "pending"}
        className="rounded-full bg-gold-300 px-4 py-2.5 text-sm font-semibold text-brand-950 transition hover:bg-gold-100 disabled:opacity-60"
      >
        {state === "done" ? "✓" : t("footer.subscribe")}
      </button>
    </form>
  );
}

function Footer() {
  const { t } = useSalonI18n();
  return (
    <footer className="mt-24 bg-brand-950 text-white/80">
      <div className="container-max grid gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="rounded-2xl bg-white/95 p-3 inline-block">
            <Logo />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-white/70">{t("footer.about")}</p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Send].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-gold-300 hover:text-gold-300"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-lg text-white">{t("footer.quickLinks")}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV.concat({ to: "/booking", key: "nav.booking" }).map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-gold-300">
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg text-white">{t("footer.contactUs")}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={17} className="mt-0.5 shrink-0 text-gold-300" />{t("contact.address")}</li>
            <li className="flex gap-3"><Phone size={17} className="mt-0.5 shrink-0 text-gold-300" /><span dir="ltr">{t("contact.phone")}</span></li>
            <li className="flex gap-3"><Mail size={17} className="mt-0.5 shrink-0 text-gold-300" />{t("contact.email")}</li>
            <li className="flex gap-3"><Clock size={17} className="mt-0.5 shrink-0 text-gold-300" /><span>{t("contact.hours.mon")}<br />{t("contact.hours.sun")}</span></li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg text-white">{t("footer.newsletter")}</h3>
          <p className="mt-4 text-sm text-white/70">{t("footer.newsletterText")}</p>
          <Newsletter />
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">{t("footer.rights")}</div>
    </footer>
  );
}

function Shell({ children }) {
  const { dir, lang } = useSalonI18n();
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);
  return (
    <div dir={dir} lang={lang} className="min-h-screen font-body text-ink">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

/** Wrap each page: provides EN/FA context, RTL switching, header and footer. */
export default function SalonLayout({ children }) {
  return (
    <SalonI18nProvider>
      <Shell>{children}</Shell>
    </SalonI18nProvider>
  );
}
