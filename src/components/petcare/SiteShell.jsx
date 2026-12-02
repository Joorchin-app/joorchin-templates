import { useCallback, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Toaster, toast } from "@/components/ui/sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { WishlistDialog } from "./WishlistDialog";
import { QuickViewDialog } from "./QuickViewDialog";
import { AUTH_ENABLED, useCatalog, usePetCart, useWishlist } from "./hooks";
import { ROUTES } from "@/content/petcare";

const errorMessage = (error, fallback) =>
  error instanceof Error && error.message ? error.message : fallback;

const CRUMB_LABELS = {
  [ROUTES.dryFood]: "غذای خشک",
  [ROUTES.accessories]: "لوازم جانبی",
  [ROUTES.articles]: "مجله سلامت",
  [ROUTES.about]: "درباره ما",
};

/**
 * One breadcrumb trail for the whole site, so every inner page links back home
 * without each page repeating the markup. Hidden on the home page.
 */
function BreadcrumbBar() {
  const { pathname } = useLocation();
  // Home has no trail; the product page renders a three-level trail of its own.
  if (pathname === ROUTES.home || pathname.startsWith("/product/")) return null;

  const article = pathname.startsWith(`${ROUTES.articles}/`);
  const current = CRUMB_LABELS[pathname] || (article ? "مقاله" : null);
  if (!current) return null;

  return (
    <nav aria-label="مسیر صفحه" className="border-t border-cream-300/70 bg-cream-50">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-xs text-muted sm:px-6 lg:px-8">
        <li>
          <Link to={ROUTES.home} className="transition-colors hover:text-orange-ink">
            خانه
          </Link>
        </li>
        <li aria-hidden className="text-cream-300">
          <ArrowLeft className="size-3" />
        </li>
        {article ? (
          <>
            <li>
              <Link to={ROUTES.articles} className="transition-colors hover:text-orange-ink">
                مجله سلامت
              </Link>
            </li>
            <li aria-hidden className="text-cream-300">
              <ArrowLeft className="size-3" />
            </li>
          </>
        ) : null}
        <li aria-current="page" className="font-bold text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}

/**
 * Site chrome shared by every page: announcement bar + header, footer, and the
 * three global overlays (quick view, cart, wishlist) plus the login notice.
 *
 * Cart, wishlist and catalog state live here so the cart badge stays correct
 * across navigation — the Joorchin scaffold has no Layout at the moment, so
 * pages render their own chrome through this component instead of duplicating
 * the header/footer wiring in each file.
 */
export function SiteShell({ children, initialQuery = "" }) {
  const catalog = useCatalog();
  const cart = usePetCart();
  const wishlist = useWishlist();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Seeded from `?q=` so a cross-page search arrives with the grid already filtered.
  const [query, setQuery] = useState(initialQuery);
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

  /**
   * Header search: the results grid lives on the home page and on the two shop
   * pages, so searching from anywhere else navigates home with `?q=`.
   * The pages read the same `query` from this component, so the input, the
   * dropdown and the grid never disagree.
   */
  const handleSearchSubmit = useCallback(
    (value) => {
      setQuery(value);
      const onGridPage =
        pathname === ROUTES.home || pathname === ROUTES.dryFood || pathname === ROUTES.accessories;
      if (onGridPage) {
        document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        navigate(`${ROUTES.home}?q=${encodeURIComponent(value)}`);
      }
    },
    [navigate, pathname],
  );

  const handlePickProduct = useCallback((product) => setQuickView(product), []);

  // Feedback only where the heart sits alone (product page, quick view) — the
  // grids toggle silently because the card itself shows the filled heart.
  const { toggle: toggleWishlistRaw, has: hasWishlist } = wishlist;
  const toggleWishlist = useCallback(
    (id) => {
      if (!hasWishlist(id)) toast.success("به علاقه‌مندی‌ها اضافه شد");
      toggleWishlistRaw(id);
    },
    [hasWishlist, toggleWishlistRaw],
  );

  return (
    <div dir="rtl" className="min-h-screen bg-cream-100 text-ink">
      <Header
        products={catalog.products}
        query={query}
        onQueryChange={setQuery}
        onSearchSubmit={handleSearchSubmit}
        onPickProduct={handlePickProduct}
        wishlistCount={wishlist.count}
        onOpenWishlist={() => setWishlistOpen(true)}
        cartCount={cart.count}
        onOpenCart={() => setCartOpen(true)}
        authEnabled={AUTH_ENABLED}
        onLogin={() => setLoginNotice(true)}
      />

      <BreadcrumbBar />

      {children({
        catalog,
        cart,
        wishlist: { ...wishlist, toggle: toggleWishlist },
        query,
        setQuery,
        onAdd: handleAdd,
        onQuickView: handlePickProduct,
      })}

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

export default SiteShell;
