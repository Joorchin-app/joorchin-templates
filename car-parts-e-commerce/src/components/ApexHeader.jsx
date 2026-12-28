import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion as M } from 'framer-motion';
import { ArrowLeft, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { ScrollProgressBar } from '@/components/ApexMotion';
import { image } from '@/lib/images';
import {
  APEX_EASE,
  APEX_SPRING,
  formatPrice,
  interiorProducts,
  originalProducts,
  toPersianDigits,
} from '@/data/apexData';

const ALL_SEARCH_PRODUCTS = [...originalProducts, ...interiorProducts];

const CART_STORAGE_KEY = 'apex_motor_cart_v1';

function readCartCountFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return 0;
    return parsed.reduce((sum, item) => sum + (Number(item?.quantity) || 1), 0);
  } catch {
    return 0;
  }
}

export function ApexLogo() {
  return (
    <div className="w-10 h-10 rounded-xl flex items-center justify-center apex-btn-electric shadow-[0_0_20px_rgba(255,77,0,0.4)] group-hover:shadow-[0_0_28px_rgba(255,77,0,0.65)] transition-all duration-300 shrink-0">
      <svg
        className="w-6 h-6 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 22 19 17 19 12 10 7 19 2 19 12 2" />
        <line x1="9" y1="19" x2="15" y2="19" />
      </svg>
    </div>
  );
}

const NAV_ITEMS = [
  { key: 'home', label: 'صفحه اصلی', to: '/' },
  { key: 'categories', label: 'دسته‌بندی‌ها', to: '/categories' },
  { key: 'products', label: 'فروشگاه', to: '/products' },
  { key: 'packages', label: 'پکیج‌های تیونینگ', to: '/tuning-packages' },
  { key: 'tuning', label: 'مشاوره تیونینگ', to: '/#showcase', hash: '#showcase' },
  { key: 'about', label: 'درباره ما و تماس', to: '/about' },
];

export default function ApexHeader({
  position = 'sticky',
  cartCount,
  onCartClick,
  searchQuery,
  onSearchChange,
  onPerformanceClick,
  searchPlaceholder = 'جستجوی قطعات، برندها (مثلاً: کربن، BMW، فرمان، اگزوز...)',
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [storedCartCount, setStoredCartCount] = useState(() => readCartCountFromStorage());
  const searchInputRef = useRef(null);

  const isInlineSearch = typeof onSearchChange === 'function';
  const activeQuery = isInlineSearch ? (searchQuery ?? '') : localSearch;
  const trimmedQuery = activeQuery.trim();
  const displayCartCount = typeof cartCount === 'number' ? cartCount : storedCartCount;

  const dropdownResults = useMemo(() => {
    if (isInlineSearch || !trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return ALL_SEARCH_PRODUCTS.filter((p) => {
      return (
        p.title?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.shortSpec?.toLowerCase().includes(q) ||
        p.compatibility?.toLowerCase().includes(q)
      );
    }).slice(0, 3);
  }, [isInlineSearch, trimmedQuery]);

  const closeSearchDropdown = () => {
    setSearchOpen(false);
    setLocalSearch('');
  };

  useEffect(() => {
    if (typeof cartCount === 'number') return undefined;
    const sync = () => setStoredCartCount(readCartCountFromStorage());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('focus', sync);
    };
  }, [cartCount, pathname]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const isNavActive = (item) => {
    if (item.key === 'home') return pathname === '/';
    if (item.key === 'products') {
      return pathname === '/products' || pathname.startsWith('/product/');
    }
    if (item.key === 'categories') return pathname === '/categories';
    if (item.key === 'packages') return pathname === '/tuning-packages';
    if (item.key === 'about') return pathname === '/about';
    return false;
  };

  const handleNavClick = (event, item) => {
    setMobileMenuOpen(false);
    if (item.key === 'performance' && onPerformanceClick && pathname === '/') {
      onPerformanceClick();
      return;
    }
    if (item.hash && pathname === '/') {
      event.preventDefault();
      const target = document.getElementById(item.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleSearchInput = (value) => {
    if (isInlineSearch) {
      onSearchChange(value);
    } else {
      setLocalSearch(value);
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (isInlineSearch) return;
    const trimmed = localSearch.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  const handleCartTrigger = () => {
    setMobileMenuOpen(false);
    if (typeof onCartClick === 'function') {
      onCartClick();
      return;
    }
    navigate('/cart');
  };

  const posClass = position === 'fixed' ? 'fixed top-0 inset-x-0' : 'sticky top-0';

  return (
    <header
      dir="rtl"
      className={`${posClass} z-40 transition-all duration-300 bg-obsidian/80 backdrop-blur-xl border-b apex-border-subtle`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <ApexLogo />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-white leading-none">
                اپکس موتور
              </span>
              <span className="text-[10px] font-bold tracking-[0.22em] text-electric uppercase mt-1">
                APEX MOTOR
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative py-2 transition-colors whitespace-nowrap ${
                    active ? 'text-white font-semibold' : 'apex-text-muted hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 right-0 h-0.5 bg-electric rounded-full transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Actions: Search, Cart, Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="جستجو"
              aria-expanded={searchOpen}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                searchOpen
                  ? 'bg-electric/15 border-electric/50 text-electric'
                  : 'bg-graphite-light/80 apex-border-subtle apex-text-muted hover:text-white hover:border-electric/50'
              }`}
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <Link
              to="/login"
              aria-label="ورود به حساب کاربری"
              className={`hidden sm:inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all ${
                pathname === '/login'
                  ? 'bg-electric/15 border-electric/50 text-electric'
                  : 'bg-graphite-light/80 apex-border-subtle apex-text-muted hover:text-white hover:border-electric/50'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-medium">ورود</span>
            </Link>

            <button
              type="button"
              onClick={handleCartTrigger}
              aria-label="سبد خرید"
              className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle text-white hover:border-electric/60 hover:shadow-[0_0_20px_rgba(255,77,0,0.2)] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 text-electric" />
              <span className="hidden sm:inline text-sm font-semibold">سبد خرید</span>
              <M.span
                key={displayCartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={APEX_SPRING}
                className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-electric text-white text-xs font-bold flex items-center justify-center shadow-[0_0_12px_rgba(255,77,0,0.6)]"
              >
                {toPersianDigits(displayCartCount)}
              </M.span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="منو"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2.5 rounded-xl bg-graphite-light/80 border apex-border-subtle apex-text-muted hover:text-white transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <M.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: APEX_EASE }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSearchSubmit} className="pb-4">
                <div className="relative flex items-center">
                  <Search className="w-5 h-5 apex-text-muted absolute right-4 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={activeQuery}
                    onChange={(e) => handleSearchInput(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full bg-graphite border border-white/10 focus:border-electric rounded-xl py-3 pr-12 pl-12 text-sm text-white placeholder-[#94A3B8] outline-none focus:shadow-[0_0_20px_rgba(255,77,0,0.18)] transition-all"
                  />
                  {trimmedQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchInput('')}
                      aria-label="پاک کردن جستجو"
                      className="absolute left-3 p-1.5 rounded-lg apex-text-muted hover:text-white apex-surface-soft cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Dropdown Preview (3 products + link to products listing) */}
                {!isInlineSearch && trimmedQuery && (
                  <div className="mt-2 rounded-2xl bg-graphite border apex-border-subtle shadow-[0_18px_48px_rgba(0,0,0,0.55)] overflow-hidden">
                    {dropdownResults.length > 0 ? (
                      <div className="divide-y divide-white/[0.06]">
                        {dropdownResults.map((product) => (
                          <Link
                            key={product.id}
                            to={`/product/${product.id}`}
                            onClick={closeSearchDropdown}
                            className="flex items-center gap-3.5 px-4 py-3 hover:bg-white/[0.04] transition-colors group"
                          >
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-obsidian border apex-border-hair shrink-0">
                              <img
                                src={image(product.imageKey)}
                                alt={product.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-bold text-white truncate group-hover:text-electric transition-colors">
                                {product.title}
                              </div>
                              <div className="text-xs apex-text-muted mt-0.5 truncate">
                                {product.brand} · {product.category}
                              </div>
                            </div>
                            <div className="text-xs font-bold text-electric whitespace-nowrap shrink-0">
                              {formatPrice(product.price)}
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-5 text-center text-xs apex-text-muted">
                        محصولی با عبارت «{trimmedQuery}» پیدا نشد.
                      </div>
                    )}

                    <Link
                      to={`/products?q=${encodeURIComponent(trimmedQuery)}`}
                      onClick={closeSearchDropdown}
                      className="flex items-center justify-center gap-2 px-4 py-3 bg-obsidian/60 border-t apex-border-hair text-xs font-bold text-electric hover:bg-electric/10 transition-colors"
                    >
                      <span>مشاهده همه محصولات</span>
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </form>
            </M.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <M.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: APEX_EASE }}
            className="lg:hidden bg-graphite border-t apex-border-subtle overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item);
                return (
                  <Link
                    key={item.key}
                    to={item.to}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`block px-4 py-3 rounded-xl text-sm transition-colors ${
                      active
                        ? 'font-bold text-electric bg-electric/10 border border-electric/30'
                        : 'font-medium apex-text-muted hover:text-white apex-surface-soft'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm transition-colors ${
                  pathname === '/login'
                    ? 'font-bold text-electric bg-electric/10 border border-electric/30'
                    : 'font-medium apex-text-muted hover:text-white apex-surface-soft'
                }`}
              >
                <User className="w-4 h-4" />
                <span>ورود به حساب کاربری</span>
              </Link>
            </div>
          </M.div>
        )}
      </AnimatePresence>

      <ScrollProgressBar />
    </header>
  );
}
