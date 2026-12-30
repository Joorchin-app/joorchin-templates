import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation, Link } from "react-router-dom";
import { ArrowUp, PhoneCall } from "lucide-react";
import { cn } from "@/utils/cn";
import { ROUTES } from "@/lib/nav";
import { ShopProvider } from "@/store/shop";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartDrawer, Toaster } from "@/components/Cart";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Packages from "@/pages/Packages";
import Solutions from "@/pages/Solutions";
import Technology from "@/pages/Technology";
import Process from "@/pages/Process";
import Blog, { ArticlePage } from "@/pages/Blog";
import Consultation from "@/pages/Consultation";
import SearchPage from "@/pages/Search";
import Login from "@/pages/Login";
import Profile from "@/pages/Profile";
import { ActionLink, MaskedHeading, SectionKicker } from "@/components/ui";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash]);
  return null;
}

function FloatingTools() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-floating-tools
      className={cn(
        "fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 z-40 flex flex-col items-center gap-2.5 transition-[transform,opacity,bottom] duration-200 ease-out sm:bottom-5 sm:left-5 sm:gap-3",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <Link
        to={ROUTES.consultation}
        className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl bg-brand-yellow text-brand-graphite shadow-yellow-glow transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.95] sm:h-12 sm:w-12"
        aria-label="مشاوره تلفنی"
      >
        <PhoneCall aria-hidden="true" className="h-5 w-5 transition-transform group-hover:scale-110" />
      </Link>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        aria-label="بازگشت به بالا"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-gray-200 bg-white text-brand-graphite shadow-industrial transition-[transform,border-color,background-color] duration-150 ease-out hover:border-brand-yellow hover:bg-brand-light active:scale-[0.95]"
      >
        <ArrowUp aria-hidden="true" className="h-5 w-5" />
      </button>
    </div>
  );
}

function NotFound() {
  return (
    <section className="bg-arch-grid flex min-h-[70vh] items-center pt-28 pb-20 text-white">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="font-mono text-xs tracking-[0.24em] text-brand-yellow uppercase" dir="ltr">
          SIGNAL LOST / 404
        </p>
        <MaskedHeading lines={["این صفحه در دسترس نیست"]} className="mt-4 text-3xl font-black sm:text-4xl" />
        <p className="mt-4 text-sm leading-7 text-gray-400">
          ممکن است آدرس را اشتباه تایپ کرده باشید یا صفحه جابه‌جا شده باشد. از کاتالوگ محصولات یا پکیج‌های آماده شروع
          کنید.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <SectionKicker>صفحات موجود: محصولات، پکیج‌ها، راهکارها، فناوری، اجرا، مجله</SectionKicker>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <ActionLink to={ROUTES.home}>بازگشت به خانه</ActionLink>
          <ActionLink variant="ghost" to={ROUTES.products}>
            کاتالوگ محصولات
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

function resolveBasename(baseUrl: string | undefined) {
  const raw = typeof baseUrl === "string" ? baseUrl.trim() : "";
  if (!raw || raw === "/") return "/";
  return raw.replace(/\/+$/, "") || "/";
}

function AppShell() {
  const { pathname } = useLocation();
  const isStandalonePage = pathname === ROUTES.login || pathname === ROUTES.profile;

  if (isStandalonePage) {
    return (
      <>
        <ScrollManager />
        <Routes>
          <Route path={ROUTES.login} element={<Login />} />
          <Route path={ROUTES.profile} element={<Profile />} />
        </Routes>
        <Toaster />
      </>
    );
  }

  return (
    <>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path={ROUTES.home} element={<Home />} />
            <Route path={ROUTES.products} element={<Products />} />
            <Route path={`${ROUTES.products}/:id`} element={<ProductDetail />} />
            <Route path={ROUTES.packages} element={<Packages />} />
            <Route path={ROUTES.solutions} element={<Solutions />} />
            <Route path={ROUTES.technology} element={<Technology />} />
            <Route path={ROUTES.process} element={<Process />} />
            <Route path={ROUTES.blog} element={<Blog />} />
            <Route path={`${ROUTES.blog}/:slug`} element={<ArticlePage />} />
            <Route path={ROUTES.consultation} element={<Consultation />} />
            <Route path={ROUTES.search} element={<SearchPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <CartDrawer />
      <Toaster />
      <FloatingTools />
    </>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter basename={resolveBasename(import.meta.env.BASE_URL)}>
        <AppShell />
      </BrowserRouter>
    </ShopProvider>
  );
}
