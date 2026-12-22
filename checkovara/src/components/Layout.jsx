import PortSiteMetadata from "@/components/PortSiteMetadata.jsx";
import PortSetupNotice from "@/components/PortSetupNotice.jsx";
/**
 * اسکلت اپ چکوارا — هدر شیشه‌ای چسبان با نشانگر متحرک، نوار پایین موبایل با
 * دکمهٔ شناور «چک جدید»، پابرگ برند و گذار نرم بین صفحات.
 * به‌عنوان Layout والد روت‌ها به‌صورت خودکار توسط App.jsx سوار می‌شود.
 */

import { useEffect, useState, useSyncExternalStore } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MotionConfig, motion } from "framer-motion";
import { CalendarDays, LayoutDashboard, Plus, ReceiptText, Sparkles, UserRound } from "lucide-react";
import { APP_ID } from "@/api/joorchin";
import { AUTH_LOGIN_PATH, me } from "@/api/plugins/auth";
import { BrandLockup } from "@/components/brand/Logo.jsx";
import { SplashScreen } from "@/components/brand/SplashScreen.jsx";
import { Toaster } from "@/components/ui/sonner";
import { BRAND, BRAND_ASSETS, BRAND_PILLARS } from "@/lib/brand";
import { faInt } from "@/lib/fa-num";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/", label: "داشبورد", icon: LayoutDashboard, end: true },
  { to: "/cheques", label: "چک‌ها", icon: ReceiptText },
  { to: "/calendar", label: "تقویم", icon: CalendarDays },
];

const MOBILE_ITEMS = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  null, // جای دکمهٔ شناور
  NAV_ITEMS[2],
  { to: "/welcome", label: "معرفی", icon: Sparkles },
];

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useIsActive() {
  const { pathname } = useLocation();
  return (item) => (item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`));
}

// نشست مشتری از localStorage خوانده می‌شود که در رندر اول (SSR/فریم اول) وجود
// ندارد؛ پس وضعیت حساب فقط پس از اجرا در مرورگر پرسوجو می‌شود.
const emptySubscribe = () => () => {};
const alwaysTrue = () => true;
const alwaysFalse = () => false;

function SiteLayout({ children }) {
  const location = useLocation();
  const scrolled = useScrolled();
  const isActive = useIsActive();

  const mounted = useSyncExternalStore(emptySubscribe, alwaysTrue, alwaysFalse);
  const profile = useQuery({
    queryKey: ["joorchin", APP_ID, "auth", "me"],
    queryFn: me,
    enabled: mounted && Boolean(APP_ID?.trim()),
    retry: false,
  });
  const signedIn = Boolean(profile.data && (profile.data.user || profile.data.id));

  // هر بار که صفحه عوض می‌شود به بالای صفحه برگرد (به جز تغییر فقط کوئری).
  useEffect(() => {
    // «instant» تا scroll-behavior: smooth سراسری باعث اسکرول طولانی نشود.
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="cv-app-bg flex min-h-dvh flex-col text-foreground">
        <SplashScreen />
        <Toaster position="top-center" richColors={false} />

        <a
          href="#main"
          className="sr-only z-[60] rounded-control bg-primary text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:px-4 focus:py-2"
        >
          پرش به محتوا
        </a>

        <header
          className={cn(
            "sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300",
            scrolled
              ? "border-b border-border/70 bg-white/80 shadow-[0_8px_30px_-18px_rgb(11_26_51/0.35)] backdrop-blur-xl"
              : "border-b border-transparent bg-transparent",
          )}
        >
          <div className="mx-auto flex h-[4.25rem] w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
            <Link
              to="/"
              aria-label={`${BRAND.name} — داشبورد`}
              className="group shrink-0 rounded-2xl p-1 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
            >
              <BrandLockup
                iconClassName="size-10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"
                wordmarkClassName="h-7"
              />
            </Link>

            <nav
              className="mx-auto hidden items-center gap-1 rounded-full border border-border/70 bg-white/70 p-1 shadow-sm backdrop-blur md:flex"
              aria-label="ناوبری اصلی"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item);
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={cn(
                      "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active ? "text-white" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cv-nav-pill"
                        className="absolute inset-0 rounded-full bg-navy-900 shadow-[0_6px_16px_-6px_rgb(11_26_51/0.6)]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <Icon aria-hidden="true" className="relative size-4" />
                    <span className="relative">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="ms-auto flex items-center gap-2 md:ms-0">
              <Link
                to={AUTH_LOGIN_PATH}
                aria-label={signedIn ? "حساب من" : "ورود یا ثبت‌نام"}
                title={signedIn ? "حساب من" : "ورود یا ثبت‌نام"}
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white px-2.5 py-2 text-sm font-bold text-foreground shadow-sm transition-[background-color,border-color] duration-200 hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3.5"
              >
                <UserRound aria-hidden="true" className="size-4 text-brand-700" />
                <span className="hidden sm:inline">{signedIn ? "حساب من" : "ورود"}</span>
              </Link>
              <Link
                to="/welcome"
                className={cn(
                  "hidden rounded-full px-3 py-2 text-sm font-bold transition-colors lg:inline-flex",
                  location.pathname === "/welcome"
                    ? "text-brand-700"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                چرا چکوارا؟
              </Link>
              <Link
                to="/cheques?new=1"
                className="group hidden items-center gap-2 rounded-full bg-brand-600 py-2 pe-4 ps-2 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgb(0_112_79/0.7)] transition-[background-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand-700 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:inline-flex"
              >
                <span className="grid size-6 place-items-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-90">
                  <Plus aria-hidden="true" className="size-4" />
                </span>
                چک جدید
              </Link>
            </div>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 pb-32 pt-4 sm:px-6 md:pb-16 md:pt-6">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </main>

        <footer data-joorchin-site-footer="1" className="relative mt-8 border-t border-border/70 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-28 pt-10 sm:px-6 md:grid-cols-[1.2fr_2fr] md:pb-10">
            <div>
              <img
                src={BRAND_ASSETS.logoHorizontal}
                alt={`${BRAND.name} — ${BRAND.tagline}`}
                width={389}
                height={161}
                loading="lazy"
                decoding="async"
                className="h-20 w-auto"
              />
              <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
                دفترچهٔ چک هوشمند برای کسب‌وکارها و خانواده‌ها؛ ثبت چک‌های دریافتی و پرداختی،
                یادآوری سررسید و تصویر روشن از جریان نقدی.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-[1fr_auto]">
              <ul className="grid grid-cols-2 gap-3">
                {BRAND_PILLARS.map((pillar) => (
                  <li key={pillar.key} className="flex items-center gap-3 rounded-2xl bg-neutral-50 p-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white shadow-sm">
                      <img src={pillar.icon} alt="" width={28} height={28} loading="lazy" className="max-h-6 w-auto" />
                    </span>
                    <span className="text-sm font-bold">{pillar.title}</span>
                  </li>
                ))}
              </ul>
              <nav aria-label="پیوندهای پابرگ" className="flex flex-row flex-wrap gap-x-5 gap-y-2 text-sm sm:flex-col">
                {NAV_ITEMS.map((item) => (
                  <Link key={item.to} to={item.to} className="font-medium text-muted-foreground transition-colors hover:text-brand-700">
                    {item.label}
                  </Link>
                ))}
                <Link to="/welcome" className="font-medium text-muted-foreground transition-colors hover:text-brand-700">
                  معرفی چکوارا
                </Link>
              </nav>
            </div>
          </div>
          <div className="border-t border-border/70">
            <div
              data-joorchin-footer-utility="1"
              className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4 text-xs text-muted-foreground sm:px-6"
            >
              <span className="tabular-nums">
                © {faInt(new Date().getFullYear())} {BRAND.name} · {BRAND.tagline}
              </span>
              <Link to="/admin" className="transition-colors hover:text-foreground">
                پنل مدیریت
              </Link>
              <Link to="/notifications/inbox" className="transition-colors hover:text-foreground">
                اعلان‌ها
              </Link>
            </div>
          </div>
        </footer>

        {/* نوار ناوبری موبایل با دکمهٔ شناور مرکزی */}
        <nav
          className="cv-bottom-nav fixed inset-x-3 bottom-3 z-40 rounded-[1.75rem] border border-border/70 bg-white/90 px-2 pt-2 shadow-[0_18px_40px_-16px_rgb(11_26_51/0.45)] backdrop-blur-xl md:hidden"
          aria-label="ناوبری موبایل"
        >
          <div className="grid grid-cols-5 items-end">
            {MOBILE_ITEMS.map((item) => {
              if (!item) {
                return (
                  <div key="fab" className="flex justify-center">
                    <Link
                      to="/cheques?new=1"
                      aria-label="ثبت چک جدید"
                      className="-mt-8 grid size-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-[0_12px_24px_-8px_rgb(0_112_79/0.8)] ring-4 ring-white transition-transform duration-200 active:scale-90"
                    >
                      <Plus aria-hidden="true" className="size-6" />
                    </Link>
                  </div>
                );
              }
              const Icon = item.icon;
              const active = isActive(item);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={cn(
                    "relative flex flex-col items-center gap-1 rounded-2xl pb-1.5 pt-1 text-[11px] font-bold transition-colors duration-200",
                    active ? "text-brand-700" : "text-muted-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="cv-mobile-pill"
                      className="absolute inset-x-2 top-0 h-8 rounded-full bg-brand-50"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <Icon aria-hidden="true" className="relative mt-1 size-5" />
                  <span className="relative">{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>
      </div>
    </MotionConfig>
  );
}

export default function Layout({children}) {return <><PortSiteMetadata/><PortSetupNotice/><SiteLayout>{children}</SiteLayout></>; }
