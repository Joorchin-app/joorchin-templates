/**
 * Terra & Thread demo cart.
 *
 * The platform ecommerce plugin is disabled in this generated snapshot
 * (plugins.js is platform-managed), and the demo has no backend writes, so the
 * bag is a plain client-side store persisted to localStorage. If the owner
 * enables the real ecommerce plugin later, these pages can migrate to the
 * platform cart context — the surface (items, count, subtotal) maps 1:1.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productById } from "@/data/catalog";

const CART_KEY = "tt-cart-v1";
const MAX_QTY = 9;
const CartContext = createContext(null);

function readStoredItems() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((i) => i && typeof i.id === "string" && typeof i.size === "string" && typeof i.color === "string")
      .map((i) => ({ id: i.id, size: i.size, color: i.color, qty: Math.min(MAX_QTY, Math.max(1, Number(i.qty) || 1)) }));
  } catch {
    return [];
  }
}

export function StoreCartProvider({ children }) {
  const [items, setItems] = useState(readStoredItems);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      /* sandboxed storage — keep in memory */
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const notify = useCallback((message) => setToast(message), []);
  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const add = useCallback((id, size, color, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id && i.size === size && i.color === color);
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i,
        );
      }
      return [...prev, { id, size, color, qty: Math.min(MAX_QTY, Math.max(1, qty)) }];
    });
  }, []);

  const setQty = useCallback((index, qty) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((_, i) => i !== index);
      return prev.map((i, idx) => (idx === index ? { ...i, qty: Math.min(MAX_QTY, qty) } : i));
    });
  }, []);

  const remove = useCallback((index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((n, i) => n + i.qty, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((n, i) => {
      const p = productById(i.id);
      return p ? n + p.price * i.qty : n;
    }, 0),
    [items],
  );

  const value = useMemo(
    () => ({ items, count, subtotal, add, setQty, remove, clear, open, openCart, closeCart, toast, notify }),
    [items, count, subtotal, add, setQty, remove, clear, open, openCart, closeCart, toast, notify],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useStoreCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useStoreCart must be used within <StoreCartProvider>");
  return ctx;
}
