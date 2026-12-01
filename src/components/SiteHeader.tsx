"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { RESTAURANT } from "@/data/restaurant";
import { getDict, type Locale } from "@/i18n/config";

export function FlameMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path
        d="M16 4c2.6 4.4 6.5 7 6.5 12.2A6.5 6.5 0 0 1 16 22.7a6.5 6.5 0 0 1-6.5-6.5c0-2.7 1.3-4.6 2.9-6.1.3 1.9 1.3 3.1 2.6 3.5C15.2 9.9 15 7.2 16 4Z"
        fill="currentColor"
      />
      <path d="M6 26.5h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".55" />
      <path d="M9 29.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".3" />
    </svg>
  );
}

/** Swaps the locale segment while keeping the visitor on the same page. */
function useLocaleSwitch(locale: Locale) {
  const pathname = usePathname() || `/${locale}`;
  const other: Locale = locale === "fa" ? "en" : "fa";
  const segments = pathname.split("/").filter(Boolean);
  segments[0] = other;
  return { href: `/${segments.join("/")}` || `/${other}`, other };
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { href: switchHref } = useLocaleSwitch(locale);

  const links = [
    { href: `/${locale}#menu`, label: dict.nav.menu },
    { href: `/${locale}#story`, label: dict.nav.story },
    { href: `/${locale}#reviews`, label: dict.nav.reviews },
    { href: `/${locale}#visit`, label: dict.nav.visit },
    { href: `/${locale}/menu`, label: dict.nav.fullMenu },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const overDarkHero = isHome && !scrolled;
  const onDark = scrolled || overDarkHero;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-bark/25 bg-espresso/95 text-cream shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md"
            : overDarkHero
              ? "bg-transparent text-cream"
              : "bg-cream/90 text-espresso backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href={`/${locale}`} className="group flex items-center gap-2.5" aria-label={dict.common.brand}>
            <span
              className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
                onDark ? "border-brass/45 bg-ember/15 text-ember" : "border-terracotta/35 bg-terracotta/10 text-terracotta"
              }`}
            >
              <FlameMark className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.15rem] font-semibold tracking-tight">
                {dict.common.brand}
              </span>
              <span className={`eyebrow mt-0.5 block text-[0.55rem] ${onDark ? "text-brass" : "text-terracotta"}`}>
                {dict.common.city}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={dict.common.menu}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-[0.78rem] font-bold uppercase tracking-[0.13em] transition-colors ${
                  onDark ? "text-cream/75 hover:text-cream" : "text-ink/70 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={switchHref}
              hrefLang={locale === "fa" ? "en" : "fa"}
              aria-label={`${dict.common.language}: ${dict.common.switchTo}`}
              className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 text-[0.72rem] font-bold transition-colors ${
                onDark
                  ? "border-cream/25 text-cream/85 hover:border-brass/60 hover:text-brass"
                  : "border-ink/20 text-ink/75 hover:border-terracotta/50 hover:text-terracotta"
              }`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3.5 12h17M12 3.5c2.5 2.3 3.8 5.3 3.8 8.5s-1.3 6.2-3.8 8.5c-2.5-2.3-3.8-5.3-3.8-8.5S9.5 5.8 12 3.5Z" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              {dict.common.switchTo}
            </Link>

            <a
              href={RESTAURANT.phoneHref}
              className={`hidden items-center gap-2 rounded-full border px-3.5 py-2 text-[0.78rem] font-bold transition-colors xl:inline-flex ${
                onDark
                  ? "border-cream/20 text-cream/85 hover:border-brass/60 hover:text-brass"
                  : "border-ink/20 text-ink/75 hover:border-terracotta/50 hover:text-terracotta"
              }`}
            >
              <PhoneIcon />
              <span className="ltr-inline">{RESTAURANT.phone}</span>
            </a>

            <Link href={`/${locale}#reserve`} className="btn-primary hidden !px-5 !py-2.5 text-[0.78rem] sm:inline-flex">
              {dict.common.reserveTable}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? dict.common.close : dict.nav.menu}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden ${
                onDark ? "border-cream/25 text-cream" : "border-ink/20 text-ink"
              }`}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute inset-x-0 h-[2px] rounded bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute inset-x-0 top-1.5 h-[2px] rounded bg-current transition-all duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
                <span className={`absolute inset-x-0 h-[2px] rounded bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-espresso/70 backdrop-blur-sm transition-opacity duration-400 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <nav
          className={`grain absolute inset-x-0 top-0 origin-top overflow-y-auto bg-espresso px-6 pb-8 pt-24 text-cream transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"}`}
          aria-label={dict.common.menu}
        >
          <ul className="space-y-1">
            {links.map((link, i) => (
              <li key={link.href}>
                <Link href={link.href} className="flex items-baseline justify-between border-b border-cream/10 py-4 font-display text-2xl font-medium">
                  {link.label}
                  <span className="eyebrow text-[0.55rem] text-brass">{locale === "fa" ? `۰${i + 1}` : `0${i + 1}`}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-3">
            <Link href={`/${locale}#reserve`} className="btn-primary w-full">
              {dict.common.reserveTable}
            </Link>
            <a href={RESTAURANT.phoneHref} className="btn-ghost w-full !border-cream/30 !text-cream">
              <PhoneIcon /> {dict.common.call} <span className="ltr-inline">{RESTAURANT.phone}</span>
            </a>
            <Link
              href={switchHref}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-brass/40 py-3 text-[0.8rem] font-bold text-brass"
              hrefLang={locale === "fa" ? "en" : "fa"}
            >
              {dict.common.switchTo}
            </Link>
            <p className="pt-1 text-center text-xs text-cream/55">
              {RESTAURANT.address.line1} · {dict.common.city}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
