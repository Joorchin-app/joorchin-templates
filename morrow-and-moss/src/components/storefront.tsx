import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Camera,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { getProduct, type Product } from "@/lib/catalog";
import { Link, useRoute } from "@/lib/router";
import { LanguageSwitcher, useLanguage } from "@/components/language-provider";
import { subscribeToNewsletter, type NewsletterResult } from "@/lib/newsletter";

type CartItem = { id: string; option: string; quantity: number };
type CartContextValue = {
  items: CartItem[];
  addItem: (id: string, option: string, quantity?: number) => void;
  updateQuantity: (id: string, option: string, quantity: number) => void;
  removeItem: (id: string, option: string) => void;
  openCart: () => void;
  count: number;
  subtotal: number;
};
const CartContext = createContext<CartContextValue | null>(null);
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("Cart provider missing");
  return context;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(
        localStorage.getItem("morrow-moss-cart") ?? "[]",
      );
      if (Array.isArray(stored))
        setItems(
          stored.filter((item): item is CartItem => {
            if (
              !item ||
              typeof item.id !== "string" ||
              typeof item.option !== "string" ||
              !Number.isInteger(item.quantity) ||
              item.quantity < 1 ||
              item.quantity > 99
            )
              return false;
            return getProduct(item.id)?.options.includes(item.option) ?? false;
          }),
        );
    } catch {
      /* A fresh cart is safe if storage is unavailable. */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("morrow-moss-cart", JSON.stringify(items));
      } catch {
        /* Cart remains usable without storage. */
      }
    }
  }, [items, ready]);
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);
  const addItem = (id: string, option: string, quantity = 1) => {
    if (!getProduct(id)?.options.includes(option)) return;
    setItems((previous) => {
      const found = previous.find((item) => item.id === id && item.option === option);
      const amount = Math.max(1, Math.min(99, Math.floor(quantity)));
      return found
        ? previous.map((item) =>
            item === found ? { ...item, quantity: Math.min(99, item.quantity + amount) } : item,
          )
        : [...previous, { id, option, quantity: amount }];
    });
    setCartOpen(true);
  };
  const updateQuantity = (id: string, option: string, quantity: number) =>
    setItems((previous) =>
      previous
        .map((item) =>
          item.id === id && item.option === option
            ? { ...item, quantity: Math.min(99, quantity) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  const removeItem = (id: string, option: string) =>
    setItems((previous) =>
      previous.filter((item) => !(item.id === id && item.option === option)),
    );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + (getProduct(item.id)?.price ?? 0) * item.quantity,
    0,
  );
  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        openCart: () => setCartOpen(true),
        count,
        subtotal,
      }}
    >
      <Header />
      <div className="site-content">{children}</div>
      <Footer />
      <CartDrawer open={cartOpen} close={() => setCartOpen(false)} />
    </CartContext.Provider>
  );
}

function Wordmark({ footer = false }: { footer?: boolean }) {
  const { t } = useLanguage();
  return (
    <Link
      href="/"
      dir="ltr"
      className={`wordmark${footer ? " footer-logo" : ""}`}
      aria-label={t("brandHome")}
    >
      morrow <span>&</span> moss<span className="wordmark-dot">.</span>
    </Link>
  );
}

function Header() {
  const { count, openCart } = useCart();
  const { t, price, number } = useLanguage();
  const route = useRoute();
  const pathname = route.path;
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [mobileOpen]);
  return (
    <>
      <div className="announcement">
        {t("announcement")} <span className="announcement-divider">✳</span>{" "}
        {t("freeShipping", { amount: price(150).replace(/\.00$/, "") })}{" "}
        <ArrowRight size={13} strokeWidth={1.5} />
      </div>
      <header className="site-header">
        <div className="header-inner container-wide">
          <button
            className="icon-button mobile-menu-button"
            aria-label={t("openMenu")}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={23} strokeWidth={1.5} />
          </button>
          <nav className="desktop-nav" aria-label={t("mainNav")}>
            <Link className={pathname === "/shop" ? "active" : ""} href="/shop">
              {t("shopAll")}
            </Link>
            <Link href="/shop?category=Ceramics">{t("ceramics")}</Link>
            <Link href="/shop?category=Textiles">{t("textiles")}</Link>
            <Link href="/#our-story">{t("ourStory")}</Link>
          </nav>
          <Wordmark />
          <div className="header-actions">
            <LanguageSwitcher />
            <Link
              className="icon-button header-search"
              href="/shop"
              aria-label={t("searchProducts")}
            >
              <Search size={21} strokeWidth={1.5} />
            </Link>
            <button
              className="icon-button cart-trigger"
              onClick={openCart}
              aria-label={t("openCart", { count: number(count) })}
            >
              <ShoppingBag size={21} strokeWidth={1.5} />
              <span className="cart-count">{number(count)}</span>
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && (
        <div className="mobile-nav-overlay" onClick={() => setMobileOpen(false)}>
          <nav
            className="mobile-nav"
            aria-label={t("mobileNav")}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mobile-nav-top">
              <Wordmark />
              <button
                className="icon-button"
                onClick={() => setMobileOpen(false)}
                aria-label={t("closeMenu")}
              >
                <X size={24} />
              </button>
            </div>
            <div className="mobile-language">
              <span>{t("language")}</span>
              <LanguageSwitcher />
            </div>
            {[
              ["/shop", "shopAll"],
              ["/shop?category=Ceramics", "ceramics"],
              ["/shop?category=Textiles", "textiles"],
              ["/shop?category=Living", "living"],
              ["/shop?category=Candles", "candles"],
              ["/#our-story", "ourStory"],
            ].map(([href, key]) => (
              <Link
                key={key}
                href={href}
                onClick={() => setMobileOpen(false)}
              >
                {t(key as "shopAll")} <ArrowRight size={18} />
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { t, price, categoryName, localizeProduct } = useLanguage();
  const localized = localizeProduct(product);
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link
          href={`/product/${product.id}`}
          aria-label={t("viewProduct", { name: localized.name })}
        >
          <img src={product.image} alt={localized.name} loading="lazy" />
        </Link>
        {product.badge && (
          <span className="product-badge">
            {t(product.badge === "New" ? "new" : "bestseller")}
          </span>
        )}
        <button
          className="quick-add"
          onClick={() => addItem(product.id, product.options[0])}
          aria-label={t("addProduct", { name: localized.name })}
        >
          <Plus size={18} strokeWidth={1.7} />
          <span>{t("addToCart")}</span>
        </button>
      </div>
      <div className="product-info">
        <div>
          <p className="product-category">{categoryName(product.category)}</p>
          <Link href={`/product/${product.id}`} className="product-name">
            {localized.name}
          </Link>
        </div>
        <bdi className="product-price">{price(product.price)}</bdi>
      </div>
    </article>
  );
}

function CartDrawer({ open, close }: { open: boolean; close: () => void }) {
  const { items, updateQuantity, removeItem, subtotal, count } = useCart();
  const { t, price, number, optionName, localizeProduct } = useLanguage();
  const drawer = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    drawer.current?.querySelector<HTMLButtonElement>("button")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const elements = drawer.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      );
      if (!elements?.length) return;
      const first = elements[0],
        last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, close]);
  if (!open) return null;
  return (
    <div className="drawer-backdrop" onMouseDown={close}>
      <aside
        ref={drawer}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t("shoppingCart")}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="drawer-top">
          <div>
            <span className="eyebrow">{t("selections")}</span>
            <h2>
              {t("yourCart")} <span>({number(count)})</span>
            </h2>
          </div>
          <button
            className="icon-button"
            onClick={close}
            aria-label={t("closeCart")}
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>
        {items.length ? (
          <>
            <div className="drawer-items">
              {items.map((item) => {
                const product = getProduct(item.id);
                if (!product) return null;
                const localized = localizeProduct(product);
                return (
                  <div className="drawer-item" key={`${item.id}-${item.option}`}>
                    <Link
                      href={`/product/${item.id}`}
                      onClick={close}
                      className="drawer-item-image"
                    >
                      <img src={product.image} alt={localized.name} />
                    </Link>
                    <div className="drawer-item-details">
                      <Link
                        href={`/product/${item.id}`}
                        onClick={close}
                        className="drawer-item-name"
                      >
                        {localized.name}
                      </Link>
                      <p>{optionName(item.option)}</p>
                      <strong>
                        <bdi>{price(product.price)}</bdi>
                      </strong>
                      <div className="drawer-item-bottom">
                        <div className="quantity-control">
                          <button
                            aria-label={t("decreaseProduct", { name: localized.name })}
                            onClick={() =>
                              updateQuantity(item.id, item.option, item.quantity - 1)
                            }
                          >
                            <Minus size={13} />
                          </button>
                          <span>{number(item.quantity)}</span>
                          <button
                            disabled={item.quantity >= 99}
                            aria-label={t("increaseProduct", { name: localized.name })}
                            onClick={() =>
                              updateQuantity(item.id, item.option, item.quantity + 1)
                            }
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          className="remove-button"
                          aria-label={t("removeProduct", { name: localized.name })}
                          onClick={() => removeItem(item.id, item.option)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="drawer-footer">
              <div className="drawer-subtotal">
                <span>{t("subtotal")}</span>
                <strong>
                  <bdi>{price(subtotal)}</bdi>
                </strong>
              </div>
              <p className="shipping-note">
                {subtotal >= 150
                  ? t("qualifiesShipping")
                  : t("remainingShipping", { amount: price(150 - subtotal) })}
              </p>
              <div className="shipping-progress">
                <span
                  style={{ width: `${Math.min(100, (subtotal / 150) * 100)}%` }}
                />
              </div>
              <Link
                href="/checkout"
                onClick={close}
                className="button button-dark drawer-checkout"
              >
                {t("continueCheckout")} <ArrowRight size={17} />
              </Link>
              <p className="drawer-disclaimer">{t("checkoutDisclaimer")}</p>
              <button className="continue-link" onClick={close}>
                {t("continueShopping")}
              </button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <ShoppingBag size={42} strokeWidth={1} />
            <h3>{t("cartWaiting")}</h3>
            <p>{t("emptyCartBody")}</p>
            <Link
              href="/shop"
              className="button button-dark"
              onClick={close}
            >
              {t("exploreShop")} <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}

function Footer() {
  const { t, locale, number } = useLanguage();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<NewsletterResult | null>(null);
  const [loading, setLoading] = useState(false);
  async function subscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    const result = await subscribeToNewsletter(email.trim(), locale);
    setStatus(result);
    setLoading(false);
    if (result === "success") setEmail("");
  }
  return (
    <footer className="footer">
      <div className="footer-main container-wide">
        <div className="footer-brand">
          <Wordmark footer />
          <p>{t("footerTagline")}</p>
          <a
            className="social-link"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Camera size={18} />
          </a>
        </div>
        <div className="footer-links">
          <div>
            <h4>{t("explore")}</h4>
            <Link href="/shop">{t("shopAll")}</Link>
            <Link href="/shop?category=Ceramics">{t("ceramics")}</Link>
            <Link href="/shop?category=Textiles">{t("textiles")}</Link>
            <Link href="/shop?category=Living">{t("living")}</Link>
            <Link href="/shop?category=Candles">{t("candles")}</Link>
          </div>
          <div>
            <h4>{t("help")}</h4>
            <Link href="/shipping">{t("shippingReturns")}</Link>
            <Link href="/contact">{t("contactUs")}</Link>
            <Link href="/faq">{t("faqs")}</Link>
            <Link href="/#our-story">{t("ourStory")}</Link>
          </div>
        </div>
        <div className="footer-newsletter">
          <h3>{t("newsletterTitle")}</h3>
          <p>{t("newsletterBody")}</p>
          <form onSubmit={subscribe} noValidate>
            <input
              type="email"
              dir="auto"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t("emailPlaceholder")}
              maxLength={254}
              required
              aria-label={t("emailLabel")}
              aria-invalid={status === "invalid"}
            />
            <button type="submit" disabled={loading} aria-label={t("subscribe")}>
              {loading ? "…" : <ArrowRight size={20} />}
            </button>
          </form>
          <p
            className="newsletter-status"
            role="status"
            aria-live="polite"
          >
            {loading
              ? t("subscribing")
              : status
                ? t(
                    status === "success"
                      ? "subscribed"
                      : status === "invalid"
                        ? "invalidEmail"
                        : status === "unavailable"
                          ? "newsletterUnavailable"
                          : "subscribeError",
                  )
                : ""}
          </p>
        </div>
      </div>
      <div className="footer-bottom container-wide">
        <span>
          © {number(new Date().getFullYear(), { useGrouping: false })} {t("brand")}.{" "}
          {t("madeForLiving")}
        </span>
        <span>{t("thoughtfullyAlways")}</span>
      </div>
    </footer>
  );
}
