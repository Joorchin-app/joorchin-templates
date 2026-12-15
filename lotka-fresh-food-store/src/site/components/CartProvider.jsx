import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBasket, Trash2, X } from "lucide-react";
import { Link } from "react-router-dom";
import {
  addToCart as apiAdd,
  clearCart as apiClear,
  getCart,
  removeFromCart as apiRemove,
  setShipping as apiSetShipping,
  updateCartItem as apiUpdate,
} from "@/api/plugins/ecommerce";
import { CartContext, normalizeCartView, cartItemCount, useCart } from "@/lib/cart-context";
import { APP_ID } from "@/api/joorchin";
import { DEFAULT_CURRENCY, formatMoney } from "@/lib/money";
import { imageSource } from "@/site/lib/commerce";
import { SiteLanguageProvider, useSiteLanguage } from "@/site/lib/i18n";
import SiteMetadata from "@/site/components/SiteMetadata";

const EMPTY = {
  items: [],
  subtotal: 0,
  discount: 0,
  tax: 0,
  shippingCost: 0,
  total: 0,
  currency: DEFAULT_CURRENCY,
};

function StoreRuntime({ children }) {
  const parentCart = useContext(CartContext);
  const hasParentCart = Boolean(parentCart);
  const [cart, setCart] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const queue = useRef(Promise.resolve());

  const run = useCallback((operation) => {
    setMutating(true);
    let task;
    task = queue.current
      .catch(() => undefined)
      .then(operation)
      .then((next) => {
        const normalized = normalizeCartView(next || EMPTY, DEFAULT_CURRENCY);
        setCart(normalized);
        setError("");
        return normalized;
      })
      .catch((reason) => {
        setError(reason instanceof Error ? reason.message : "Cart error");
        throw reason;
      })
      .finally(() => {
        if (queue.current === task) setMutating(false);
      });
    queue.current = task;
    return task;
  }, []);

  useEffect(() => {
    if (hasParentCart || !APP_ID) return undefined;
    let alive = true;
    getCart()
      .then((next) => {
        if (alive) {
          setCart(normalizeCartView(next || EMPTY, DEFAULT_CURRENCY));
          setError("");
        }
      })
      .catch((reason) => {
        if (alive) setError(reason instanceof Error ? reason.message : "Cart error");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
  }, [hasParentCart]);

  const add = useCallback((productId, qty = 1, variantId) => {
    const action = parentCart?.add
      ? () => parentCart.add(productId, qty, variantId)
      : () => run(() => apiAdd(productId, qty, variantId));
    return Promise.resolve().then(action).then((next) => {
      setOpen(true);
      return next;
    });
  }, [parentCart, run]);

  const update = useCallback((lineId, qty) => {
    if (Number(qty) <= 0) return parentCart?.remove ? parentCart.remove(lineId) : run(() => apiRemove(lineId));
    return parentCart?.update
      ? parentCart.update(lineId, qty)
      : run(() => apiUpdate(lineId, qty));
  }, [parentCart, run]);

  const remove = useCallback((lineId) => parentCart?.remove
    ? parentCart.remove(lineId)
    : run(() => apiRemove(lineId)), [parentCart, run]);

  const clear = useCallback(() => parentCart?.clear
    ? parentCart.clear()
    : run(() => apiClear()), [parentCart, run]);

  const setShipping = useCallback((methodId, address, options) => parentCart?.setShipping
    ? parentCart.setShipping(methodId, address, options)
    : run(() => apiSetShipping(methodId, address, options)), [parentCart, run]);

  const refresh = useCallback(() => {
    if (parentCart?.refetch) return parentCart.refetch();
    setLoading(true);
    return getCart()
      .then((next) => {
        setCart(normalizeCartView(next || EMPTY, DEFAULT_CURRENCY));
        setError("");
        return next;
      })
      .catch((reason) => {
        setError(reason instanceof Error ? reason.message : "Cart error");
        throw reason;
      })
      .finally(() => setLoading(false));
  }, [parentCart]);

  const source = parentCart || normalizeCartView(cart, DEFAULT_CURRENCY);
  const items = useMemo(() => source.items || [], [source.items]);
  const isLoading = parentCart ? Boolean(parentCart.loading) : APP_ID ? loading : false;
  const value = useMemo(() => ({
    ...source,
    items,
    lines: items,
    count: Number.isFinite(Number(source.count)) ? Number(source.count) : cartItemCount({ items }),
    subtotal: Number(source.subtotal) || 0,
    discount: Number(source.discount) || 0,
    tax: Number(source.tax) || 0,
    shippingCost: Number(source.shippingCost) || 0,
    total: Number(source.total) || 0,
    currency: source.currency || DEFAULT_CURRENCY,
    loading: isLoading,
    mutating: parentCart ? Boolean(parentCart.mutating) : mutating,
    error: parentCart?.error || error,
    unavailable: Boolean(parentCart?.unavailable || !APP_ID),
    add,
    update,
    remove,
    clear,
    setShipping,
    refresh,
    open,
    setOpen,
  }), [source, items, parentCart, isLoading, mutating, error, add, update, remove, clear, setShipping, refresh, open]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function CartProvider({ children }) {
  return (
    <SiteLanguageProvider>
      <SiteMetadata />
      <StoreRuntime>{children}</StoreRuntime>
    </SiteLanguageProvider>
  );
}

function CartDrawer() {
  const cart = useCart();
  const { locale, t } = useSiteLanguage();
  const lines = cart.items || [];
  const isOpen = cart.open;
  const setCartOpen = cart.setOpen;
  const Arrow = locale === "fa" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event) => { if (event.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen, setCartOpen]);

  return isOpen ? (
    <div className="cart-overlay" dir={locale === "fa" ? "rtl" : "ltr"}>
      <button className="cart-scrim" aria-label={t("common.close")} onClick={() => cart.setOpen(false)} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <div className="cart-drawer-head">
          <div>
            <p className="eyebrow-light">LOTKA · THE FRESH COUNTER</p>
            <h2 id="cart-drawer-title">{t("cart.title")}</h2>
          </div>
          <button className="icon-button icon-button-light" aria-label={t("common.close")} onClick={() => cart.setOpen(false)}><X size={19} /></button>
        </div>
        <p className="cart-drawer-count">{cart.count} {t("cart.items")}</p>
        {cart.error ? <p className="inline-alert" role="alert">{t("cart.error")} {cart.error}</p> : null}
        <div className="cart-drawer-lines">
          {cart.loading ? <div className="state-card">{t("cart.loading")}</div> : lines.length ? lines.map((line) => (
            <div className="cart-drawer-line" key={line.lineId || line.productId}>
              <div className="cart-thumb">
                {imageSource(line.image) ? <img src={imageSource(line.image)} alt="" width="96" height="96" /> : <ShoppingBasket size={20} aria-hidden="true" />}
              </div>
              <div className="cart-line-copy">
                <strong>{line.title}</strong>
                {line.sku ? <span className="cart-line-meta">{line.sku}</span> : null}
                <span className="cart-line-price">{formatMoney(line.unitPrice, line.currency || cart.currency)}</span>
                <div className="quantity-control" aria-label={t("cart.items")}>
                  <button aria-label={t("cart.decrease")} disabled={cart.mutating || Number(line.qty) <= 1} onClick={() => cart.update(line.lineId, Number(line.qty) - 1)}><Minus size={14} /></button>
                  <span aria-live="polite">{line.qty}</span>
                  <button aria-label={t("cart.increase")} disabled={cart.mutating || (line.maxQty && Number(line.qty) >= Number(line.maxQty))} onClick={() => cart.update(line.lineId, Number(line.qty) + 1)}><Plus size={14} /></button>
                </div>
              </div>
              <button className="icon-button remove-line" aria-label={t("cart.remove")} disabled={cart.mutating} onClick={() => cart.remove(line.lineId)}><Trash2 size={16} /></button>
            </div>
          )) : (
            <div className="cart-drawer-empty">
              <span className="cart-empty-icon"><ShoppingBasket size={25} /></span>
              <h3>{t("cart.emptyTitle")}</h3>
              <p>{t("cart.emptyBody")}</p>
              <Link to="/products" className="text-link" onClick={() => cart.setOpen(false)}>{t("cart.shop")} <Arrow size={15} /></Link>
            </div>
          )}
        </div>
        <div className="cart-drawer-foot">
          {lines.length ? <>
            <div className="total-row"><span>{t("cart.subtotal")}</span><strong>{formatMoney(cart.subtotal, cart.currency)}</strong></div>
            <p className="muted-note">{t("cart.totalNote")}</p>
            <Link className="button button-fire button-block" to="/checkout" onClick={() => cart.setOpen(false)}>{t("cart.checkout")} <Arrow size={17} /></Link>
            <Link className="button button-outline button-block" to="/cart" onClick={() => cart.setOpen(false)}>{t("cart.viewCart")}</Link>
          </> : <button className="button button-quiet button-block" onClick={() => cart.setOpen(false)}>{t("cart.continue")}</button>}
        </div>
      </aside>
    </div>
  ) : null;
}

export default CartProvider;
