import type { ReactNode } from "react";
import CartDrawer from "@/components/site/CartDrawer";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import { getSiteConfig, listCategories } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const [site, categories] = await Promise.all([
    getSiteConfig().catch(() => null),
    listCategories().catch(() => []),
  ]);

  const config = site ?? {
    name: "لوتکا",
    tagline: "پیشخوان تازه",
    latin: "LOTKA · FRESH COUNTER",
    city: "لاهیجان",
    phone: "۰۱۳ ۴۲۲۲ ۰۰۰۰",
    phoneHref: "+981342220000",
    address: "گیلان، لاهیجان، خیابان شهید بهشتی",
    hours: "هر روز ۶:۰۰ تا ۲۲:۰۰",
    announcement: "زنجیرهٔ سرد تا درِ خانه",
    freeShippingFrom: 2000000,
    currency: "تومان",
    taxId: "۴۱۱۳۸۷۶۵۴۳۲۱",
    instagram: "@lotka.fresh",
  };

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
        {children}
      </main>
      <Footer site={config} categories={categories} />
      <CartDrawer currency={config.currency} />
    </>
  );
}
