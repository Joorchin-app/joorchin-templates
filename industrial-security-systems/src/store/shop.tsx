import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  qty: number;
  kind: "product" | "package";
  meta?: string;
};

export type Toast = { id: number; message: string; tone: "success" | "info" | "warn" };

type ShopValue = {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalQty: number;
  totalPrice: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toasts: Toast[];
  pushToast: (message: string, tone?: Toast["tone"]) => void;
  dismissToast: (id: number) => void;
};

const ShopContext = createContext<ShopValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: Toast["tone"] = "success") => {
      const id = ++toastId.current;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast],
  );

  const addToCart = useCallback<ShopValue["addToCart"]>((item, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) => (entry.id === item.id ? { ...entry, qty: entry.qty + qty } : entry));
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const setQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) => (entry.id === id ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0),
    );
  }, []);

  const removeItem = useCallback((id: string) => setCart((prev) => prev.filter((entry) => entry.id !== id)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const totalQty = useMemo(() => cart.reduce((acc, item) => acc + item.qty, 0), [cart]);
  const totalPrice = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.qty, 0), [cart]);

  // lock body scroll while the cart drawer is open
  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const value = useMemo<ShopValue>(
    () => ({
      cart,
      addToCart,
      setQty,
      removeItem,
      clearCart,
      totalQty,
      totalPrice,
      cartOpen,
      setCartOpen,
      toasts,
      pushToast,
      dismissToast,
    }),
    [cart, addToCart, setQty, removeItem, clearCart, totalQty, totalPrice, cartOpen, toasts, pushToast, dismissToast],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
