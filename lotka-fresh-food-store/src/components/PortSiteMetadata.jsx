import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES = {
  "/": { fa: "لوتکا — پیشخوان تازه‌های خزر", en: "Lotka — the Caspian fresh-food counter" },
  "/products": { fa: "محصولات — لوتکا", en: "Shop the counter — Lotka" },
  "/cart": { fa: "سبد خرید — لوتکا", en: "Your cart — Lotka" },
  "/checkout": { fa: "تسویه سفارش — لوتکا", en: "Checkout — Lotka" },
  "/checkout/success": { fa: "وضعیت سفارش — لوتکا", en: "Order status — Lotka" },
  "/services": { fa: "روش کار — لوتکا", en: "How the shop works — Lotka" },
  "/gallery": { fa: "گالری — لوتکا", en: "Gallery — Lotka" },
  "/faq": { fa: "پرسش‌های متداول — لوتکا", en: "FAQs — Lotka" },
  "/contact": { fa: "تماس با فروشگاه — لوتکا", en: "Contact Lotka" },
  "/dashboard": { fa: "مدیریت محتوا — لوتکا", en: "Store content dashboard — Lotka" },
};

export default function PortSiteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    let locale = "fa";
    try { locale = window.localStorage.getItem("lotka-language") === "en" ? "en" : "fa"; } catch { /* Keep Persian as the first-visit default. */ }
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
    document.title = TITLES[pathname]?.[locale] || (locale === "fa" ? "لوتکا — پیشخوان تازه‌های خزر" : "Lotka — the Caspian fresh-food counter");
    const description = locale === "fa"
      ? "پیشخوان آنلاین لوتکا برای محصولات تازه؛ کاتالوگ، قیمت، موجودی، سبد و سفارش از سرویس واقعی فروشگاه جورچین."
      : "Lotka’s fresh-food storefront. Live catalog, prices, availability, cart and orders powered by Joorchin Ecommerce.";
    let node = document.head.querySelector('meta[name="description"]');
    if (!node) { node = document.createElement("meta"); node.name = "description"; document.head.appendChild(node); }
    node.content = description;
  }, [pathname]);
  return null;
}
