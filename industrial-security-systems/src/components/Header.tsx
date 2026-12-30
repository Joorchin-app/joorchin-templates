import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Bolt, ChevronDown, Menu, Phone, Search, ShoppingCart, User, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { NAV_ITEMS, ROUTES } from "@/lib/nav";
import { useScrollProgress } from "@/lib/motion";
import { useShop } from "@/store/shop";
import { toFa } from "@/lib/format";
import { Logo } from "./glyphs";

const SEARCH_PLACEHOLDER = "جستجوی دوربین، برند، فناوری یا مدل…";

export default function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const progress = useScrollProgress();
  const { totalQty, setCartOpen, pushToast } = useShop();

  const [query, setQuery] = useState("");
  const [searchOpenFor, setSearchOpenFor] = useState<string | null>(null);
  const [mobileOpenFor, setMobileOpenFor] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const searchOpen = searchOpenFor === pathname;
  const mobileOpen = mobileOpenFor === pathname;
  const setSearchOpen = (next: boolean | ((prev: boolean) => boolean)) =>
    setSearchOpenFor((prev) => {
      const resolved = typeof next === "function" ? next(prev === pathname) : next;
      return resolved ? pathname : null;
    });
  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) =>
    setMobileOpenFor((prev) => {
      const resolved = typeof next === "function" ? next(prev === pathname) : next;
      return resolved ? pathname : null;
    });

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Product detail pages start on a light surface, so keep the header solid dark there.
  const isLightTop = pathname.startsWith(`${ROUTES.products}/`);
  const solidHeader = scrolled || isLightTop || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    // Focus after visibility switches off `invisible` so browsers accept focus reliably.
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);

    const onPointerDown = (e: MouseEvent) => {
      if (!searchContainerRef.current?.contains(e.target as Node)) {
        setSearchOpenFor(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpenFor(null);
        searchTriggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onEsc);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onEsc);
    };
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileOpenFor(null);
        setSearchOpenFor(pathname);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname]);

  function submitSearch() {
    const q = query.trim();
    if (!q) {
      pushToast("لطفاً نام دوربین، برند یا کاربری مورد نظر را وارد کنید.", "info");
      inputRef.current?.focus();
      return;
    }
    navigate(`${ROUTES.products}?q=${encodeURIComponent(q)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  }

  return (
    <>
      {/* ---------- top utility bar ---------- */}
      <div className="relative z-40 border-b border-white/10 bg-brand-ink text-xs text-gray-300">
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

      {/* ---------- single-row sticky header integrated with dark heroes ---------- */}
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ease-out",
          !isLightTop && "-mb-[70px] lg:-mb-[74px]",
          solidHeader
            ? "border-white/10 bg-brand-graphite/92 shadow-industrial backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="h-[2px] w-full bg-transparent">
          <div className="h-full bg-brand-yellow transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[68px] items-center justify-between gap-3 lg:h-[72px] xl:gap-5">
            {/* brand */}
            <Link to={ROUTES.home} className="group flex shrink-0 items-center gap-2.5 xl:gap-3">
              <Logo size={40} tone="surface" />
              <div className="whitespace-nowrap">
                <div className="text-lg leading-none font-black tracking-tight text-white xl:text-xl">ایمن صنعت</div>
                <div className="mt-1 hidden text-[10px] font-medium text-gray-400 xl:block">سیستم‌های حفاظتی و نظارتی</div>
              </div>
            </Link>

            {/* desktop primary nav on first row */}
            <nav aria-label="منوی اصلی" className="hidden items-center gap-3.5 whitespace-nowrap text-[13px] font-medium lg:flex xl:gap-6 xl:text-sm">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  className={({ isActive }) =>
                    cn(
                      "group relative py-1 transition-colors duration-150",
                      isActive ? "font-bold text-brand-yellow" : "text-gray-200 hover:text-white",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={cn(
                          "absolute right-0 -bottom-0.5 h-0.5 rounded-full bg-brand-yellow transition-all duration-200 ease-out",
                          isActive ? "w-full" : "w-0 group-hover:w-full",
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* actions */}
            <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
              {/* search icon + dropdown */}
              <div ref={searchContainerRef} className="sm:relative">
                <button
                  ref={searchTriggerRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen((v) => !v);
                  }}
                  aria-label={searchOpen ? "بستن جستجو" : "باز کردن جستجو"}
                  aria-expanded={searchOpen}
                  aria-controls="header-search-dropdown"
                  className={cn(
                    "inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-[transform,border-color,background-color,color] duration-150 ease-out active:scale-[0.94]",
                    searchOpen
                      ? "border-brand-yellow bg-brand-yellow/15 text-brand-yellow"
                      : "border-white/15 bg-white/5 text-gray-100 hover:border-brand-yellow/60 hover:bg-white/10 hover:text-brand-yellow",
                  )}
                >
                  {searchOpen ? <X aria-hidden="true" className="h-[18px] w-[18px]" /> : <Search aria-hidden="true" className="h-[18px] w-[18px]" />}
                </button>

                <div
                  id="header-search-dropdown"
                  role="dialog"
                  aria-label="جستجو در محصولات"
                  aria-hidden={!searchOpen}
                  className={cn(
                    "absolute inset-x-4 top-[calc(100%+8px)] z-50 rounded-2xl border border-white/15 bg-brand-graphite/95 p-3 shadow-deep backdrop-blur-xl transition-[opacity,transform,visibility] duration-150 ease-out sm:inset-x-auto sm:top-[calc(100%+12px)] sm:left-0 sm:w-[370px]",
                    searchOpen ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1.5 opacity-0",
                  )}
                >
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      submitSearch();
                    }}
                    className="relative flex items-center gap-2"
                  >
                    <input
                      ref={inputRef}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      type="text"
                      aria-label="عبارت جستجو"
                      enterKeyHint="search"
                      dir="auto"
                      placeholder={SEARCH_PLACEHOLDER}
                      className="min-h-[42px] w-full rounded-xl border border-white/15 bg-brand-surface px-3.5 text-sm text-white transition-[border-color,background-color] duration-150 placeholder:text-gray-400 focus:border-brand-yellow focus:bg-brand-ink focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="جستجو"
                      className="inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-brand-yellow text-brand-graphite transition-[transform,background-color] duration-150 hover:bg-brand-yellow-hover active:scale-[0.94]"
                    >
                      <Search aria-hidden="true" className="h-4 w-4" strokeWidth={2.3} />
                    </button>
                  </form>
                  <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-gray-400">
                    <Link
                      to={ROUTES.search}
                      onClick={() => setSearchOpen(false)}
                      className="inline-flex items-center gap-1 font-medium text-gray-300 transition-colors hover:text-brand-yellow"
                    >
                      <span>جستجوی پیشرفته</span>
                      <ArrowLeft aria-hidden="true" className="h-3 w-3" />
                    </Link>
                    <span className="inline-flex items-center gap-1">
                      <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] leading-none text-gray-300" dir="ltr">
                        ⌘K
                      </kbd>
                      <span className="hidden sm:inline">میانبر</span>
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to={ROUTES.login}
                aria-label="ورود / عضویت"
                title="ورود / عضویت"
                className="hidden h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 text-[13px] font-medium whitespace-nowrap text-gray-100 transition-[border-color,background-color,color,transform] duration-150 ease-out hover:border-white/30 hover:bg-white/10 hover:text-white active:scale-[0.97] sm:inline-flex xl:px-3"
              >
                <User aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-yellow/90" />
                <span className="hidden xl:inline">ورود / عضویت</span>
              </Link>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="سبد خرید"
                className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-[transform,border-color,background-color] duration-150 ease-out hover:border-white/30 hover:bg-white/10 active:scale-[0.95]"
              >
                <ShoppingCart aria-hidden="true" className="h-[18px] w-[18px]" />
                <span
                  className={cn(
                    "tnum absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-extrabold shadow-sm transition-[transform,background-color,color] duration-150 ease-out",
                    totalQty > 0 ? "bg-brand-yellow text-brand-graphite" : "border border-white/20 bg-brand-ink text-white",
                  )}
                >
                  {toFa(totalQty)}
                </span>
              </button>

              <Link
                to={ROUTES.consultation}
                className="hidden h-10 items-center gap-2 rounded-xl bg-brand-yellow px-3.5 text-[13px] font-bold whitespace-nowrap text-brand-graphite shadow-yellow-glow transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.97] md:inline-flex xl:px-4 xl:text-sm"
              >
                <span className="xl:hidden">مشاوره رایگان</span>
                <span className="hidden xl:inline">درخواست مشاوره رایگان</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setMobileOpen((v) => !v);
                }}
                aria-label="منو"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-[transform,border-color,background-color] duration-150 ease-out hover:border-brand-yellow/60 active:scale-[0.95] lg:hidden"
              >
                {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* mobile menu */}
          <div
            aria-hidden={!mobileOpen}
            className={cn(
              "overflow-hidden border-white/10 transition-[max-height,opacity,padding] duration-250 ease-out lg:hidden",
              mobileOpen ? "max-h-[640px] border-t py-4 opacity-100" : "invisible max-h-0 py-0 opacity-0",
            )}
          >
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.home}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex min-h-[44px] items-center justify-between rounded-xl border px-3 py-2.5 transition-[transform,background-color,border-color] duration-150 ease-out active:scale-[0.98]",
                      isActive
                        ? "border-brand-yellow/60 bg-brand-yellow/15 font-bold text-brand-yellow"
                        : "border-white/10 bg-brand-surface/80 text-gray-100 hover:bg-brand-surface",
                    )
                  }
                >
                  <span>{item.label}</span>
                  <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 rotate-90 opacity-60" />
                </NavLink>
              ))}
              <Link
                to={ROUTES.login}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/10 bg-brand-surface/80 px-3 py-2.5 text-gray-100 transition-[transform,background-color] duration-150 ease-out hover:bg-brand-surface active:scale-[0.98] sm:hidden"
              >
                <span>ورود / عضویت</span>
                <User aria-hidden="true" className="h-3.5 w-3.5 text-brand-yellow/90" />
              </Link>
            </div>
            <Link
              to={ROUTES.consultation}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-brand-yellow py-2.5 text-center text-sm font-bold text-brand-graphite shadow-yellow-glow transition-[transform,background-color] duration-150 ease-out active:scale-[0.98]"
            >
              درخواست مشاوره رایگان
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
