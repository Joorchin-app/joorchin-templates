import { useEffect } from "react";
import { RouterProvider, useRoute, Link } from "@/lib/router";
import { CartProvider } from "@/components/cart-provider";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

import HomePage from "@/pages/Home";
import CatalogPage from "@/pages/Catalog";
import PartPage from "@/pages/PartDetail";
import GaragePage from "@/pages/Garage";
import JacksPage from "@/pages/Jacks";
import JackAnatomyPage from "@/pages/JackAnatomy";
import CartPage from "@/pages/Cart";
import CheckoutPage from "@/pages/Checkout";
import OrderPage from "@/pages/OrderDetail";
import SupportPage from "@/pages/Support";
import TrackPage from "@/pages/Track";
import AboutPage from "@/pages/About";
import BrandsPage from "@/pages/Brands";
import DealsPage from "@/pages/Deals";

const TITLES: Record<string, string> = {
  "/": "گروه قطعات آپکس‌فورج — ۱۴۲٬۰۰۰ قطعه موجود در انبار",
  "/catalog": "کاتالوگ — ۱۴۲٬۰۰۰ قطعه موجود در انبار",
  "/garage": "گاراژ من — جست‌وجوگر تطبیق قطعه",
  "/jacks": "جک و بالابر — جک‌های تعمیرگاهی ۳ تا ۵۰ تن",
  "/jacks/anatomy": "درون یک جک ۲۰ تن — جداسازی سه‌بعدی تعاملی",
  "/cart": "سبد خرید",
  "/checkout": "پرداخت امن",
  "/support": "مرکز پشتیبانی",
  "/track": "پیگیری سفارش",
  "/about": "درباره‌ی گروه قطعات آپکس‌فورج",
  "/brands": "خطوط سازنده‌ای که عرضه می‌کنیم",
  "/deals": "تخفیف‌های هفتگی — فروش مازاد انبار",
};

function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">خطای ۴۰۴</p>
      <h1 className="display mt-4 text-4xl text-white sm:text-6xl">این قطعه روی این قفسه نیست</h1>
      <p className="mt-4 max-w-md text-sm leading-loose text-zinc-400">
        صفحه‌ای که خواستید در کاتالوگ نیست. ممکن است با نسخه‌ی جدیدتر جایگزین شده باشد — جست‌وجو را
        امتحان کنید یا به ما بگویید چه می‌خواستید تا جایگزین را پیدا کنیم.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/catalog" className="btn-primary px-7 py-4">
          مرور کاتالوگ
        </Link>
        <Link href="/garage" className="btn-dark px-7 py-4">
          🚗 قطعه‌ی خودروی خود را پیدا کنید
        </Link>
        <Link href="/support" className="btn-ghost px-7 py-4">
          پرسش از تیم ما
        </Link>
      </div>
    </div>
  );
}

function RouteSwitch() {
  const { path } = useRoute();

  useEffect(() => {
    const exact = TITLES[path];
    let title = exact;
    if (!title) {
      if (path.startsWith("/parts/")) title = "قطعه · آپکس‌فورج";
      else if (path.startsWith("/orders/")) title = "تأییدیه‌ی سفارش";
      else title = "آپکس‌فورج";
    }
    document.title = title;
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [path]);

  if (path === "/") return <HomePage />;
  if (path === "/catalog") return <CatalogPage />;
  if (path.startsWith("/parts/")) return <PartPage />;
  if (path === "/garage") return <GaragePage />;
  if (path === "/jacks") return <JacksPage />;
  if (path === "/jacks/anatomy") return <JackAnatomyPage />;
  if (path === "/cart") return <CartPage />;
  if (path === "/checkout") return <CheckoutPage />;
  if (path.startsWith("/orders/")) return <OrderPage />;
  if (path === "/support") return <SupportPage />;
  if (path === "/track") return <TrackPage />;
  if (path === "/about") return <AboutPage />;
  if (path === "/brands") return <BrandsPage />;
  if (path === "/deals") return <DealsPage />;
  return <NotFound />;
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <SiteHeader />
        <main className="min-h-[70vh]">
          <RouteSwitch />
        </main>
        <SiteFooter />
      </CartProvider>
    </RouterProvider>
  );
}
