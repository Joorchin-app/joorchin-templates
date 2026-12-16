import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { getCart, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { AUTH_LOGIN_PATH } from "@/api/plugins/auth";
import { useContactInfo } from "@/api/plugins/contact-info";
import ContactChannels from "@/components/store/ContactChannels";
import NewsletterForm from "@/components/store/NewsletterForm";
import { formatPersianNumber } from "@/lib/persian-format";
import { useSdkResource } from "@/lib/use-sdk-resource";

const PRIMARY_LINKS = [
  { label: "فروشگاه", to: SHOP_ROUTES.shopIndex },
  { label: "دسته‌بندی‌ها", to: "/categories" },
  { label: "مجموعه‌ها", to: "/collections" },
  { label: "داستان ما", to: "/about" },
  { label: "تماس", to: "/contact" },
];

function StoreNavigation({ onNavigate }) {
  return (
    <nav aria-label="پیمایش اصلی">
      <ul className="fh-main-nav__list">
        {PRIMARY_LINKS.map((item) => (
          <li key={item.label}>
            <NavLink to={item.to} className={({ isActive }) => isActive ? "is-active" : undefined} onClick={onNavigate}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function BrandMark() {
  return (
    <Link to="/" className="fh-brand" aria-label="فرم و خانه، صفحه‌ی اصلی">
      <svg className="fh-brand__symbol" viewBox="0 0 42 42" aria-hidden="true" fill="none">
        <path d="M8 32V10h11.5c5.3 0 8.2 2.8 8.2 7 0 3.2-1.8 5.5-5.1 6.4L31.8 32H23l-8.1-7.8H15V32H8Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        <path d="M29.5 10H34v22h-4.5" stroke="currentColor" strokeWidth="1.35" />
      </svg>
      <span className="fh-brand__name">فرم و خانه</span>
    </Link>
  );
}

function StoreHeader() {
  const [menuState, setMenuState] = useState({ path: "", open: false });
  const location = useLocation();
  const menuOpen = menuState.open && menuState.path === location.pathname;
  const closeMenu = useCallback(() => setMenuState({ path: location.pathname, open: false }), [location.pathname]);
  const toggleMenu = useCallback(() => setMenuState({ path: location.pathname, open: !menuOpen }), [location.pathname, menuOpen]);
  const { byPlacement } = useContactInfo();
  const cartLoader = useCallback(() => getCart(), []);
  const { data: cart, retry } = useSdkResource(cartLoader);
  const count = (cart?.items || []).reduce((sum, item) => sum + (Number(item?.qty) || 0), 0);
  useEffect(() => {
    const refresh = () => retry();
    window.addEventListener("fh:cart-updated", refresh);
    return () => window.removeEventListener("fh:cart-updated", refresh);
  }, [retry]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMenu, menuOpen]);

  return (
    <>
      <a className="fh-skip-link" href="#main">رفتن به محتوای اصلی</a>
      <div className="fh-topline">
        <div className="fh-container fh-topline__inner">
          <p>خانه، جایی برای مکث و آرامش</p>
          <ContactChannels channels={byPlacement.header || []} className="fh-topline__channels" />
        </div>
      </div>
      <header className="fh-header">
        <div className="fh-container fh-header__inner">
          <div className="fh-header__brand"><BrandMark /></div>
          <div className="fh-header__nav"><StoreNavigation onNavigate={closeMenu} /></div>
          <div className="fh-header__actions">
            <Link className="fh-icon-button fh-header__search" to="/search" aria-label="جست‌وجو در فروشگاه"><Search size={20} strokeWidth={1.5} /></Link>
            <Link className="fh-icon-button fh-header__account" to={SHOP_ROUTES.account} aria-label="حساب کاربری"><UserRound size={20} strokeWidth={1.5} /></Link>
            <Link className="fh-icon-button fh-header__cart" to={SHOP_ROUTES.cart} aria-label={count ? `سبد خرید، ${formatPersianNumber(count)} کالا` : "سبد خرید"}>
              <ShoppingBag size={20} strokeWidth={1.5} />
              {count > 0 ? <span className="fh-header__cart-count">{formatPersianNumber(count)}</span> : null}
            </Link>
            <button className="fh-icon-button fh-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="fh-mobile-menu" aria-label={menuOpen ? "بستن فهرست" : "باز کردن فهرست"} onClick={toggleMenu}>
              {menuOpen ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
        <div id="fh-mobile-menu" className={`fh-mobile-menu ${menuOpen ? "is-open" : ""}`} hidden={!menuOpen}>
          <div className="fh-container fh-mobile-menu__inner">
<StoreNavigation onNavigate={closeMenu} />
            <Link className="fh-mobile-menu__account" to={AUTH_LOGIN_PATH} onClick={closeMenu}><UserRound size={17} /> ورود به حساب کاربری</Link>
          </div>
        </div>
      </header>
    </>
  );
}

function StoreFooter() {
  const { byPlacement } = useContactInfo();
  return (
    <footer className="fh-footer">
      <div className="fh-container">
        <div className="fh-footer__top">
          <div className="fh-footer__brand-block">
            <BrandMark />
            <p>چیدمان آرام، انتخاب آگاهانه، و فضایی که به زندگی شما نزدیک است.</p>
          </div>
          <div className="fh-footer__links">
            <h2>دسترسی سریع</h2>
            <Link to={SHOP_ROUTES.shopIndex}>فروشگاه</Link>
            <Link to="/categories">دسته‌بندی‌ها</Link>
            <Link to="/about">داستان ما</Link>
            <Link to="/contact">تماس با ما</Link>
            <Link to="/information">اطلاعات خرید</Link>
          </div>
          <div className="fh-footer__links">
            <h2>راهنمای حقوقی</h2>
            <Link to="/privacy">حریم خصوصی</Link>
            <Link to="/terms">شرایط استفاده</Link>
            <Link to="/information">ارسال و بازگشت</Link>
            <Link to={SHOP_ROUTES.account}>حساب کاربری</Link>
          </div>
          <NewsletterForm />
        </div>
        <div className="fh-footer__contact">
          <ContactChannels channels={byPlacement.footer || []} />
        </div>
        <div className="fh-footer__bottom">
          <p>تمامی حقوق این وب‌سایت برای فرم و خانه محفوظ است.</p>
          <Link to="/" className="fh-footer__back-top">بازگشت به بالا <ArrowLeft aria-hidden="true" size={15} /></Link>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="fh-site-shell">
      <StoreHeader />
      <Outlet />
      <StoreFooter />
    </div>
  );
}
