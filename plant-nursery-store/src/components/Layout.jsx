import { useState, useSyncExternalStore } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Leaf, Menu, ShoppingBasket, UserRound, X } from "lucide-react";
import {
  AUTH_LOGIN_PATH,
  SITE_ADMIN_LOGIN_PATH,
  hasAuthToken,
  useCustomerProfile,
} from "@/api/plugins/auth";
import { useQuery } from "@tanstack/react-query";
import { APP_ID, getCart, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import ContactLinks from "@/components/ContactLinks";
import { CART_QUERY_KEY, faNum, pluginPath } from "@/lib/nursery-ui";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "خانه" },
  { to: "/shop", label: "فروشگاه" },
  { to: "/collections", label: "دسته‌بندی گیاهان" },
  { to: "/plant-finder", label: "گیاه‌یاب" },
  { to: "/guides", label: "راهنمای نگهداری" },
  { to: "/about", label: "درباره جوانه‌زار" },
  { to: "/wholesale", label: "همکاران و مشاوره" },
  { to: "/contact", label: "تماس با ما" },
];

const emptySubscribe = () => () => {};

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden>
        <Leaf className="size-5" />
      </span>
      <span className="font-heading text-xl font-bold leading-none">
        جوانه‌زار
        <span className="block pt-1 text-[11px] font-normal text-muted-foreground">نهالستان و فروشگاه گیاه</span>
      </span>
    </Link>
  );
}

export default function Layout({ children }) {
  const [menu, setMenu] = useState({ open: false, path: "" });
  const location = useLocation();
  const open = menu.open && menu.path === location.pathname;
  // hasAuthToken() reads localStorage, so it is only consulted after mount.
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const profileEnabled = mounted && Boolean(APP_ID) && hasAuthToken();
  const profile = useCustomerProfile({ enabled: profileEnabled });
  const signedIn =
    profileEnabled &&
    !profile.isError &&
    Boolean(profile.data?.user || profile.data?.profile || profile.data?._id || profile.data?.id);
  const cartQuery = useQuery({
    queryKey: CART_QUERY_KEY,
    queryFn: getCart,
    enabled: Boolean(APP_ID),
    retry: false,
    staleTime: 30_000,
  });
  const cartCount = (Array.isArray(cartQuery.data?.items) ? cartQuery.data.items : []).reduce(
    (sum, item) => sum + Math.max(0, Number(item.qty) || 0),
    0,
  );

  const navLinkClass = ({ isActive }) =>
    cn(
      "whitespace-nowrap rounded-pill px-2.5 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-subtle hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      isActive && "bg-brand-100 font-bold text-brand-900",
    );

  return (
    <div dir="rtl" lang="fa" className="flex min-h-screen flex-col bg-background font-body text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        پرش به محتوای اصلی
      </a>

      <div className="border-b border-border bg-brand-900 text-brand-50">
        <div className="container-max flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <p>گیاه سالم با شناسنامه نگهداری می‌فرستیم؛ نور و آبیاری هر گیاه در صفحه محصولش نوشته شده است.</p>
          <ContactLinks placement="header" showLabels={false} className="flex flex-wrap items-center gap-x-4 gap-y-1 [&_a]:underline-offset-4" />
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="container-max flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Brand />
          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 xl:flex">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === "/"} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/shop"
              className="hidden items-center gap-2 rounded-pill bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex xl:hidden"
            >
              <ShoppingBasket className="size-4" aria-hidden />
              ورود به فروشگاه
            </Link>
            <Link
              to="/shop/cart"
              aria-label={cartCount > 0 ? `سبد خرید، ${faNum(cartCount)} کالا` : "سبد خرید"}
              className="relative grid size-10 place-items-center rounded-full border border-input transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ShoppingBasket className="size-5" aria-hidden />
              {cartCount > 0 ? (
                <span aria-hidden className="absolute -end-1 -top-1 grid min-w-5 place-items-center rounded-full bg-primary px-1 py-0.5 text-[11px] font-bold leading-none text-primary-foreground">
                  {faNum(cartCount)}
                </span>
              ) : null}
            </Link>
            {profile.isLoading ? (
              <span className="hidden whitespace-nowrap rounded-pill border border-input px-4 py-2 text-sm text-muted-foreground sm:inline-block" aria-busy="true">
                حساب…
              </span>
            ) : signedIn ? (
              <a
                href={pluginPath(SHOP_ROUTES.account)}
                className="hidden items-center gap-2 whitespace-nowrap rounded-pill border border-input px-4 py-2 text-sm font-medium transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
              >
                <UserRound className="size-4" aria-hidden />
                حساب من
              </a>
            ) : (
              <Link
                to={AUTH_LOGIN_PATH}
                className="hidden items-center gap-2 whitespace-nowrap rounded-pill border border-input px-4 py-2 text-sm font-medium transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
              >
                <UserRound className="size-4" aria-hidden />
                ورود مشتریان
              </Link>
            )}
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-input transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "بستن منوی ناوبری" : "باز کردن منوی ناوبری"}
              onClick={() => setMenu({ open: !open, path: location.pathname })}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
        {open ? (
          <nav id="mobile-nav" aria-label="ناوبری موبایل" className="border-t border-border px-4 py-3 xl:hidden">
            <ul className="grid gap-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-xl px-3 py-2.5 font-medium transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive && "bg-brand-100 font-bold text-brand-900",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="flex flex-wrap gap-2 pt-2">
                <Link to="/shop" className="rounded-pill bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">
                  ورود به فروشگاه
                </Link>
                <Link to="/shop/cart" className="rounded-pill border border-input px-4 py-2 text-sm font-medium">
                  سبد خرید{cartCount > 0 ? ` (${faNum(cartCount)})` : ""}
                </Link>
                {signedIn ? (
                  <a href={pluginPath(SHOP_ROUTES.account)} className="rounded-pill border border-input px-4 py-2 text-sm font-medium">
                    حساب من
                  </a>
                ) : (
                  <Link to={AUTH_LOGIN_PATH} className="rounded-pill border border-input px-4 py-2 text-sm font-medium">
                    ورود مشتریان
                  </Link>
                )}
              </li>
            </ul>
          </nav>
        ) : null}
      </header>

      <main id="main-content" className="flex-1">
        {children ?? <Outlet />}
      </main>

      <footer className="border-t border-border bg-brand-950 text-brand-50">
        <div className="container-max grid gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="flex items-center gap-2 font-heading text-xl font-bold">
              <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-brand-900" aria-hidden>
                <Leaf className="size-5" />
              </span>
              جوانه‌زار
            </p>
            <p className="pt-4 text-sm leading-8 text-brand-100">
              نهالستان و فروشگاه گیاهی برای خانه، بالکن، کافه و باغچه؛ با راهنمای نگهداری روشن برای هر گیاهی که می‌فرستیم.
            </p>
            <ContactLinks
              placement="footer"
              className="grid gap-2 pt-5 text-sm leading-7 text-brand-100 [&_a]:underline-offset-4"
              emptyText="اطلاعات تماس فروشگاه هنوز در پنل ثبت نشده است."
            />
          </div>
          <nav aria-label="دسترسی سریع">
            <h2 className="font-heading text-base font-bold">دسترسی سریع</h2>
            <ul className="grid gap-2 pt-4 text-sm">
              {NAV.slice(1).map((item) => (
                <li key={item.to}>
                  <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to="/delivery">
                  ارسال و تحویل
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="خرید و حساب کاربری">
            <h2 className="font-heading text-base font-bold">خرید و حساب</h2>
            <ul className="grid gap-2 pt-4 text-sm">
              <li><Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to="/shop">ورود به فروشگاه</Link></li>
              <li><Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to="/shop/products">همه محصولات</Link></li>
              <li><Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to="/shop/cart">سبد خرید</Link></li>
              <li><a className="underline-offset-4 hover:underline" href={pluginPath(SHOP_ROUTES.account)}>پیگیری سفارش و حساب من</a></li>
              <li><Link className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300" to={AUTH_LOGIN_PATH}>ورود مشتریان</Link></li>
              <li><a className="underline-offset-4 hover:underline" href={pluginPath(SITE_ADMIN_LOGIN_PATH)}>ورود مدیریت فروشگاه</a></li>
            </ul>
          </nav>
          <div>
            <h2 className="font-heading text-base font-bold">از کجا شروع کنیم؟</h2>
            <p className="pt-4 text-sm leading-8 text-brand-100">
              اگر نمی‌دانید کدام گیاه برای نور خانه‌تان مناسب است، گیاه‌یاب را امتحان کنید یا از راهنمای نگهداری شروع کنید؛ هر دو کمتر از چند دقیقه وقت می‌گیرند.
            </p>
            <div className="flex flex-wrap gap-2 pt-4">
              <Link to="/plant-finder" className="rounded-pill bg-brand-100 px-4 py-2 text-sm font-bold text-brand-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">
                رفتن به گیاه‌یاب
              </Link>
              <Link to="/faq" className="rounded-pill border border-brand-100/50 px-4 py-2 text-sm font-medium transition hover:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300">
                پرسش‌های متداول
              </Link>
            </div>
          </div>
        </div>
        <div className="border-t border-brand-100/20">
          <div className="container-max flex flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-brand-200 sm:px-6 lg:px-8">
            <p>جوانه‌زار؛ نهالستان و فروشگاه گیاه</p>
            <p>
              قیمت، موجودی و هزینه ارسال همیشه از سرور فروشگاه خوانده می‌شود و در صفحه تسویه نهایی را می‌بینید.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
