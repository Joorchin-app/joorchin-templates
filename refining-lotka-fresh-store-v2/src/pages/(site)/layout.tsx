import { Outlet } from "react-router-dom";
import CartDrawer from "@/components/site/CartDrawer";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import { useStore } from "@/lib/content";

export default function SiteLayout() {
  const { site: config, categories } = useStore();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:bg-pine focus:px-4 focus:py-2 focus:text-kraft"
      >
        رفتن به محتوای اصلی
      </a>
      <Header site={config} />
      <main id="main" className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer site={config} categories={categories} />
      <CartDrawer currency={config.currency} />
    </>
  );
}
