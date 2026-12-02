import { useCallback, useState } from "react";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { organizationJsonLd } from "@/seo/jsonld";
import { Toaster, toast } from "@/components/ui/sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { BRAND } from "@/content/petcare";
import { Header } from "@/components/petcare/Header";
import { Hero } from "@/components/petcare/Hero";
import { CategoryCircles } from "@/components/petcare/CategoryCircles";
import { PromoBanner } from "@/components/petcare/PromoBanner";
import { FoodFinder } from "@/components/petcare/FoodFinder";
import { BestSellers } from "@/components/petcare/BestSellers";
import { QuickViewDialog } from "@/components/petcare/QuickViewDialog";
import { PetBox } from "@/components/petcare/PetBox";
import { Brands } from "@/components/petcare/Brands";
import { Testimonials } from "@/components/petcare/Testimonials";
import { Articles } from "@/components/petcare/Articles";
import { Newsletter } from "@/components/petcare/Newsletter";
import { Footer } from "@/components/petcare/Footer";
import { CartDrawer } from "@/components/petcare/CartDrawer";
import { WishlistDialog } from "@/components/petcare/WishlistDialog";
import { AUTH_ENABLED, useCatalog, usePetCart, useWishlist } from "@/components/petcare/hooks";

const errorMessage = (error, fallback) => (error instanceof Error && error.message ? error.message : fallback);

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * PetCare (پت‌کر) landing page — the 12 sections of DESIGN.md §4.
 *
 * Catalog, cart and storefront data come from the Joorchin SDK. Until the
 * ecommerce plugin is installed for this app the page renders the showcase
 * catalog and a clearly labelled browser-local preview cart (see
 * `components/petcare/hooks.js`).
 */
export default function Home() {
  const catalog = useCatalog();
  const cart = usePetCart();
  const wishlist = useWishlist();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [loginNotice, setLoginNotice] = useState(false);

  const handleAdd = useCallback(
    async (product, qty = 1) => {
      try {
        await cart.addItem(product, qty);
        toast.success("به سبد خرید اضافه شد", {
          description: product.title,
          action: { label: "مشاهده سبد", onClick: () => setCartOpen(true) },
        });
      } catch (error) {
        toast.error(errorMessage(error, "افزودن به سبد خرید ناموفق بود."));
      }
    },
    [cart],
  );

  const handleUpdate = useCallback(
    async (id, qty) => {
      try {
        await cart.updateItem(id, qty);
      } catch (error) {
        toast.error(errorMessage(error, "ویرایش سبد خرید ناموفق بود."));
      }
    },
    [cart],
  );

  const handleRemove = useCallback(
    async (id) => {
      try {
        await cart.removeItem(id);
      } catch (error) {
        toast.error(errorMessage(error, "حذف از سبد خرید ناموفق بود."));
      }
    },
    [cart],
  );

  const handleSelectFilter = useCallback((next) => {
    setFilter(next);
    setQuery("");
  }, []);

  const handleSearchSubmit = useCallback((value) => {
    setQuery(value);
    scrollToSection("best-sellers");
  }, []);

  const handlePickProduct = useCallback((product) => {
    setQuickView(product);
  }, []);

  return (
    <div className="min-h-screen bg-cream-100 text-ink">
      <SeoHead title={BRAND.title} description={BRAND.description} />
      <JsonLd data={organizationJsonLd({ name: BRAND.name, url: "/" })} />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-full focus:bg-orange focus:px-4 focus:py-2 focus:text-sm focus:font-black focus:text-ink"
      >
        پرش به محتوای اصلی
      </a>

      <Header
        products={catalog.products}
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={handleSearchSubmit}
        onPickProduct={handlePickProduct}
        onSelectFilter={handleSelectFilter}
        wishlistCount={wishlist.count}
        onOpenWishlist={() => setWishlistOpen(true)}
        cartCount={cart.count}
        onOpenCart={() => setCartOpen(true)}
        authEnabled={AUTH_ENABLED}
        onLogin={() => setLoginNotice(true)}
      />

      <main id="main">
        <Hero />
        <CategoryCircles onSelect={handleSelectFilter} />
        <PromoBanner />
        <FoodFinder catalog={catalog} onAdd={handleAdd} />
        <BestSellers
          key={`${filter}|${query}`}
          products={catalog.products}
          loading={catalog.loading}
          error={catalog.error}
          filter={filter}
          onFilterChange={setFilter}
          query={query}
          onClearQuery={() => setQuery("")}
          wishlist={wishlist}
          onAdd={handleAdd}
          onQuickView={setQuickView}
        />
        <PetBox onSubscribe={(plan) => handleAdd(plan, 1)} />
        <Brands />
        <Testimonials />
        <Articles />
        <Newsletter />
      </main>

      <Footer />

      <QuickViewDialog
        key={quickView?.id ?? "closed"}
        product={quickView}
        open={Boolean(quickView)}
        onOpenChange={(open) => !open && setQuickView(null)}
        onAdd={handleAdd}
        wished={quickView ? wishlist.has(quickView.id) : false}
        onToggleWishlist={wishlist.toggle}
      />

      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        onUpdate={handleUpdate}
        onRemove={handleRemove}
      />

      <WishlistDialog
        open={wishlistOpen}
        onOpenChange={setWishlistOpen}
        products={catalog.products}
        wishlist={wishlist}
        onAdd={handleAdd}
      />

      <Dialog open={loginNotice} onOpenChange={setLoginNotice}>
        <DialogContent className="rounded-3xl border-cream-300 bg-cream-50 p-6">
          <DialogTitle className="text-lg font-black text-ink">ورود و ثبت‌نام</DialogTitle>
          <DialogDescription className="text-sm leading-7 text-muted">
            حساب کاربری پس از فعال‌سازی افزونه «احراز هویت» در پنل جورچین برای این سایت فعال می‌شود. تا آن زمان
            می‌توانید محصولات را به سبد خرید اضافه کنید.
          </DialogDescription>
        </DialogContent>
      </Dialog>

      <Toaster position="bottom-center" />
    </div>
  );
}
