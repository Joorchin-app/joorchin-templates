import { useEffect, useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "./icons.jsx";
import { Button, LanguageSwitch } from "./ui.jsx";
import { cn } from "@/lib/pulsefit/cn.js";
import { scrollToId, useBooking } from "@/lib/pulsefit/booking-context.jsx";
import { useSite } from "@/lib/pulsefit/data.js";

export function Navbar({ menuOpen, setMenuOpen }) {
  const { t, f } = useSite();
  const { requestBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const LINKS = [
    { id: "classes", label: t.nav.classes },
    { id: "schedule", label: t.nav.schedule },
    { id: "coaches", label: t.nav.coaches },
    { id: "pricing", label: t.nav.pricing },
    { id: "results", label: t.nav.results },
  ];
  const ids = LINKS.map((l) => l.id).join(",");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = [...ids.split(","), "book"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const book = () => {
    setMenuOpen(false);
    window.setTimeout(() => requestBooking(), 20);
  };
  const goMobile = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => scrollToId(id), 20);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          scrolled || menuOpen ? "border-white/10 bg-ink-950/85 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={cn(
                  "relative px-4 py-2 font-cond text-[15px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-white",
                  active === l.id ? "text-white" : "text-white/60",
                )}
              >
                {l.label}
                <span className={cn("absolute inset-x-4 -bottom-0.5 h-0.5 origin-left -skew-x-12 bg-blaze transition-transform duration-300", active === l.id ? "scale-x-100" : "scale-x-0")} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={`tel:${t.studio.phoneHref}`} className="hidden items-center gap-2 font-cond text-sm font-semibold tracking-wider text-white/60 transition-colors hover:text-white xl:flex" lang="en">
              <Phone className="size-4 text-volt" />
              {t.studio.phone}
            </a>
            <LanguageSwitch className="hidden lg:inline-flex" />
            <button
              type="button"
              onClick={book}
              className="hidden h-11 -skew-x-12 items-center bg-volt px-6 font-cond text-sm font-extrabold uppercase tracking-[0.14em] text-black transition hover:bg-white hover:shadow-[0_0_30px_-4px_rgba(204,255,0,0.7)] sm:inline-flex"
            >
              <span className="skew-x-12">{t.nav.freeClass}</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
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
        className={cn("fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink-950 px-5 pb-10 pt-24 transition-all duration-500 lg:hidden", menuOpen ? "visible opacity-100" : "invisible opacity-0")}
      >
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-10 h-[130%] w-24 rotate-[18deg] bg-blaze/15" />
        <div aria-hidden className="pointer-events-none absolute right-16 -top-10 h-[130%] w-1 rotate-[18deg] bg-volt/40" />
        <nav aria-label="Mobile" className="relative flex flex-col">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => goMobile(e, l.id)}
              className={cn(
                "flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-4xl uppercase transition-all duration-500 hover:text-blaze sm:text-5xl",
                menuOpen ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0",
              )}
              style={{ transitionDelay: menuOpen ? `${80 + i * 50}ms` : "0ms" }}
            >
              <span className="font-cond text-sm font-bold tracking-widest text-volt">{f.n(`0${i + 1}`)}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="relative mt-auto space-y-6 pt-10">
          <LanguageSwitch onNavigate={() => {}} />
          <Button size="lg" arrow className="w-full" onClick={book}>
            {t.nav.claim}
          </Button>
          <div className="flex flex-col gap-2 text-sm text-white/55">
            <span className="flex items-center gap-2">
              <MapPin className="size-4 text-blaze" />
              {t.studio.address}
            </span>
            <a href={`tel:${t.studio.phoneHref}`} className="flex items-center gap-2">
              <Phone className="size-4 text-blaze" />
              {t.studio.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
