import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BadgeCheck, Bolt, ChevronDown, Menu, Phone, Search, ShoppingCart, User, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { NAV_ITEMS, ROUTES } from "@/lib/nav";
import { useScrollProgress } from "@/lib/motion";
import { useShop } from "@/store/shop";
import { toFa } from "@/lib/format";
import { Logo } from "./glyphs";

const SEARCH_PLACEHOLDER = "جستجوی دوربین، برند، فناوری یا مدل…";

export default function Header() {
  const navigate = useNavigate();
  const progress = useScrollProgress();
  const { totalQty, setCartOpen, pushToast } = useShop();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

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
                  aria-label="جستجو در محصولات"
                  dir="auto"
                  placeholder={SEARCH_PLACEHOLDER}
                  className="w-full rounded-xl border border-gray-200 bg-brand-light py-2.5 pr-4 pl-12 text-sm text-brand-graphite transition-[border-color,background-color] duration-150 ease-out placeholder:text-brand-steel focus:border-brand-yellow focus:bg-white focus:outline-none xl:pl-20"
                />
                <kbd className="pointer-events-none absolute top-1/2 left-12 hidden -translate-y-1/2 rounded border border-gray-300/80 bg-white/80 px-1.5 py-0.5 font-mono text-[10px] leading-none text-brand-steel xl:block" dir="ltr">
                  ⌘K
                </kbd>
                <button
                  type="button"
                  onClick={submitSearch}
                  aria-label="جستجو"
                  className="absolute top-1/2 left-1.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg bg-brand-graphite text-brand-yellow transition-[transform,background-color] duration-150 ease-out hover:bg-brand-surface active:scale-[0.94]"
                >
                  <Search aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to={ROUTES.login}
                className="hidden items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-brand-graphite transition-[border-color,color,transform] duration-150 ease-out hover:border-gray-300 hover:text-brand-steel active:scale-[0.97] sm:inline-flex"
              >
                <User aria-hidden="true" className="h-4 w-4 text-brand-steel" />
                <span>ورود / عضویت</span>
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="سبد خرید"
                className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-brand-light text-brand-graphite transition-[transform,background-color] duration-150 ease-out hover:bg-gray-200 active:scale-[0.95] sm:h-10 sm:w-10"
              >
                <ShoppingCart aria-hidden="true" className="h-5 w-5" />
                <span
                  className={cn(
                    "tnum absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-extrabold shadow-sm transition-[transform,background-color,color] duration-150 ease-out",
                    totalQty > 0 ? "bg-brand-yellow text-brand-graphite" : "bg-brand-graphite text-white",
                  )}
                >
                  {toFa(totalQty)}
                </span>
              </button>

              <Link
                to={ROUTES.consultation}
                className="hidden items-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-sm font-bold text-brand-graphite shadow-sm transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.97] md:inline-flex"
              >
                <span>درخواست مشاوره رایگان</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="منو"
                aria-expanded={mobileOpen}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-gray-200 text-brand-graphite transition-[transform,border-color,background-color] duration-150 ease-out active:scale-[0.95] sm:h-10 sm:w-10 lg:hidden"
              >
                {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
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
            aria-hidden={!mobileOpen}
            className={cn(
              "overflow-hidden border-gray-200 transition-[max-height,opacity,padding] duration-250 ease-out lg:hidden",
              mobileOpen ? "max-h-[640px] border-t py-4 opacity-100" : "invisible max-h-0 py-0 opacity-0",
            )}
          >
            <div className="relative mb-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitSearch()}
                type="text"
                aria-label="جستجو در محصولات"
                enterKeyHint="search"
                dir="auto"
                placeholder={SEARCH_PLACEHOLDER}
                className="min-h-[44px] w-full rounded-xl border border-gray-200 bg-brand-light py-2.5 pr-4 pl-12 text-base focus:border-brand-yellow focus:bg-white focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={submitSearch}
                aria-label="جستجو"
                className="absolute top-1/2 left-1.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-brand-steel transition-colors hover:bg-gray-200 hover:text-brand-graphite active:scale-[0.94]"
              >
                <Search aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              {NAV_ITEMS.filter((i) => i.to !== ROUTES.home).map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl bg-brand-light px-3 py-2.5 text-brand-graphite transition-[transform,background-color] duration-150 ease-out active:scale-[0.98]"
                >
                  <span>{item.label}</span>
                  <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 rotate-90 text-brand-steel" />
                </Link>
              ))}
            </div>
            <Link
              to={ROUTES.consultation}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-yellow py-2.5 text-center text-sm font-bold text-brand-graphite transition-[transform,background-color] duration-150 ease-out active:scale-[0.98]"
            >
              درخواست مشاوره رایگان
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
