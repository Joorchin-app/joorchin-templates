import { useEffect, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { useI18n } from "@/lib/i18n-context.js";
import { useCopy } from "@/lib/copy.js";
import { saveLocale } from "@/lib/locale.js";
import { cn } from "@/lib/utils.js";
import { STUDIO_CONTACT } from "@/content/gym.js";
import { PulseMark } from "./icons.jsx";
import { Button } from "./ui.jsx";

const LINKS = [
  { id: "classes", key: "nav.classes" },
  { id: "schedule", key: "nav.schedule" },
  { id: "coaches", key: "nav.coaches" },
  { id: "pricing", key: "nav.pricing" },
  { id: "results", key: "nav.results" },
];

export function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function SiteHeader({ menuOpen, setMenuOpen, onBook }) {
  const { t, fa, digits } = useCopy();
  const { setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = [...LINKS.map((l) => l.id), "book"].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const switchLocale = () => {
    const next = fa ? "en" : "fa";
    saveLocale(next);
    setLocale(next);
  };

  const bookFromMenu = () => {
    setMenuOpen(false);
    window.setTimeout(onBook, 20);
  };

  const goFromMenu = (id) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToSection(id), 20);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          scrolled || menuOpen ? "border-white/10 bg-ink-950/85 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20">
          <a href="#top" onClick={() => setMenuOpen(false)} aria-label={t("nav.logo")} className="group flex items-center gap-2.5">
            <span className="grid size-10 -skew-x-12 place-items-center bg-blaze transition-colors duration-300 group-hover:bg-volt">
              <PulseMark className="size-6 skew-x-12 text-black" />
            </span>
            <span className="font-display text-2xl uppercase leading-none tracking-wide">
              {t("studio.name")}
              <span className="text-blaze">{fa ? "" : "FIT"}</span>
            </span>
          </a>

          <nav aria-label={t("nav.classes")} className="hidden items-center lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={cn(
                  "relative px-4 py-2 font-cond text-[15px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-white",
                  active === l.id ? "text-white" : "text-white/60",
                )}
              >
                {t(l.key)}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left -skew-x-12 bg-blaze transition-transform duration-300",
                    active === l.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={switchLocale}
              aria-label={t("nav.language")}
              className="h-10 border border-white/20 px-3 font-cond text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-volt hover:text-volt"
            >
              {t("nav.switch")}
            </button>
            <a
              href={`tel:${STUDIO_CONTACT.phoneHref}`}
              className="hidden items-center gap-2 font-cond text-sm font-semibold tracking-wider text-white/60 transition-colors hover:text-white xl:flex"
            >
              <Phone className="size-4 text-volt" />
              {t("studio.phone")}
            </a>
            <button
              type="button"
              onClick={onBook}
              className="hidden h-11 -skew-x-12 items-center bg-volt px-6 font-cond text-sm font-extrabold uppercase tracking-[0.14em] text-black transition hover:bg-white hover:shadow-[0_0_30px_-4px_rgba(204,255,0,0.7)] sm:inline-flex"
            >
              <span className="skew-x-12">{t("nav.cta")}</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t("nav.close") : t("nav.open")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center border border-white/15 text-white transition-colors hover:border-volt hover:text-volt lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-950 px-5 pb-10 pt-24 transition-all duration-500 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label={t("nav.classes")} className="relative flex flex-col">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                goFromMenu(l.id);
              }}
              className={cn(
                "flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-5xl uppercase transition-all duration-500 hover:text-blaze",
                menuOpen ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0 rtl:translate-x-6",
              )}
              style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms" }}
            >
              <span className="font-cond text-sm font-bold tracking-widest text-volt">{digits(String(i + 1).padStart(2, "0"))}</span>
              {t(l.key)}
            </a>
          ))}
        </nav>
        <div className="relative mt-auto space-y-6 pt-10">
          <Button size="lg" arrow className="w-full" onClick={bookFromMenu}>
            {t("hero.cta")}
          </Button>
          <div className="flex flex-col gap-2 text-sm text-white/55">
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-blaze" />
              {t("studio.address")}
            </span>
            <a href={`tel:${STUDIO_CONTACT.phoneHref}`} className="flex items-center gap-2">
              <Phone className="size-4 text-blaze" />
              {t("studio.phone")}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
