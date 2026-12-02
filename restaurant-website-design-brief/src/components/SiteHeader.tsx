"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { RESTAURANT } from "@/data/restaurant";
import { useI18n } from "@/i18n/I18nProvider";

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

export function PhoneIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t, locale } = useI18n();

  const links = [
    { href: "/#menu", label: t("nav.menu") },
    { href: "/#story", label: t("nav.story") },
    { href: "/#reviews", label: t("nav.reviews") },
    { href: "/#visit", label: t("nav.visit") },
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

  const overDarkHero = pathname === "/" && !scrolled;
  const lightText = scrolled || overDarkHero;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-bark/25 bg-espresso/95 text-cream shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md"
            : lightText
              ? "bg-transparent text-cream"
              : "bg-transparent text-espresso"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5" aria-label={`${t("brand.name")} — ${t("nav.home")}`}>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
                lightText ? "border-brass/45 bg-ember/15 text-ember" : "border-terracotta/35 bg-terracotta/10 text-terracotta"
              }`}
            >
              <FlameMark className="h-5 w-5 transition-transform duration-500 group-hover:scale-110" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.12rem] font-semibold tracking-tight">
                {t("brand.name")}
              </span>
              <span className={`eyebrow mt-1 block text-[0.52rem] ${lightText ? "text-brass" : "text-terracotta"}`}>
                {t("brand.city")}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-[0.78rem] font-bold transition-colors ${
                  lightText ? "text-cream/75 hover:text-cream" : "text-ink/70 hover:text-ink"
                } ${locale === "en" ? "uppercase tracking-[0.13em]" : "tracking-normal"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/menu"
              className={`rounded-full px-3.5 py-2 text-[0.78rem] font-bold transition-colors ${
                lightText ? "text-cream/75 hover:text-cream" : "text-ink/70 hover:text-ink"
              } ${locale === "en" ? "uppercase tracking-[0.13em]" : "tracking-normal"}`}
            >
              {t("nav.fullMenu")}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher tone={lightText ? "dark" : "light"} />
            <a
              href={RESTAURANT.phoneHref}
              dir="ltr"
              className={`hidden items-center gap-2 rounded-full border px-3.5 py-2 text-[0.76rem] font-bold transition-colors xl:inline-flex ${
                lightText
                  ? "border-cream/20 text-cream/85 hover:border-brass/60 hover:text-brass"
                  : "border-ink/20 text-ink/75 hover:border-terracotta/50 hover:text-terracotta"
              }`}
            >
              <PhoneIcon />
              {RESTAURANT.phone}
            </a>
            <Link href="/#reserve" className="btn-primary hidden !px-5 !py-2.5 text-[0.78rem] sm:inline-flex">
              {t("nav.reserve")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors lg:hidden ${
                lightText ? "border-cream/25 text-cream" : "border-ink/20 text-ink"
              }`}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[2px] w-5 rounded bg-current transition-all duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-5 rounded bg-current transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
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
          className={`absolute inset-0 bg-espresso/70 backdrop-blur-sm transition-opacity duration-400 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <nav
          className={`grain absolute inset-x-0 top-0 origin-top bg-espresso px-6 pb-8 pt-24 text-cream transition-all duration-500 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
          }`}
          aria-label="Mobile"
        >
          <div className="mb-5 flex items-center justify-between">
            <LanguageSwitcher tone="dark" />
            <span className="eyebrow text-[0.52rem] text-brass">{t("nav.language")}</span>
          </div>
          <ul className="space-y-1">
            {[...links, { href: "/menu", label: t("nav.fullMenu") }].map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-baseline justify-between border-b border-cream/10 py-3.5 font-display text-xl font-medium"
                >
                  {link.label}
                  <span className="eyebrow text-[0.55rem] text-brass">{locale === "fa" ? `۰${i + 1}` : `0${i + 1}`}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 space-y-3">
            <Link href="/#reserve" className="btn-primary w-full">
              {t("nav.reserve")}
            </Link>
            <a href={RESTAURANT.phoneHref} className="btn-ghost w-full !border-cream/30 !text-cream">
              <PhoneIcon /> <span dir="ltr">{RESTAURANT.phone}</span>
            </a>
            <p className="pt-1 text-center text-xs text-cream/55">
              {locale === "fa"
                ? `${RESTAURANT.address.line2Fa} · ${RESTAURANT.address.city}`
                : `${RESTAURANT.address.line1} · ${RESTAURANT.address.city}`}
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
