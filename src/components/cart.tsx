"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag, Check } from "lucide-react";
import { money } from "@/lib/catalog";

export type CartLine = {
  slug: string;
  name: string;
  price: number;
  unit?: string | null;
  qty: number;
};

type CartCtx = {
  lines: CartLine[];
  open: boolean;
  count: number;
  subtotal: number;
  setOpen: (v: boolean) => void;
  add: (l: Omit<CartLine, "qty">) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "cwk-cart-v1";

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const add = useCallback((l: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      const found = prev.find((p) => p.slug === l.slug);
      if (found) {
        return prev.map((p) =>
          p.slug === l.slug ? { ...p, qty: Math.min(99, p.qty + 1) } : p,
        );
      }
      return [...prev, { ...l, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((p) => p.slug !== slug)
        : prev.map((p) => (p.slug === slug ? { ...p, qty } : p)),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((p) => p.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    return {
      lines,
      open,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    };
  }, [lines, open, add, setQty, remove, clear]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

function CartDrawer() {
  const { lines, open, setOpen, setQty, remove, subtotal, clear } = useCart();
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [ref, setRef] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const shipping = subtotal > 0 && subtotal < 60 ? 8 : 0;

  useEffect(() => {
    if (open && lines.length === 0 && step === "checkout") setStep("cart");
  }, [open, lines.length, step]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          customerName: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone") || "",
          city: fd.get("city") || "",
          fulfilment: fd.get("fulfilment"),
          items: lines.map((l) => ({
            slug: l.slug,
            name: l.name,
            qty: l.qty,
            price: l.price,
          })),
          subtotal,
          shipping,
          total: subtotal + shipping,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "سفارش ثبت نشد");
      setRef(data.ref);
      setStep("done");
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : "مشکلی پیش آمد");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.button
            aria-label="بستن سبد"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 w-full cursor-default bg-roast/50 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
            className="absolute top-0 left-0 flex h-full w-full max-w-[460px] flex-col border-r border-ink/15 bg-paper shadow-[30px_0_60px_rgba(27,18,12,0.25)]"
          >
            <header className="flex items-center justify-between border-b border-ink/15 px-6 py-5">
              <div>
                <p className="eyebrow text-crema">
                  {step === "done" ? "سفارش ثبت شد" : "سفارش شما"}
                </p>
                <p className="font-display text-2xl">
                  {step === "done" ? "سپاس" : "سبد خرید"}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 transition hover:bg-ink hover:text-paper"
                aria-label="بستن"
              >
                <X size={16} />
              </button>
            </header>

            {step === "done" ? (
              <div className="flex flex-1 flex-col justify-center px-8 text-center">
                <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-crema text-paper">
                  <Check size={26} />
                </div>
                <h3 className="font-display text-3xl">برشته شد، در راه است</h3>
                <p className="mt-3 text-sm text-ink/70">
                  سفارش <span className="num font-mono text-crema">{ref}</span>{" "}
                  ثبت شد. ایمیل تأیید در راه است — دانه حداکثر ۴۸ ساعت بعد از
                  برشته و دستگاه طی ۳ روز کاری ارسال می‌شود.
                </p>
                <button
                  onClick={() => {
                    setStep("cart");
                    setOpen(false);
                  }}
                  className="mt-8 bg-ink px-6 py-3 text-sm font-medium text-paper transition hover:bg-crema"
                >
                  ادامه خرید
                </button>
              </div>
            ) : lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
                <ShoppingBag size={26} className="text-ink/40" />
                <p className="font-display text-2xl">هنوز چیزی در سبد نیست</p>
                <p className="text-sm text-ink/60">
                  با کیرینیاگا شروع کنید، یا دستگاه بارتان را انتخاب کنید.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-3 border border-ink/25 px-5 py-2 text-sm transition hover:bg-ink hover:text-paper"
                >
                  بازگشت به فروشگاه
                </button>
              </div>
            ) : step === "cart" ? (
              <>
                <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
                  {lines.map((l) => (
                    <li key={l.slug} className="flex gap-4 py-5">
                      <div className="flex-1">
                        <p className="font-display text-lg leading-tight">
                          {l.name}
                        </p>
                        <p className="mt-1 num text-[11px] font-medium text-ink/55">
                          {l.unit}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center border border-ink/25">
                            <button
                              onClick={() => setQty(l.slug, l.qty - 1)}
                              className="grid h-7 w-7 place-items-center transition hover:bg-ink hover:text-paper"
                              aria-label={`کم کردن ${l.name}`}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="num w-7 text-center text-sm">
                              {l.qty}
                            </span>
                            <button
                              onClick={() => setQty(l.slug, l.qty + 1)}
                              className="grid h-7 w-7 place-items-center transition hover:bg-ink hover:text-paper"
                              aria-label={`زیاد کردن ${l.name}`}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => remove(l.slug)}
                            className="text-[11px] text-ink/50 underline-offset-4 transition hover:text-crema hover:underline"
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                      <p className="num text-end font-mono text-sm">
                        {money(l.price * l.qty)}
                      </p>
                    </li>
                  ))}
                </ul>
                <footer className="border-t border-ink/15 px-6 py-5">
                  <div className="num flex justify-between text-sm">
                    <span className="text-ink/60">جمع کالاها</span>
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="num mt-1 flex justify-between text-sm">
                    <span className="text-ink/60">ارسال</span>
                    <span>{shipping === 0 ? "رایگان" : money(shipping)}</span>
                  </div>
                  <div className="mt-3 flex justify-between border-t border-ink/15 pt-3 font-display text-xl">
                    <span>مبلغ قابل پرداخت</span>
                    <span className="num">{money(subtotal + shipping)}</span>
                  </div>
                  <button
                    onClick={() => setStep("checkout")}
                    className="mt-4 w-full bg-ink py-3.5 text-sm font-medium text-paper transition hover:bg-crema"
                  >
                    تسویه حساب
                  </button>
                </footer>
              </>
            ) : (
              <form onSubmit={submit} className="flex-1 overflow-y-auto px-6 py-6">
                <div className="space-y-4">
                  <Field label="نام و نام خانوادگی" name="name" required />
                  <Field label="ایمیل" name="email" type="email" required />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="تلفن" name="phone" />
                    <Field label="شهر" name="city" />
                  </div>
                  <div>
                    <label className="eyebrow text-ink/60">نحوه تحویل</label>
                    <select
                      name="fulfilment"
                      defaultValue="delivery"
                      className="mt-2 w-full border border-ink/25 bg-transparent px-3 py-2.5 text-sm"
                    >
                      <option value="delivery">ارسال به آدرس</option>
                      <option value="pickup">دریافت از کارخانه</option>
                      <option value="install">نصب و راه‌اندازی دستگاه</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6 border-t border-ink/15 pt-4">
                  <div className="num flex justify-between text-sm">
                    <span className="text-ink/60">جمع کالاها</span>
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="num mt-1 flex justify-between text-sm">
                    <span className="text-ink/60">ارسال</span>
                    <span>{shipping === 0 ? "رایگان" : money(shipping)}</span>
                  </div>
                  <div className="mt-3 flex justify-between font-display text-xl">
                    <span>مبلغ قابل پرداخت</span>
                    <span className="num">{money(subtotal + shipping)}</span>
                  </div>
                </div>
                {error && (
                  <p className="mt-4 border border-crema/40 bg-crema/10 px-3 py-2 text-sm text-crema">
                    {error}
                  </p>
                )}
                <button
                  disabled={busy}
                  className="mt-5 w-full bg-crema py-3.5 text-sm font-medium text-paper transition hover:bg-ink disabled:opacity-50"
                >
                  {busy ? "در حال ثبت…" : "ثبت سفارش"}
                </button>
                <button
                  type="button"
                  onClick={() => setStep("cart")}
                  className="mt-3 w-full text-center text-xs text-ink/60 underline-offset-4 hover:underline"
                >
                  بازگشت به سبد
                </button>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="eyebrow text-ink/60" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full border-b border-ink/25 bg-transparent py-2 text-sm outline-none transition focus:border-crema"
      />
    </div>
  );
}
