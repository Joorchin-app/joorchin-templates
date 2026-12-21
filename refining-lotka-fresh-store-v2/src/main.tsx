import { createRoot } from "react-dom/client";
import { Suspense, lazy, type ComponentType } from "react";
import { createBrowserRouter, RouterProvider, Navigate, Outlet, Link, ScrollRestoration, useRouteError } from "react-router-dom";
import { configured } from "./lib/joorchin";
import { requireStaff } from "./lib/staff";
import NotFound from "./pages/not-found";
import "./pages/globals.css";
import Home from "./pages/(site)/page";
import Storefront from "./pages/(site)/layout";
import { CartProvider } from "./components/site/CartProvider";
import { loadStore } from "./lib/content";

/**
 * Secondary routes (and the whole admin area) are split into their own
 * chunks: a first-time visitor on a phone downloads the home page, not the
 * admin panels, catalog editors and form dialogs they will never open.
 */
const routeFallback = (
  <div role="status" className="mx-auto max-w-[1400px] px-4 py-14">
    <div className="h-9 w-44 animate-pulse bg-kraft-deep" />
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="h-44 animate-pulse border border-kraft-line bg-kraft/70" />
      <div className="h-44 animate-pulse border border-kraft-line bg-kraft/70" />
      <div className="h-44 animate-pulse border border-kraft-line bg-kraft/70" />
    </div>
    <p className="mt-8 text-center text-ink-soft">در حال بارگذاری…</p>
  </div>
);

// Lazy components are created ONCE here at module scope; creating them
// during render would change component identity every render and remount.
function lazyEl(Component: ComponentType) {
  return (
    <Suspense fallback={routeFallback}>
      <Component />
    </Suspense>
  );
}

const ProductsLazy = lazy(() => import("./pages/(site)/products/page"));
const ProductLazy = lazy(() => import("./pages/(site)/products/[slug]/page"));
const FaqLazy = lazy(() => import("./pages/(site)/faq/page"));
const ContactLazy = lazy(() => import("./pages/(site)/contact/page"));
const GalleryLazy = lazy(() => import("./pages/(site)/gallery/page"));
const ServicesLazy = lazy(() => import("./pages/(site)/services/page"));
const CartLazy = lazy(() => import("./pages/(site)/cart/page"));
const AdminLayoutLazy = lazy(() => import("./pages/admin/(dashboard)/layout"));
const LoginLazy = lazy(() => import("./pages/admin/login/page"));
const AdminOverviewLazy = lazy(() => import("./pages/admin/(dashboard)/page"));
const AdminCategoriesLazy = lazy(() => import("./pages/admin/(dashboard)/categories/page"));
const AdminProductsLazy = lazy(() => import("./pages/admin/(dashboard)/products/page"));
const AdminSettingsLazy = lazy(() => import("./pages/admin/(dashboard)/settings/page"));
const AdminContentLazy = lazy(() => import("./pages/admin/(dashboard)/content/page"));

function Failure() {
  const error = useRouteError();
  // Internal error text (API failures, stack-shaped messages) goes to the
  // console for diagnosis; visitors get one clear, actionable message.
  console.error("Storefront failed to load", error);
  return (
    <main role="alert" className="mx-auto max-w-xl p-12 text-center leading-9">
      <h1 className="font-bold">بارگذاری فروشگاه کامل نشد</h1>
      <p>اتصال به فروشگاه برقرار نشد. کمی بعد دوباره تلاش کنید؛ اگر مشکل ادامه داشت، با پیشخوان تماس بگیرید.</p>
      <button className="m-4 inline-flex min-h-11 items-center underline" onClick={() => window.location.reload()}>تلاش دوباره</button>
      {configured && (
        <Link to="/admin/login" className="inline-flex min-h-11 items-center underline">مدیریت فروشگاه</Link>
      )}
    </main>
  );
}

function Shell() {
  return <CartProvider><Outlet /><ScrollRestoration /></CartProvider>;
}

function start() {
  const previewRedirect = <Navigate to="/" replace />;
  const router = createBrowserRouter([{
    Component: Shell,
    errorElement: <Failure />,
    hydrateFallbackElement: <p role="status" className="p-12 text-center">در حال بارگذاری لوتکا…</p>,
    children: [
      { path: "admin/login", element: configured ? lazyEl(LoginLazy) : previewRedirect },
      { path: "admin", element: configured ? lazyEl(AdminLayoutLazy) : previewRedirect, loader: configured ? requireStaff : undefined, children: [
        { index: true, element: lazyEl(AdminOverviewLazy) },
        { path: "categories", element: lazyEl(AdminCategoriesLazy) },
        { path: "products", element: lazyEl(AdminProductsLazy) },
        { path: "settings", element: lazyEl(AdminSettingsLazy) },
        { path: "content", element: lazyEl(AdminContentLazy) },

      ] },
      { id: "store", Component: Storefront, loader: loadStore, children: [
        { index: true, Component: Home },
        { path: "products", element: lazyEl(ProductsLazy) },
        { path: "products/:slug", element: lazyEl(ProductLazy) },
        { path: "faq", element: lazyEl(FaqLazy) },
        { path: "contact", element: lazyEl(ContactLazy) },
        { path: "gallery", element: lazyEl(GalleryLazy) },
        { path: "services", element: lazyEl(ServicesLazy) },
        { path: "cart", element: lazyEl(CartLazy) },
        { path: "*", Component: NotFound },
      ] },
    ],
  }], { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" });
  return <RouterProvider router={router} />;
}

createRoot(document.getElementById("root")!).render(start());
