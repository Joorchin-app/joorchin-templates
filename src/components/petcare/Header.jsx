import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag, Truck, User, X } from "lucide-react";
import { AUTH_LOGIN_PATH } from "@/lib/page-routes";
import { ANNOUNCEMENT, BRAND, NAV_ITEMS, ROUTES } from "@/content/petcare";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { PetImage } from "./PetImage";
import { formatPrice, toFa } from "./format";

/** Live search with an instant results dropdown. */
function SearchBox({ products, query, onQueryChange, onPick, onSubmit, className }) {
  const inputId = useId();
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return products
      .filter((product) =>
        `${product.title} ${product.categoryLabel} ${product.description}`.toLowerCase().includes(needle),
      )
      .slice(0, 5);
  }, [products, query]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const showDropdown = open && query.trim().length > 0;

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!showDropdown || !results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    }
  }

  function submit() {
    if (activeIndex >= 0 && results[activeIndex]) onPick(results[activeIndex]);
    else onSubmit(query);
    setOpen(false);
    setActiveIndex(-1);
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <label htmlFor={inputId} className="sr-only">
          جستجوی محصولات
        </label>
        <Search aria-hidden className="pointer-events-none absolute start-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          id={inputId}
          type="search"
          value={query}
          autoComplete="off"
          placeholder="جستجوی غذا، تشویقی، اسباب‌بازی..."
          onChange={(event) => {
            onQueryChange(event.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          aria-expanded={showDropdown}
          aria-controls={`${inputId}-results`}
          className="h-11 w-full rounded-full border border-cream-300 bg-white ps-10 pe-4 text-sm text-ink placeholder:text-muted focus:border-orange focus:ring-2 focus:ring-orange/30 focus:outline-none"
        />
      </form>

      {showDropdown ? (
        <div
          id={`${inputId}-results`}
          className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-3xl border border-cream-300 bg-white shadow-soft"
        >
          {results.length ? (
            <>
              <ul className="divide-y divide-cream-200">
                {results.map((product, index) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onPick(product);
                        setOpen(false);
                        setActiveIndex(-1);
                      }}
                      className={cn(
                        "flex w-full items-center gap-3 px-4 py-3 text-start transition-colors hover:bg-cream-100",
                        index === activeIndex && "bg-cream-100",
                      )}
                    >
                      <PetImage src={product.images?.[0]} alt="" className="size-12 shrink-0 rounded-2xl object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-ink">{product.title}</span>
                        <span className="block truncate text-xs text-muted">{product.categoryLabel}</span>
                      </span>
                      <span className="shrink-0 text-sm font-black text-sage">{formatPrice(product)}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  onSubmit(query);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-center border-t border-cream-300 bg-cream-50 px-4 py-3 text-sm font-bold text-orange-ink transition-colors hover:bg-cream-100"
              >
                مشاهده همه نتایج
              </button>
            </>
          ) : (
            <p className="px-4 py-6 text-center text-sm text-muted">
              محصولی با عبارت «{query.trim()}» پیدا نشد.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Announcement bar + sticky header (DESIGN.md §4.1).
 * The login CTA is a real link once the auth plugin is installed; until then it
 * opens an explanatory notice instead of navigating to a missing page.
 */
export function Header({
  products,
  query,
  onQueryChange,
  onSearchSubmit,
  onPickProduct,
  wishlistCount,
  onOpenWishlist,
  cartCount,
  onOpenCart,
  authEnabled,
  onLogin,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const loginButtonClass =
    "inline-flex h-11 items-center gap-2 rounded-full border border-orange bg-white px-4 text-sm font-bold text-ink transition-colors hover:bg-orange-light";

  return (
    <>
      <div className="bg-sage text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs sm:text-sm">
          <span className="inline-flex items-center gap-2 font-medium">
            <Truck aria-hidden className="size-4 shrink-0 text-orange-light" />
            {ANNOUNCEMENT.shipping}
          </span>
          <span aria-hidden className="hidden text-white/40 sm:inline">
            •
          </span>
          <span className="hidden font-medium sm:inline">
            {ANNOUNCEMENT.coupon}{" "}
            <b dir="ltr" className="font-black tracking-wider text-orange-light">
              {ANNOUNCEMENT.code}
            </b>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-cream-300 bg-cream-100/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            to={ROUTES.home}
            aria-label={`${BRAND.name} — صفحه اصلی`}
            className="rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            <BrandLogo />
          </Link>

          <nav aria-label="منوی اصلی" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-3.5 py-2 text-sm font-bold transition-colors",
                    isActive || pathname === item.href
                      ? "bg-orange-light text-orange-ink"
                      : "text-ink hover:bg-orange-light hover:text-orange-ink",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <SearchBox
            products={products}
            query={query}
            onQueryChange={onQueryChange}
            onPick={onPickProduct}
            onSubmit={onSearchSubmit}
            className="order-last w-full md:order-none md:w-auto md:flex-1 lg:max-w-xs"
          />

          <div className="ms-auto flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`علاقه‌مندی‌ها (${toFa(wishlistCount)} مورد)`}
              className="relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light"
            >
              <Heart aria-hidden className="size-5" />
              {wishlistCount > 0 ? (
                <span className="absolute top-1.5 end-1.5 grid min-w-5 place-items-center rounded-full bg-sage px-1 text-[11px] font-black leading-5 text-white">
                  {toFa(wishlistCount)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`سبد خرید (${toFa(cartCount)} کالا)`}
              className="relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light"
            >
              <ShoppingBag aria-hidden className="size-5" />
              <span className="absolute top-1.5 end-1.5 grid min-w-5 place-items-center rounded-full bg-orange px-1 text-[11px] font-black leading-5 text-ink">
                {toFa(cartCount)}
              </span>
            </button>

            {authEnabled ? (
              <Link to={AUTH_LOGIN_PATH} className={cn(loginButtonClass, "hidden sm:inline-flex")}>
                <User aria-hidden className="size-4 text-orange-ink" />
                ورود / ثبت‌نام
              </Link>
            ) : (
              <button type="button" onClick={onLogin} className={cn(loginButtonClass, "hidden sm:inline-flex")}>
                <User aria-hidden className="size-4 text-orange-ink" />
                ورود / ثبت‌نام
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="petcare-mobile-menu"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-orange-light lg:hidden"
            >
              {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="petcare-mobile-menu"
            aria-label="منوی موبایل"
            className="border-t border-cream-300 bg-cream-50 px-4 py-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-2xl px-4 py-2.5 text-sm font-bold transition-colors",
                        isActive
                          ? "bg-orange-light text-orange-ink"
                          : "text-ink hover:bg-orange-light hover:text-orange-ink",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {authEnabled ? (
              <Link to={AUTH_LOGIN_PATH} className={cn(loginButtonClass, "mt-3 w-full justify-center")}>
                <User aria-hidden className="size-4 text-orange-ink" />
                ورود / ثبت‌نام
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogin();
                }}
                className={cn(loginButtonClass, "mt-3 w-full justify-center")}
              >
                <User aria-hidden className="size-4 text-orange-ink" />
                ورود / ثبت‌نام
              </button>
            )}
          </nav>
        ) : null}
      </header>
    </>
  );
}

export default Header;
