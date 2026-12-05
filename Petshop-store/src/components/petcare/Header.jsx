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
      .slice(0, 4);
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
        <Search
          aria-hidden
          className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-light-primary"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          autoComplete="off"
          placeholder="جستجوی غذای خشک، قلاده، اسباب‌بازی..."
          onChange={(event) => {
            onQueryChange(event.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          aria-expanded={showDropdown}
          aria-controls={`${inputId}-results`}
          className="w-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest py-2 ps-3 pe-10 font-body text-[12px] leading-[18px] text-light-on-surface placeholder:text-light-on-surface-variant transition-colors duration-150 focus:border-powder-blue focus:ring-2 focus:ring-light-primary-container focus:outline-none"
        />
      </form>

      {showDropdown ? (
        <div
          id={`${inputId}-results`}
          className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest"
        >
          {results.length ? (
            <>
              <ul className="divide-y divide-light-outline-variant">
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
                        "flex w-full items-center gap-3 p-2.5 text-start transition-colors duration-150 hover:bg-light-surface-container-low",
                        index === activeIndex && "bg-light-surface-container-low",
                      )}
                    >
                      <PetImage src={product.images?.[0]} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
                          {product.title}
                        </span>
                        <span className="block truncate font-label text-[11px] leading-[16px] text-light-primary tabular-nums">
                          {formatPrice(product)}
                        </span>
                      </span>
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
                className="flex w-full items-center justify-center border-t border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-label text-[12px] font-semibold text-light-primary transition-colors duration-150 hover:bg-light-surface-container"
              >
                مشاهده همه نتایج
              </button>
            </>
          ) : (
            <p className="p-3 text-center font-body text-[12px] text-light-on-surface-variant">
              محصولی با عبارت «{query.trim()}» یافت نشد
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Top announcement bar + sticky Soft Editorial header.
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
    "inline-flex items-center gap-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-[12px] font-semibold text-light-on-surface transition-colors duration-150 hover:border-powder-blue hover:bg-light-surface-container whitespace-nowrap";

  return (
    <>
      <div className="bg-deep-blue px-4 py-2 text-center text-light-on-primary">
        <span className="inline-flex flex-wrap items-center justify-center gap-2 font-label text-[12px] leading-[16px] font-semibold">
          <Truck aria-hidden className="size-4 shrink-0" />
          <span>{ANNOUNCEMENT.shipping}</span>
        </span>
      </div>

      <header className="sticky top-0 z-40 border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Link
            to={ROUTES.home}
            aria-label={`${BRAND.latin} | ${BRAND.name} — صفحه اصلی`}
            className="group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-powder-blue"
          >
            <BrandLogo />
          </Link>

          <nav aria-label="منوی اصلی" className="hidden items-center gap-6 lg:flex">
            {NAV_ITEMS.map((item, idx) => (
              <NavLink
                key={item.id}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "inline-flex items-center gap-1.5 font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150",
                    isActive || pathname === item.href
                      ? "text-light-primary"
                      : "text-light-on-surface hover:text-light-primary",
                  )
                }
              >
                <span>{item.label}</span>
                {idx === 0 ? <span className="size-2 rounded-full bg-blush-pink" aria-hidden /> : null}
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

          <div className="ms-auto flex items-center gap-2 md:ms-0">
            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`علاقه‌مندی‌ها (${toFa(wishlistCount)} مورد)`}
              className="relative flex size-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-secondary transition-colors duration-150 hover:border-powder-blue hover:bg-light-surface-container"
            >
              <Heart aria-hidden className="size-5" />
              {wishlistCount > 0 ? (
                <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-light-secondary px-1 font-label text-[11px] leading-none font-medium text-light-on-secondary tabular-nums">
                  {toFa(wishlistCount)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`سبد خرید (${toFa(cartCount)} کالا)`}
              className="relative flex size-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:border-powder-blue hover:bg-light-surface-container"
            >
              <ShoppingBag aria-hidden className="size-5" />
              <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-light-primary px-1 font-label text-[11px] leading-none font-medium text-light-on-primary tabular-nums">
                {toFa(cartCount)}
              </span>
            </button>

            {authEnabled ? (
              <Link to={AUTH_LOGIN_PATH} className={cn(loginButtonClass, "hidden sm:inline-flex")}>
                <User aria-hidden className="size-4 text-light-primary" />
                <span>ورود / ثبت‌نام</span>
              </Link>
            ) : (
              <button type="button" onClick={onLogin} className={cn(loginButtonClass, "hidden sm:inline-flex")}>
                <User aria-hidden className="size-4 text-light-primary" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="petcare-mobile-menu"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              className="flex size-10 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-150 hover:border-powder-blue hover:bg-light-surface-container lg:hidden"
            >
              {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="petcare-mobile-menu"
            aria-label="منوی موبایل"
            className="border-t border-light-outline-variant bg-light-surface-container-low px-4 py-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-lg px-4 py-2.5 font-label text-[14px] font-semibold transition-colors duration-150",
                        isActive
                          ? "bg-light-primary-container text-light-on-primary-container"
                          : "text-light-on-surface hover:bg-light-surface-container hover:text-light-primary",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            {authEnabled ? (
              <Link to={AUTH_LOGIN_PATH} className={cn(loginButtonClass, "mt-3 w-full justify-center py-2.5")}>
                <User aria-hidden className="size-4 text-light-primary" />
                <span>ورود / ثبت‌نام</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogin();
                }}
                className={cn(loginButtonClass, "mt-3 w-full justify-center py-2.5")}
              >
                <User aria-hidden className="size-4 text-light-primary" />
                <span>ورود / ثبت‌نام</span>
              </button>
            )}
          </nav>
        ) : null}
      </header>
    </>
  );
}

export default Header;
