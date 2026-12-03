import { Link } from "@/site/lib/router";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import CartDrawer from "@/site/components/cart-drawer";
import { cartAdd, cartDelete, cartGet, cartPatch } from "@/site/lib/api";
const CartContext = createContext(null);
function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [subtotalCents, setSubtotalCents] = useState(0);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const apply = useCallback((data) => {
    setItems(data.items ?? []);
    setSubtotalCents(data.subtotalCents ?? 0);
  }, []);
  useEffect(() => {
    let active = true;
    try {
      apply(cartGet());
      if (active) setReady(true);
    } catch {
      if (active) setReady(true);
    }
    return () => {
      active = false;
    };
  }, [apply]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);
  const request = useCallback(
    async (fn) => {
      setPending("cart");
      try {
        const data = fn();
        apply(data);
        return true;
      } catch {
        return false;
      } finally {
        setPending(null);
      }
    },
    [apply]
  );
  const addItem = useCallback(
    async (partId, quantity = 1, label) => {
      const ok = await request(() => cartAdd(partId, quantity));
      if (ok) {
        setToast(label ? `${label} \u0628\u0647 \u0633\u0628\u062F \u0627\u0636\u0627\u0641\u0647 \u0634\u062F` : "\u0628\u0647 \u0633\u0628\u062F \u0627\u0636\u0627\u0641\u0647 \u0634\u062F");
        setDrawerOpen(true);
      } else {
        setToast("\u0627\u0641\u0632\u0648\u062F\u0646 \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u0645\u0645\u06A9\u0646 \u0646\u0634\u062F \u2014 \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F");
      }
      return ok;
    },
    [request]
  );
  const setQuantity = useCallback(
    async (partId, quantity) => {
      await request(() => cartPatch(partId, quantity));
    },
    [request]
  );
  const removeItem = useCallback(
    async (partId) => {
      await request(() => cartDelete(partId));
    },
    [request]
  );
  const clearCart = useCallback(async () => {
    await request(() => cartDelete(void 0, true));
  }, [request]);
  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      subtotalCents,
      ready,
      pending,
      drawerOpen,
      toast,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      addItem,
      setQuantity,
      removeItem,
      clearCart
    }),
    [items, subtotalCents, ready, pending, drawerOpen, toast, addItem, setQuantity, removeItem, clearCart]
  );
  return <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      {toast ? <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2">
          <div className="animate-fade-up mono flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink shadow-2xl">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {toast}
          </div>
        </div> : null}
    </CartContext.Provider>;
}
function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
function CartBadge() {
  const { count, openDrawer } = useCart();
  return <button
    type="button"
    onClick={openDrawer}
    aria-label="باز کردن سبد خرید"
    className="relative flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10 transition hover:bg-surface-3"
  >
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-zinc-200">
        <path
    d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.55L21 8H6"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
        <circle cx="10" cy="20" r="1.4" fill="currentColor" />
        <circle cx="18" cy="20" r="1.4" fill="currentColor" />
      </svg>
      {count > 0 ? <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
          {count}
        </span> : null}
    </button>;
}
function MiniCartLink() {
  const { count } = useCart();
  return <Link href="/cart" className="link-quiet hidden text-sm sm:block">
      Cart ({count})
    </Link>;
}
export {
  CartBadge,
  CartProvider,
  MiniCartLink,
  useCart
};
