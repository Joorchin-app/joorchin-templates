"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import CartDrawer from "@/components/cart-drawer";

export type CartLine = {
  id: number;
  partId: number;
  quantity: number;
  slug: string;
  name: string;
  sku: string;
  subtitle: string;
  priceCents: number;
  compareAtCents: number | null;
  stock: number;
  imageUrl: string;
  categoryName: string;
  brandName: string;
  lineTotalCents: number;
};

type CartResponse = {
  items: CartLine[];
  count: number;
  subtotalCents: number;
};

type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotalCents: number;
  ready: boolean;
  pending: string | null;
  drawerOpen: boolean;
  toast: string | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (partId: number, quantity?: number, label?: string) => Promise<boolean>;
  setQuantity: (partId: number, quantity: number) => Promise<void>;
  removeItem: (partId: number) => Promise<void>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [subtotalCents, setSubtotalCents] = useState(0);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const apply = useCallback((data: CartResponse) => {
    setItems(data.items ?? []);
    setSubtotalCents(data.subtotalCents ?? 0);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/cart")
      .then((response) => response.json())
      .then((data) => {
        if (active) {
          apply(data);
          setReady(true);
        }
      })
      .catch(() => setReady(true));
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
    async (init: RequestInit & { url?: string }) => {
      const { url = "/api/cart", ...rest } = init;
      setPending(url);
      try {
        const response = await fetch(url, rest);
        const data = (await response.json()) as CartResponse;
        if (response.ok) apply(data);
        return response.ok;
      } catch {
        return false;
      } finally {
        setPending(null);
      }
    },
    [apply],
  );

  const addItem = useCallback(
    async (partId: number, quantity = 1, label?: string) => {
      const ok = await request({
        url: "/api/cart",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partId, quantity }),
      });
      if (ok) {
        setToast(label ? `${label} به سبد اضافه شد` : "به سبد اضافه شد");
        setDrawerOpen(true);
      } else {
        setToast("افزودن این قطعه ممکن نشد — دوباره تلاش کنید");
      }
      return ok;
    },
    [request],
  );

  const setQuantity = useCallback(
    async (partId: number, quantity: number) => {
      await request({
        url: "/api/cart",
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ partId, quantity }),
      });
    },
    [request],
  );

  const removeItem = useCallback(
    async (partId: number) => {
      await request({ url: `/api/cart?partId=${partId}`, method: "DELETE" });
    },
    [request],
  );

  const clearCart = useCallback(async () => {
    await request({ url: "/api/cart?all=1", method: "DELETE" });
  }, [request]);

  const value = useMemo<CartContextValue>(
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
      clearCart,
    }),
    [items, subtotalCents, ready, pending, drawerOpen, toast, addItem, setQuantity, removeItem, clearCart],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2">
          <div className="animate-fade-up mono flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink shadow-2xl">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {toast}
          </div>
        </div>
      ) : null}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

export function CartBadge() {
  const { count, openDrawer } = useCart();
  return (
    <button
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
      {count > 0 ? (
        <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
          {count}
        </span>
      ) : null}
    </button>
  );
}

export function MiniCartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" className="link-quiet hidden text-sm sm:block">
      Cart ({count})
    </Link>
  );
}
