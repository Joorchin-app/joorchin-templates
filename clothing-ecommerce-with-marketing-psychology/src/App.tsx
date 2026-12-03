import { RouterProvider, useRoute } from "@/lib/router";
import SiteHeader from "@/components/chrome/SiteHeader";
import SiteFooter from "@/components/chrome/SiteFooter";
import { HomePage } from "@/pages/Home";
import { ShopPage } from "@/pages/Shop";
import { MenPage } from "@/pages/Men";
import { WomenPage } from "@/pages/Women";
import { CartPage } from "@/pages/Cart";
import { CheckoutPage } from "@/pages/Checkout";
import { WishlistPage } from "@/pages/Wishlist";
import { OrderPage } from "@/pages/Order";
import { ProductPage } from "@/pages/Product";
import { NotFoundPage } from "@/pages/NotFound";

function Routes() {
  const { path } = useRoute();

  // Order page: /order/[id]
  if (path.startsWith("/order/")) {
    const id = path.replace("/order/", "");
    return <OrderPage id={id} />;
  }
  // Product page: /product/[slug]
  if (path.startsWith("/product/")) {
    const slug = path.replace("/product/", "");
    return <ProductPage slug={slug} />;
  }

  switch (path) {
    case "/":
      return <HomePage />;
    case "/shop":
      return <ShopPage />;
    case "/men":
      return <MenPage />;
    case "/women":
      return <WomenPage />;
    case "/cart":
      return <CartPage />;
    case "/checkout":
      return <CheckoutPage />;
    case "/wishlist":
      return <WishlistPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <SiteHeader />
      <Routes />
      <SiteFooter />
    </RouterProvider>
  );
}
