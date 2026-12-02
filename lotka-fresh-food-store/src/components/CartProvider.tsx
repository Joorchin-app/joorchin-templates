"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBasket, Trash2, X } from "lucide-react";
import { faNum, img, toman } from "@/lib/format";
import Link from "next/link";

export type CartLine = {
  key: string;
  slug: string;
  nameFa: string;
  variant: string;
  unitPrice: number;
  qty: number;
  image: string | null;
  unit: string;
};

type CartCtx = {
  lines: CartLine[];
  add: (line: Omit<CartLine, "qty"> & { qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  lastAdded: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const STORAGE = "lotka_cart_v2";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* نادیده بگیر */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE, JSON.stringify(lines));
    } catch {
      /* نادیده بگیر */
    }
  }, [lines, hydrated]);

  const add = useCallback((line: Omit<CartLine, "qty"> & { qty?: number }) => {
    const qty = line.qty ?? 1;
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.key === line.key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(99, next[idx].qty + qty) };
        return next;
      }
      return [...prev, { ...line, qty }];
    });
    setLastAdded(line.key);
    setOpen(true);
    window.setTimeout(() => setLastAdded(null), 1400);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: Math.min(99, Math.max(0, qty)) } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
    return {
      lines,
      add,
      setQty,
      remove,
      clear,
      count,
      subtotal,
      open,
      setOpen,
      lastAdded,
    };
  }, [lines, add, setQty, remove, clear, open, lastAdded]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

export function useCart(): CartCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, count, subtotal } = useCart();
  const shipping = subtotal >= 2000000 || subtotal === 0 ? 0 : 89000;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-pine-900/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="paper-grain fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-r-2 border-pine bg-kraft"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            role="dialog"
            aria-label="سبد خرید"
          >
            <header className="flex items-center justify-between border-b-2 border-pine bg-pine px-5 py-4 text-kraft">
              <h2 className="flex items-center gap-2 text-xl">
                <ShoppingBasket size={19} />
                سبد خرید
                <span className="stamp stamp-dashed !text-kraft/85">
                  {faNum(count)} قلم
                </span>
              </h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="بستن سبد"
                className="rounded-sm p-1 hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <div className="stamp stamp-dashed text-sage">سبد خالی است</div>
                  <p className="max-w-[16rem] text-sm text-ink/70">
                    هنوز چیزی از پیشخوان برنداشته‌اید. ماهی صید امروز منتظر شماست.
                  </p>
                  <Link href="/products" className="btn btn-fire" onClick={() => setOpen(false)}>
                    رفتن به پیشخوان
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {lines.map((l) => (
                    <motion.li
                      key={l.key}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="card-counter flex gap-3 p-3"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden border border-pine/30 bg-kraft-2">
                        {l.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={img(l.image)}
                            alt={l.nameFa}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold">{l.nameFa}</p>
                        <p className="mt-0.5 text-xs text-ink/60">
                          {l.variant} · {toman(l.unitPrice)}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center gap-1 border border-pine/40 bg-kraft">
                            <button
                              aria-label="کم کردن"
                              onClick={() => setQty(l.key, l.qty - 1)}
                              className="px-2 py-1 hover:bg-pine hover:text-kraft"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-7 text-center text-sm font-bold">
                              {faNum(l.qty)}
                            </span>
                            <button
                              aria-label="زیاد کردن"
                              onClick={() => setQty(l.key, l.qty + 1)}
                              className="px-2 py-1 hover:bg-pine hover:text-kraft"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-persimmon-600">
                            {faNum(l.qty * l.unitPrice)}
                          </span>
                        </div>
                      </div>
                      <button
                        aria-label="حذف"
                        onClick={() => remove(l.key)}
                        className="self-start text-ink/40 hover:text-persimmon"
                      >
                        <Trash2 size={15} />
                      </button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <footer className="border-t-2 border-pine bg-kraft-2 px-5 py-4">
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt>جمع کالاها</dt>
                    <dd className="font-bold">{toman(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>هزینهٔ ارسال</dt>
                    <dd className="font-bold">
                      {shipping === 0 ? "رایگان" : toman(shipping)}
                    </dd>
                  </div>
                  <div className="hairline my-2" />
                  <div className="flex items-baseline justify-between text-base">
                    <dt className="font-bold">مبلغ قابل پرداخت</dt>
                    <dd className="font-black text-persimmon-600">
                      {toman(subtotal + shipping)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-3 flex gap-2">
                  <Link
                    href="/checkout"
                    onClick={() => setOpen(false)}
                    className="btn btn-fire flex-1"
                  >
                    تسویهٔ سفارش
                  </Link>
                  <button className="btn btn-ghost" onClick={() => setOpen(false)}>
                    ادامهٔ خرید
                  </button>
                </div>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
