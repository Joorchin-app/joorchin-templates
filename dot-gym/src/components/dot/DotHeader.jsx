import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { DOT_BRAND, NAV_ITEMS } from "@/data/dotGym";
import DotLogo from "./DotLogo";

export function DotHeader({ onOpenMemberPortal, onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  function isActiveItem(item) {
    const target = item.to || item.href || "/";
    if (target.startsWith("/#")) {
      return isHome && location.hash === target.slice(1);
    }
    if (target === "/") {
      return isHome && (!location.hash || location.hash === "#hero");
    }
    if (target === "/programs" && location.pathname.startsWith("/program/")) {
      return true;
    }
    return location.pathname === target;
  }

  function handleNavClick(event, target) {
    if (!target) return;
    if (target.startsWith("/#")) {
      event.preventDefault();
      setMobileOpen(false);
      const id = target.slice(2);
      if (isHome) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);
      } else {
        navigate(target);
      }
      return;
    }
    setMobileOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-[1216px] mx-auto px-4 md:px-10 h-[68px] flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow rounded-sm"
          aria-label={DOT_BRAND.persianName}
        >
          <DotLogo />
        </Link>

        <nav aria-label="اصلی" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const target = item.to || item.href || "/";
            const active = isActiveItem(item);
            return (
              <Link
                key={target}
                to={target}
                onClick={(e) => handleNavClick(e, target)}
                aria-current={active ? "page" : undefined}
                className={`py-1 font-label text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow rounded-xs ${
                  active
                    ? "text-neon-yellow border-b-2 border-neon-yellow"
                    : "text-dark-on-surface-variant hover:text-dark-on-surface border-b-2 border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMemberPortal}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant rounded-md font-label text-[13px] font-semibold hover:border-neon-amber transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow cursor-pointer"
          >
            ورود اعضا
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 bg-primary text-on-primary rounded-md font-label text-[13px] font-semibold dg-neon-glow-btn hover:opacity-90 active:scale-[0.985] transition-[opacity,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-yellow cursor-pointer"
          >
            رزرو جلسه
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-[44px] w-[44px] rounded-md border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface hover:border-neon-amber transition-colors duration-150 cursor-pointer"
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <Motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low"
          >
            <nav aria-label="منوی موبایل" className="max-w-[1216px] mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const target = item.to || item.href || "/";
                const active = isActiveItem(item);
                return (
                  <Link
                    key={target}
                    to={target}
                    onClick={(e) => handleNavClick(e, target)}
                    className={`px-3 py-2.5 rounded-md font-label text-[14px] font-semibold transition-colors duration-150 ${
                      active
                        ? "text-neon-yellow bg-dark-surface-container border border-neon-amber/30"
                        : "text-dark-on-surface-variant hover:text-dark-accent-text hover:bg-dark-surface-container"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenMemberPortal();
                }}
                className="sm:hidden mt-2 w-full min-h-[44px] px-4 rounded-md border border-dark-outline-variant bg-dark-surface-container text-dark-on-surface font-label text-[14px] font-semibold hover:border-neon-amber transition-colors duration-150 cursor-pointer"
              >
                ورود اعضا
              </button>
            </nav>
          </Motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default DotHeader;
