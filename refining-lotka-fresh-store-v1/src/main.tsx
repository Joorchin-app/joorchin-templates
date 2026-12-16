import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet, Link, ScrollRestoration, useRouteError } from "react-router-dom";
import { configured } from "./lib/joorchin";
import { requireStaff } from "./lib/staff";
import NotFound from "./pages/not-found";
import "./pages/globals.css";
import Loading from "./pages/loading";
import Home from "./pages/page";
import Products from "./pages/products/page";
import Product from "./pages/products/[slug]/page";
import Faq from "./pages/faq/page";
import Contact from "./pages/contact/page";
import AdminLayout from "./pages/admin/layout";
import { AdminLoginCard as Login } from "./components/admin/AdminLoginCard";
import { AdminApp } from "./components/admin/AdminApp";
import { CartProvider } from "./lib/cart";
import { CartDrawer } from "./components/CartDrawer";
import { loadStore } from "./lib/store";

function Storefront() {
  return <><Outlet /><CartDrawer /></>;
}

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
    hydrateFallbackElement: <Loading />,
    children: [
      { path: "admin/login", Component: Login },
      { id: "admin", path: "admin", Component: AdminLayout, loader: requireStaff, children: [
        { index: true, element: <AdminApp view="overview" /> },
        { path: "categories", element: <AdminApp view="categories" /> },
        { path: "products", element: <AdminApp view="products" /> },
        { path: "settings", element: <AdminApp view="settings" /> },
        { path: "orders", element: <AdminApp view="orders" /> },
        { path: "content", element: <AdminApp view="content" /> },
      ] },
      { id: "store", Component: Storefront, loader: loadStore, children: [
        { index: true, Component: Home },
        { path: "products", Component: Products },
        { path: "products/:slug", Component: Product },
        { path: "faq", Component: Faq },
        { path: "contact", Component: Contact },
        { path: "*", Component: NotFound },
      ] },
    ],
  }], { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" });
  return <RouterProvider router={router} />;
}

createRoot(document.getElementById("root")!).render(start());
