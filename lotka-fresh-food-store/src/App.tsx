import { useEffect } from "react";
import { RouterProvider, useRoute } from "@/lib/router";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SetupNotice from "@/components/SetupNotice";
import PwaRegister from "@/components/PwaRegister";

import HomePage from "@/pages/Home";
import ProductsPage from "@/pages/Products";
import ServicesPage from "@/pages/Services";
import GalleryPage from "@/pages/Gallery";
import FaqPage from "@/pages/Faq";
import ContactPage from "@/pages/Contact";
import AuthPage from "@/pages/Auth";
import CheckoutPage from "@/pages/Checkout";
import SuccessPage from "@/pages/Success";

const TITLES: Record<string, string> = {
  "/": "لوتکا — پیشخوان تازه‌های خزر در لاهیجان",
  "/products": "محصولات — لوتکا",
  "/services": "خدمات — لوتکا",
  "/gallery": "گالری — لوتکا",
  "/faq": "سوالات متداول — لوتکا",
  "/contact": "تماس با ما — لوتکا",
  "/auth": "ورود / ثبت‌نام — لوتکا",
  "/checkout": "تسویه سفارش — لوتکا",
  "/checkout/success": "رسید سفارش — لوتکا",
};

function Routed() {
  const { path } = useRoute();

  useEffect(() => {
    const title = TITLES[path] ?? "لوتکا — پیشخوان تازه‌های خزر در لاهیجان";
    document.title = title;
    window.scrollTo({ top: 0 });
  }, [path]);

  let Page: React.ComponentType;
  switch (path) {
    case "/":
      Page = HomePage;
      break;
    case "/products":
      Page = ProductsPage;
      break;
    case "/services":
      Page = ServicesPage;
      break;
    case "/gallery":
      Page = GalleryPage;
      break;
    case "/faq":
      Page = FaqPage;
      break;
    case "/contact":
      Page = ContactPage;
      break;
    case "/auth":
      Page = AuthPage;
      break;
    case "/checkout":
      Page = CheckoutPage;
      break;
    case "/checkout/success":
      Page = SuccessPage;
      break;
    default:
      Page = HomePage;
  }

  return (
    <div className="flex min-h-screen flex-col bg-kraft text-ink">
      <SetupNotice />
      <Header />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
      <PwaRegister />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <Routed />
      </CartProvider>
    </RouterProvider>
  );
}
