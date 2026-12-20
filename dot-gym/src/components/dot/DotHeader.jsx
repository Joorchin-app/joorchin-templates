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

  function handleNavClick(event, href) {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    setMobileOpen(false);
    const id = href.slice(1);
    if (isHome) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    } else {
      navigate(`/${href}`);
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-[1216px] mx-auto px-4 md:px-8 h-[72px] flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={(e) => {
            if (isHome) handleNavClick(e, "#hero");
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          aria-label={DOT_BRAND.persianName}
        >
          <DotLogo />
        </Link>

        <nav aria-label="اصلی" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item, idx) => {
            const active = isHome && (location.hash ? location.hash === item.href : idx === 0);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative py-1 font-label text-[13px] font-semibold transition-colors ${
                  active
                    ? "text-on-surface border-b-2 border-primary"
                    : "text-on-surface-variant hover:text-on-surface border-b-2 border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMemberPortal}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-4 bg-surface-container text-on-surface border border-outline-variant rounded-lg font-label text-[13px] font-semibold hover:border-champagne transition-colors cursor-pointer"
          >
            ورود اعضا
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 sm:px-5 bg-primary text-on-primary rounded-lg font-label text-[13px] font-semibold hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] cursor-pointer"
          >
            رزرو جلسه
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center h-[42px] w-[42px] rounded-lg border border-outline-variant bg-surface-container text-on-surface hover:border-champagne transition-colors cursor-pointer"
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
            className="lg:hidden border-t border-outline-variant bg-surface-container-low"
          >
            <nav aria-label="منوی موبایل" className="max-w-[1216px] mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="px-3 py-2.5 rounded-lg font-label text-[14px] font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenMemberPortal();
                }}
                className="sm:hidden mt-2 w-full min-h-[44px] px-4 rounded-lg border border-outline-variant bg-surface-container text-on-surface font-label text-[14px] font-semibold hover:border-champagne transition-colors cursor-pointer"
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
