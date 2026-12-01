import { useEffect, useState } from "react";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { goToSection, navigate, type Route } from "@/lib/router";
import { useT } from "@/lib/i18n";
import { Button, Logo } from "@/components/ui";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export function Navbar({ route }: { route: Route }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [route.path]);

  const links = [
    { key: "courses", active: route.path.startsWith("/course"), onClick: () => navigate("/courses") },
    { key: "paths", active: route.path.startsWith("/paths"), onClick: () => goToSection("paths") },
    { key: "why", active: false, onClick: () => goToSection("why") },
    { key: "dashboard", active: route.path.startsWith("/dashboard"), onClick: () => navigate("/dashboard") },
  ];

  return (
    <header className={cn("sticky top-0 z-40 transition-all duration-300", scrolled || open ? "border-b-2 border-ink-100 bg-cream/90 backdrop-blur-md" : "bg-transparent")}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 xl:gap-6">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <button
              key={l.key}
              type="button"
              onClick={l.onClick}
              className={cn(
                "cursor-pointer whitespace-nowrap rounded-full px-2.5 py-2 text-[15px] font-bold transition-colors xl:px-4",
                /* the anchor link yields its slot to the language switch on narrow desktops */
                l.key === "why" && "hidden xl:block",
                l.active ? "bg-brand-100 text-brand-800" : "text-ink-700 hover:bg-white hover:text-brand-700",
              )}
            >
              {t(`nav.${l.key}`)}
            </button>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink-200 bg-white text-ink-700 transition-colors hover:border-brand-400 hover:text-brand-700 xl:flex"
            aria-label={t("nav.openDashboard")}
            title={t("nav.dashboard")}
          >
            <LayoutDashboard size={18} />
          </button>
          <Button size="sm" to="/courses" className="h-11 px-5">
            {t("nav.start")}
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink-200 bg-white text-ink-900 lg:hidden"
          aria-label={t("nav.toggleMenu")}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="anim-fade-in border-t-2 border-ink-100 bg-white px-5 py-4 lg:hidden">
          <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-ink-100 px-1 pb-4">
            <span className="text-sm font-bold text-ink-500">{t("lang.label")}</span>
            <LanguageSwitch />
          </div>
          <div className="mt-3 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.key}
                type="button"
                onClick={l.onClick}
                className={cn(
                  "cursor-pointer rounded-2xl px-4 py-3 text-start text-base font-bold transition-colors",
                  l.active ? "bg-brand-100 text-brand-800" : "text-ink-700 hover:bg-brand-50",
                )}
              >
                {t(`nav.${l.key}`)}
              </button>
            ))}
          </div>
          <Button full className="mt-3" to="/courses">
            {t("nav.start")}
          </Button>
        </div>
      )}
    </header>
  );
}
