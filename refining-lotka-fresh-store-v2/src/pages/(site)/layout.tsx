import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import CartDrawer from "@/components/site/CartDrawer";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import { useStore } from "@/lib/content";
import { setPageMeta, useJsonLd } from "@/lib/meta";
import { photo } from "@/lib/images";

const STATIC_TITLES: Record<string, string> = {
  "/": "",
  "/products": "محصولات",
  "/services": "خدمات",
  "/gallery": "گالری",
  "/faq": "سوالات متداول",
  "/contact": "تماس با ما",
  "/cart": "سبد خرید",
};

export default function SiteLayout() {
  const { site: config, categories, products } = useStore();
  const { pathname, search } = useLocation();

  // One place owns the document title/description for every storefront
  // route, including product pages (previously an invalid in-body <title>
  // left the product page title empty) and category-filtered listings.
  useEffect(() => {
    const brand = config.name || "لوتکا";
    let title = `${brand} | پیشخوان تازهٔ ${config.city}`;
    let description =
      "ماهی تازهٔ خزر، مرغ محلی و گوشت روز در لاهیجان؛ تمیزکاری رایگان و ارسال با زنجیرهٔ سرد تا درِ خانه.";
    let image = new URL(`${import.meta.env.BASE_URL}images/hero.jpg`, window.location.origin).href;

    if (pathname.startsWith("/products/")) {
      const slug = decodeURIComponent(pathname.slice("/products/".length).split("/")[0]);
      const product = products.find((p) => p.id === slug);
      if (product) {
        title = `${product.name} | ${brand}`;
        description = (product.description || title).slice(0, 160);
        if (product.image) image = new URL(photo(product.image), window.location.origin).href;
      }
    } else if (pathname === "/products") {
      const cat = new URLSearchParams(search).get("cat");
      const category = cat ? categories.find((c) => c.id === cat) : undefined;
      if (category) {
        title = `${category.name} | ${brand}`;
        description = (category.description || category.tagline || description).slice(0, 160);
      } else {
        title = `محصولات | ${brand}`;
      }
    } else if (STATIC_TITLES[pathname]) {
      title = `${STATIC_TITLES[pathname]} | ${brand}`;
    }
    setPageMeta(title, description, image);
  }, [pathname, search, config.name, config.city, categories, products]);

  // Keep fragment targets (e.g. /services#b2b) clear of the sticky header:
  // publish the header's measured height as the scroll-margin variable.
  useEffect(() => {
    const header = document.querySelector("header.sticky");
    if (!header) return;
    const root = document.documentElement;
    const update = () =>
      root.style.setProperty(
        "--lotka-anchor-offset",
        `${Math.ceil(header.getBoundingClientRect().height) + 12}px`,
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--lotka-anchor-offset");
    };
  }, []);

  // Store structured data, single-sourced from the live site settings so it
  // can never drift from what the footer/contact page show.
  useJsonLd("store", {
    "@context": "https://schema.org",
    "@type": "Store",
    name: config.name,
    description: `${config.tagline} در ${config.city}؛ ماهی تازه، مرغ محلی و گوشت روز با ارسال سرد تا درِ خانه`,
    ...(/^\+?[0-9\s-]+$/.test(config.phoneHref ?? "") ? { telephone: config.phoneHref } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: config.city,
      streetAddress: config.address,
      addressCountry: "IR",
    },
  });

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:bg-pine focus:px-4 focus:py-2 focus:text-kraft"
      >
        رفتن به محتوای اصلی
      </a>
      <Header site={config} />
      <main id="main" className="min-h-[60svh]">
        <Outlet />
      </main>
      <Footer site={config} categories={categories} />
      <CartDrawer currency={config.currency} />
    </>
  );
}
