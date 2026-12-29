import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BadgeCheck, Bolt, ChevronDown, Menu, Phone, Search, ShoppingCart, User, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { NAV_ITEMS, ROUTES } from "@/lib/nav";
import { useScrollProgress } from "@/lib/motion";
import { useShop } from "@/store/shop";
import { toFa } from "@/lib/format";
import { Logo } from "./glyphs";

const SEARCH_HINTS = ["دوربین ColorVu", "پکیج باغ", "NVR 32 کاناله", "هارد بنفش"];

export default function Header() {
  const navigate = useNavigate();
  const progress = useScrollProgress();
  const { totalQty, setCartOpen, pushToast } = useShop();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hint, setHint] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setHint((h) => (h + 1) % SEARCH_HINTS.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        navigate(ROUTES.search);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate]);

  function submitSearch() {
    const q = query.trim();
    if (!q) {
      pushToast("لطفاً نام دوربین، برند یا کاربری مورد نظر را وارد کنید.", "info");
      inputRef.current?.focus();
      return;
    }
    navigate(`${ROUTES.products}?q=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  }

  return (
    <>
      {/* ---------- top utility bar ---------- */}
      <div className="bg-brand-graphite text-xs text-gray-300 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-brand-yellow" />
            <span>
              تلفن تماس تخصصی:{" "}
              <a href="tel:02188888888" dir="ltr" className="font-semibold text-white transition-colors hover:text-brand-yellow">
                ۰۲۱-۸۸۸۸۸۸۸۸
              </a>
            </span>
          </div>
          <div className="hidden items-center gap-2 text-gray-300 md:flex">
            <Bolt className="h-3.5 w-3.5 text-brand-yellow" />
            <span>ارسال فوری به سراسر کشور</span>
          </div>
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-brand-yellow" />
            <span>ضمانت اصالت و ۳۶ ماه گارانتی طلایی</span>
          </div>
        </div>
      </div>

      {/* ---------- sticky main header ---------- */}
      <header className={cn("sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md transition-shadow", compact ? "shadow-industrial" : "shadow-sm")}>
        <div className="h-[3px] w-full bg-transparent">
          <div className="h-full bg-brand-yellow transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={cn("flex items-center justify-between gap-4 transition-all", compact ? "py-2.5" : "py-3.5")}>
            <Link to={ROUTES.home} className="group flex shrink-0 items-center gap-3">
              <Logo size={compact ? 38 : 44} />
              <div>
                <div className="text-xl leading-none font-black tracking-tight text-brand-graphite">ایمن صنعت</div>
                <div className="mt-1 text-[11px] font-medium text-brand-steel">سیستم‌های حفاظتی و نظارتی</div>
              </div>
            </Link>

            {/* desktop search */}
            <div className="mx-4 hidden max-w-xl flex-1 lg:flex">
              <div className="relative w-full">
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                  type="text"
                  placeholder={`جستجو در ${SEARCH_HINTS[hint]} …`}
                  className="w-full rounded-xl border border-gray-200 bg-brand-light py-2.5 pr-4 pl-12 text-sm text-brand-graphite transition placeholder:text-brand-steel focus:border-brand-yellow focus:bg-white focus:outline-none"
                />
                <kbd className="pointer-events-none absolute top-1/2 left-11 hidden -translate-y-1/2 font-mono text-[10px] text-brand-steel/70 xl:block" dir="ltr">
                  ⌘K
                </kbd>
                <button
                  onClick={submitSearch}
                  aria-label="جستجو"
                  className="absolute top-1/2 left-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-brand-graphite text-brand-yellow transition hover:bg-brand-surface"
                >
                  <Search className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => pushToast("ورود و عضویت در پنل مشتریان به‌زودی فعال می‌شود.", "info")}
                className="hidden items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-brand-graphite transition hover:border-gray-300 hover:text-brand-steel sm:inline-flex"
              >
                <User className="h-4 w-4 text-brand-steel" />
                <span>ورود / عضویت</span>
              </button>

              <button
                onClick={() => setCartOpen(true)}
                aria-label="سبد خرید"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand-graphite transition hover:bg-gray-200"
              >
                <ShoppingCart className="h-5 w-5" />
                <span
                  className={cn(
                    "absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-yellow px-1 text-[11px] font-extrabold text-brand-graphite shadow-sm transition-transform",
                    totalQty > 0 && "scale-100",
                    totalQty === 0 && "scale-90 opacity-70",
                  )}
                >
                  {toFa(totalQty)}
                </span>
              </button>

              <Link
                to={ROUTES.consultation}
                className="hidden items-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-sm font-bold text-brand-graphite shadow-sm transition hover:bg-brand-yellow-hover md:inline-flex"
              >
                <span>درخواست مشاوره رایگان</span>
              </Link>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="منو"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-brand-graphite lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* desktop secondary nav */}
          <nav className="hidden items-center justify-between border-t border-gray-100 py-2.5 text-sm font-medium text-brand-graphite lg:flex">
            <div className="flex items-center gap-7">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  className={({ isActive }) =>
                    cn(
                      "group relative pb-1 transition-colors",
                      isActive ? "font-bold text-brand-graphite" : "text-brand-graphite/85 hover:text-brand-yellow-hover",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={cn(
                          "absolute right-0 -bottom-0.5 h-0.5 bg-brand-yellow transition-all duration-300",
                          isActive ? "w-full" : "w-0 group-hover:w-full",
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-brand-steel">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>کارشناسان فنی هم‌اکنون آنلاین هستند</span>
            </div>
          </nav>

          {/* mobile menu */}
          <div
            className={cn(
              "overflow-hidden border-gray-200 transition-all duration-300 lg:hidden",
              mobileOpen ? "max-h-[640px] border-t py-4 opacity-100" : "max-h-0 py-0 opacity-0",
            )}
          >
            <div className="relative mb-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                type="text"
                placeholder={`جستجو در ${SEARCH_HINTS[hint]} …`}
                className="w-full rounded-xl border border-gray-200 bg-brand-light py-2.5 pr-4 pl-10 text-sm focus:border-brand-yellow focus:outline-none"
              />
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-brand-steel" />
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              {NAV_ITEMS.filter((i) => i.to !== ROUTES.home).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg bg-brand-light p-2.5 text-brand-graphite"
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 -rotate-90 text-brand-steel" />
                </Link>
              ))}
            </div>
            <Link
              to={ROUTES.consultation}
              onClick={() => setMobileOpen(false)}
              className="mt-3 block w-full rounded-xl bg-brand-yellow py-2.5 text-center text-sm font-bold text-brand-graphite"
            >
              درخواست مشاوره رایگان
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
