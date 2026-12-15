import {
  ArrowLeft,
  Gem,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { useContext, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { APP_ID } from "@/api/joorchin";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { CartContext } from "@/lib/cart-context";
import { image } from "@/lib/images";
import SeoHead from "@/seo/SeoHead";
import "./template.css";

export const online = Boolean(APP_ID?.trim());
export const num = new Intl.NumberFormat("fa-IR");
export const outward = <ArrowLeft size={17} aria-hidden="true" />;
const nav = [
  ["/", "خانه"],
  ["/products", "فروشگاه"],
  ["/collections", "مجموعه‌ها"],
  ["/about", "داستان آرا"],
];
const help = [
  ["/contact", "ارتباط با ما"],
  ["/guide/faq", "پرسش‌های متداول"],
  ["/guide/shipping", "ارسال و مرجوعی"],
  ["/guide/care", "نگهداری زیورآلات"],
  ["/guide/privacy", "حریم خصوصی"],
  ["/guide/terms", "شرایط خرید"],
];

function Brand() {
  return (
    <Link to="/" className="ara-brand" aria-label="آرا، خانه">
      <Gem size={19} strokeWidth={1.2} aria-hidden="true" />
      <span lang="en" dir="ltr">
        ĀRĀ
      </span>
    </Link>
  );
}
export function Status({ query, empty, children }) {
  if (!online)
    return (
      <div className="ara-status">
        نمایشگاه آرا · فروشگاه آنلاین هنوز متصل نیست.
      </div>
    );
  if (query.isError)
    return (
      <div role="alert" className="ara-status">
        دریافت اطلاعات ممکن نشد.{" "}
        <button type="button" onClick={() => query.refetch()}>
          تلاش دوباره
        </button>
      </div>
    );
  if (query.isPending)
    return (
      <div role="status" className="ara-status">
        در حال دریافت اطلاعات…
      </div>
    );
  return (
    children || (
      <div className="ara-status">
        {empty || "موردی برای نمایش وجود ندارد."}
      </div>
    )
  );
}
export function Breadcrumb({ title }) {
  return (
    <nav className="ara-crumb" aria-label="مسیر صفحه">
      <Link to="/">خانه</Link>
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}
export default function Chrome({
  children,
  title = "آرا | خانهٔ زیورآلات",
  description = "آرا، خانهٔ زیورآلات؛ کشف مجموعه‌ها و انتخاب قطعه‌ای برای ماندن.",
  seo = true,
}) {
  const [menu, setMenu] = useState(false);
  const cart = useContext(CartContext);
  const { pathname } = useLocation();
  const canonical =
    typeof window !== "undefined"
      ? `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, "")}${pathname}`
      : undefined;
  const account = online ? SHOP_ROUTES.account : "/account-access";
  return (
    <div className="ara" dir="rtl" lang="fa">
      {seo && (
        <SeoHead
          title={title}
          description={description}
          canonical={canonical}
          ogImage={image("ara-hero")}
        />
      )}
      <a href="#ara-main" className="ara-skip">
        رفتن به محتوا
      </a>
      <div className="ara-ribbon">
        <span aria-hidden="true">✧</span> خانهٔ زیورآلات آرا{" "}
        <span aria-hidden="true">✧</span>
      </div>
      <header className="ara-head">
        <div className="ara-shell ara-head-row">
          <button
            className="ara-icon ara-menu"
            type="button"
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
            aria-controls="ara-navigation"
            aria-label="فهرست"
          >
            <Menu size={21} />
          </button>
          <nav
            id="ara-navigation"
            className={`ara-nav${menu ? " open" : ""}`}
            aria-label="منوی اصلی"
          >
            {nav.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setMenu(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <Brand />
          <div className="ara-tools">
            <Link className="ara-icon" to="/search" aria-label="جست‌وجو">
              <Search size={19} />
            </Link>
            <Link
              className="ara-icon ara-account"
              to={account}
              aria-label="حساب کاربری"
            >
              <UserRound size={19} />
            </Link>
            <Link
              className="ara-icon ara-heart"
              to="/wishlist"
              aria-label="علاقه‌مندی‌ها"
            >
              <Heart size={19} />
            </Link>
            <Link
              className="ara-icon"
              to="/bag"
              aria-label={
                cart?.count
                  ? `سبد خرید، ${num.format(cart.count)} کالا`
                  : "سبد خرید"
              }
            >
              <ShoppingBag size={19} />
              {cart?.count > 0 && <sup>{num.format(cart.count)}</sup>}
            </Link>
          </div>
        </div>
      </header>
      <main id="ara-main" tabIndex={-1}>
        {children}
      </main>
      <footer className="ara-footer">
        <div className="ara-shell ara-footer-grid">
          <div>
            <Brand />
            <p>جزئیات کوچک، برای لحظه‌های ماندگار.</p>
          </div>
          <nav aria-label="کشف آرا">
            {nav.slice(1).map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
            <Link to="/wishlist">علاقه‌مندی‌ها</Link>
            <Link to={account}>حساب کاربری</Link>
          </nav>
          <nav aria-label="راهنمای خرید">
            {help.map(([to, label]) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="ara-shell ara-copyright">
          <span>خانهٔ زیورآلات آرا</span>
          <span lang="en" dir="ltr">
            ĀRĀ · FINE JEWELRY
          </span>
        </div>
      </footer>
    </div>
  );
}
