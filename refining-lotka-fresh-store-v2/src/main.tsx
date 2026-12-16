import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, Link, ScrollRestoration, useRouteError } from "react-router-dom";
import { configured } from "./lib/joorchin";
import { requireStaff } from "./lib/staff";
import NotFound from "./pages/not-found";
import "./pages/globals.css";
import Home from "./pages/(site)/page";
import Products from "./pages/(site)/products/page";
import Product from "./pages/(site)/products/[slug]/page";
import Faq from "./pages/(site)/faq/page";
import Contact from "./pages/(site)/contact/page";
import Gallery from "./pages/(site)/gallery/page";
import Services from "./pages/(site)/services/page";
import Cart from "./pages/(site)/cart/page";
import Storefront from "./pages/(site)/layout";
import AdminLayout from "./pages/admin/(dashboard)/layout";
import Login from "./pages/admin/login/page";
import { CartProvider } from "./components/site/CartProvider";
import { loadStore } from "./lib/content";
import AdminOverview from "./pages/admin/(dashboard)/page";
import AdminCategories from "./pages/admin/(dashboard)/categories/page";
import AdminProducts from "./pages/admin/(dashboard)/products/page";
import AdminSettings from "./pages/admin/(dashboard)/settings/page";
import AdminContent from "./pages/admin/(dashboard)/content/page";

function Failure() {
  const error = useRouteError();
  return (
    <main role="alert" className="mx-auto max-w-xl p-12 text-center leading-9">
      <h1 className="font-bold">بارگذاری فروشگاه کامل نشد</h1>
      <p>{error instanceof Error ? error.message : "اتصال به جورچین را بررسی کنید."}</p>
      <button className="m-4 underline" onClick={() => window.location.reload()}>تلاش دوباره</button>
      <Link to="/admin" className="underline">مدیریت فروشگاه</Link>
    </main>
  );
}

function Shell() {
  return <CartProvider><Outlet /><ScrollRestoration /></CartProvider>;
}

function start() {
  if (!configured) {
    return <main className="mx-auto max-w-lg p-12 text-center">برای راه‌اندازی فروشگاه، شناسهٔ برنامهٔ جورچین (VITE_APP_ID) را تنظیم کنید.</main>;
  }
  const router = createBrowserRouter([{
    Component: Shell,
    errorElement: <Failure />,
    hydrateFallbackElement: <p role="status" className="p-12 text-center">در حال بارگذاری لوتکا…</p>,
    children: [
      { path: "admin/login", Component: Login },
      { path: "admin", Component: AdminLayout, loader: requireStaff, children: [
        { index: true, Component: AdminOverview },
        { path: "categories", Component: AdminCategories },
        { path: "products", Component: AdminProducts },
        { path: "settings", Component: AdminSettings },
        { path: "content", Component: AdminContent },

      ] },
      { id: "store", Component: Storefront, loader: loadStore, children: [
        { index: true, Component: Home },
        { path: "products", Component: Products },
        { path: "products/:slug", Component: Product },
        { path: "faq", Component: Faq },
        { path: "contact", Component: Contact },
        { path: "gallery", Component: Gallery },
        { path: "services", Component: Services },
        { path: "cart", Component: Cart },
        { path: "*", Component: NotFound },
      ] },
    ],
  }], { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" });
  return <RouterProvider router={router} />;
}

createRoot(document.getElementById("root")!).render(start());
