import { createElement, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion as M } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowLeft,
  ArrowRight,
  Truck,
  Wrench,
  Zap,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Lock,
  Printer,
  RefreshCw,
  Headphones,
  MapPin,
} from "lucide-react";
import { ApexLogo } from "@/components/ApexHeader";
import { APP_ID } from "@/api/joorchin";
import { image } from "@/lib/images";
import { APEX_EASE, formatPrice, toPersianDigits } from "@/data/apexData";
import "@/styles/apex.css";

const CART_STORAGE_KEY = "apex_motor_cart_v1";

const INITIAL_CART = [
  {
    id: "p-01",
    title: "فرمان اسپرت D-Cut کربن خشک با نمایشگر LED شیفت‌لایت",
    brand: "Apex Carbon",
    variant: "بافت کربن ۲×۲ • دوخت نارنجی",
    price: 48500000,
    quantity: 1,
    imageKey: "steeringWheel",
  },
  {
    id: "p-03",
    title: "کیت نورپردازی محیطی ۶۴ رنگ هوشمند فیبرنوری کامل",
    brand: "Apex Motor",
    variant: "نصب فابریک سوکت‌به‌سوکت",
    price: 16900000,
    quantity: 1,
    imageKey: "doorAmbient",
  },
];

const DELIVERY_METHODS = [
  {
    id: "express",
    title: "ارسال اکسپرس ۲۴ ساعته",
    subtitle: "پیک اختصاصی تهران / تیپاکس بیمه‌شده شهرستان",
    price: 0,
    badge: "رایگان",
    icon: Zap,
  },
  {
    id: "install",
    title: "نصب حضوری در مرکز مهندسی اپکس موتور",
    subtitle: "تحویل قطعه + رزرو وقت نصب تخصصی در بلوار اندرزگو",
    price: 1500000,
    badge: "پیشنهادی",
    icon: Wrench,
  },
  {
    id: "standard",
    title: "پست پیشتاز ویژه",
    subtitle: "تحویل ۲ تا ۳ روز کاری با بسته‌بندی ضدضربه",
    price: 0,
    badge: "رایگان",
    icon: Truck,
  },
];

const PAYMENT_METHODS = [
  {
    id: "shaparak",
    title: "پرداخت اینترنتی (درگاه امن شاپرک)",
    subtitle: "قابل پرداخت با تمامی کارت‌های عضو شتاب",
  },
  {
    id: "installment",
    title: "پرداخت اقساطی ۴ مرحله‌ای",
    subtitle: "بدون سود برای سفارش‌های بالای ۲۰ میلیون تومان",
  },
];

const STEPS = [
  { id: "cart", label: "سبد خرید" },
  { id: "checkout", label: "اطلاعات ارسال و پرداخت" },
  { id: "result", label: "نتیجه سفارش" },
];

function readStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    const normalized = parsed
      .filter((item) => item && item.id != null && item.title && Number(item.price) >= 0)
      .map((item) => ({
        id: item.id,
        title: item.title,
        brand: item.brand || "Apex Motor",
        variant: item.variant || item.finish || item.category || "نصب فابریک",
        price: Number(item.price) || 0,
        quantity: Math.max(1, Number(item.quantity) || 1),
        imageKey: item.imageKey || "steeringWheel",
      }));
    return normalized.length > 0 ? normalized : null;
  } catch {
    return null;
  }
}

export default function PaymentFlow() {
  const [searchParams] = useSearchParams();
  const initialStepParam = searchParams.get("step");
  const initialStatusParam = searchParams.get("status");
  const configured = Boolean(APP_ID);

  // Flow step: 'cart' | 'checkout' | 'processing' | 'result'
  const [step, setStep] = useState(() =>
    initialStepParam === "checkout" || initialStepParam === "processing" || initialStepParam === "result"
      ? initialStepParam
      : "cart"
  );
  const [paymentStatus, setPaymentStatus] = useState(() =>
    initialStatusParam === "failed" ? "failed" : "success"
  );

  // Cart State — prefer items added in storefront, fall back to sample Apex Motor items
  const [cart, setCart] = useState(() => readStoredCart() || INITIAL_CART);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  // Checkout State
  const [shipping, setShipping] = useState({
    fullName: "علی رضایی",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    city: "تهران",
    postalCode: "۱۹۳۸۷۴۵۱۲۱",
    address: "بلوار اندرزگو، خیابان سلیمی شمالی، پلاک ۱۸، واحد ۴",
    carModel: "BMW M4 2023",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("express");
  const [paymentMethod, setPaymentMethod] = useState("shaparak");

  // Order Result Metadata
  const [orderMeta, setOrderMeta] = useState({
    orderCode: "APX-98421",
    refId: "482910567231",
    date: "۱۴۰۵/۱۰/۰۶",
  });

  // Sync cart changes back to localStorage so the header badge & other pages stay accurate
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [cart]);

  // Cart Actions
  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    setPromoError("");
    const code = promoInput.trim().toUpperCase();
    if (code === "APEX10") {
      setAppliedPromo({ code: "APEX10", percent: 10 });
      setPromoInput("");
    } else {
      setPromoError("کد تخفیف نامعتبر است. (برای تست از APEX10 استفاده کنید)");
    }
  };

  // Price Calculations
  const totals = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discount = appliedPromo
      ? Math.round((subtotal * appliedPromo.percent) / 100)
      : 0;
    const deliveryCost =
      DELIVERY_METHODS.find((m) => m.id === deliveryMethod)?.price || 0;
    const finalTotal = Math.max(0, subtotal - discount + deliveryCost);

    return { subtotal, discount, deliveryCost, finalTotal };
  }, [cart, appliedPromo, deliveryMethod]);

  const selectedDelivery = useMemo(
    () => DELIVERY_METHODS.find((m) => m.id === deliveryMethod) || DELIVERY_METHODS[0],
    [deliveryMethod]
  );

  const handleProceedToGateway = (e) => {
    e.preventDefault();
    setStep("processing");
  };

  const completeSimulatedPayment = (status) => {
    setPaymentStatus(status);
    setOrderMeta({
      orderCode: "APX-" + Math.floor(10000 + Math.random() * 89999),
      refId: String(Math.floor(100000000000 + Math.random() * 899999999999)),
      date: "۱۴۰۵/۱۰/۰۶",
    });
    setStep("result");
  };

  const currentStepIndex =
    step === "cart" ? 0 : step === "checkout" || step === "processing" ? 1 : 2;

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="apex-app min-h-screen bg-[#070709] text-white selection:bg-[#FF5A1F]/30 pb-20"
        style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
      >
        {/* TOP HEADER + PROGRESS STEPPER */}
        <header className="border-b border-white/[0.07] bg-[#070709]/90 backdrop-blur-xl sticky top-0 z-30 print:hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <ApexLogo />
              <div className="leading-tight hidden sm:block">
                <div className="text-sm font-extrabold text-white">اپکس موتور</div>
                <div className="text-[10px] tracking-[0.2em] text-[#FF5A1F] font-semibold">
                  APEX MOTOR
                </div>
              </div>
            </Link>

            {/* Stepper */}
            <div className="flex items-center gap-2 sm:gap-4" aria-label="مراحل خرید">
              {STEPS.map((s, idx) => {
                const isCompleted = idx < currentStepIndex;
                const isActive = idx === currentStepIndex;
                return (
                  <div key={s.id} className="flex items-center gap-2 sm:gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-[#FF5A1F] text-white shadow-[0_0_16px_rgba(255,90,31,0.5)]"
                            : isCompleted
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                            : "bg-white/[0.06] text-zinc-500 border border-white/10"
                        }`}
                      >
                        {isCompleted ? "✓" : toPersianDigits(idx + 1)}
                      </span>
                      <span
                        className={`text-xs font-semibold hidden md:inline ${
                          isActive
                            ? "text-white"
                            : isCompleted
                            ? "text-zinc-300"
                            : "text-zinc-500"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    {idx < STEPS.length - 1 && (
                      <div
                        className={`w-6 sm:w-12 h-[2px] rounded-full ${
                          isCompleted ? "bg-emerald-500/50" : "bg-white/10"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-zinc-400 shrink-0">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">پرداخت امن SSL</span>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-10">
          <AnimatePresence mode="wait">
            {/* ==========================================
                STEP 1: CART PAGE
            ========================================== */}
            {step === "cart" && (
              <M.div
                key="cart"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: APEX_EASE }}
              >
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-white">
                      سبد خرید شما
                    </h1>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                      {toPersianDigits(cart.length)} کالا در سبد خرید انتخاب شده است
                    </p>
                  </div>
                  <Link
                    to="/products"
                    className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
                  >
                    ادامه خرید
                  </Link>
                </div>

                {cart.length === 0 ? (
                  <div className="py-20 text-center rounded-3xl bg-[#111114] border border-white/[0.08]">
                    <ShoppingBag className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                    <h2 className="text-lg font-bold text-white mb-2">
                      سبد خرید شما خالی است
                    </h2>
                    <p className="text-sm text-zinc-400 mb-6">
                      برای مشاهده قطعات پرفورمنس و کابین وارد فروشگاه شوید.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCart(INITIAL_CART)}
                        className="px-6 py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        بازگردانی کالاهای نمونه
                      </button>
                      <Link
                        to="/products"
                        className="px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white text-xs font-semibold transition-colors"
                      >
                        مشاهده فروشگاه
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Cart Items List */}
                    <div className="lg:col-span-8 space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 sm:p-5 rounded-3xl bg-[#111114] border border-white/[0.08] flex flex-col sm:flex-row gap-5 items-center"
                        >
                          <img
                            src={image(item.imageKey)}
                            alt={item.title}
                            className="w-full sm:w-32 h-32 rounded-2xl object-cover bg-black shrink-0"
                          />

                          <div className="flex-1 w-full">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <span className="text-[11px] font-semibold text-[#FF7A45]">
                                  {item.brand}
                                </span>
                                <h2 className="text-sm sm:text-base font-bold text-white mt-0.5">
                                  {item.title}
                                </h2>
                                <p className="text-xs text-zinc-400 mt-1">
                                  {item.variant}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label="حذف کالا"
                                className="p-2 rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.06]">
                              {/* Quantity Stepper */}
                              <div className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-xl bg-[#070709] border border-white/10">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, 1)}
                                  aria-label="افزایش تعداد"
                                  className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                                <span className="text-sm font-bold w-5 text-center">
                                  {toPersianDigits(item.quantity)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -1)}
                                  aria-label="کاهش تعداد"
                                  className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="text-sm sm:text-base font-extrabold text-white">
                                {formatPrice(item.price * item.quantity)}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Summary Card */}
                    <aside className="lg:col-span-4 rounded-3xl bg-[#111114] border border-white/[0.08] p-6 sticky top-28 space-y-6">
                      <h3 className="text-base font-extrabold text-white pb-4 border-b border-white/[0.07]">
                        خلاصه سفارش
                      </h3>

                      {/* Promo Code */}
                      <form onSubmit={handleApplyPromo} className="space-y-2">
                        <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-[#FF5A1F]" />
                          کد تخفیف (تست: APEX10)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            dir="ltr"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="APEX10"
                            className="flex-1 h-10 px-3.5 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-xs text-white text-left uppercase"
                          />
                          <button
                            type="submit"
                            className="px-4 h-10 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] text-xs font-bold text-white transition-colors cursor-pointer"
                          >
                            اعمال
                          </button>
                        </div>
                        {promoError && (
                          <p className="text-[11px] text-red-400">{promoError}</p>
                        )}
                        {appliedPromo && (
                          <div className="flex items-center justify-between text-[11px] text-emerald-400">
                            <span>
                              کد {appliedPromo.code} ({toPersianDigits(appliedPromo.percent)}٪ تخفیف) اعمال شد.
                            </span>
                            <button
                              type="button"
                              onClick={() => setAppliedPromo(null)}
                              className="text-zinc-400 hover:text-white underline cursor-pointer"
                            >
                              حذف
                            </button>
                          </div>
                        )}
                      </form>

                      {/* Totals */}
                      <div className="space-y-3 text-sm pt-2 border-t border-white/[0.07]">
                        <div className="flex justify-between text-zinc-400">
                          <span>جمع کل کالاها</span>
                          <span className="text-white">
                            {formatPrice(totals.subtotal)}
                          </span>
                        </div>
                        {totals.discount > 0 && (
                          <div className="flex justify-between text-emerald-400">
                            <span>تخفیف</span>
                            <span>- {formatPrice(totals.discount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-zinc-400">
                          <span>هزینه ارسال</span>
                          <span className="text-emerald-400">
                            محاسبه در مرحله بعد
                          </span>
                        </div>
                        <div className="flex justify-between text-base font-black text-white pt-3 border-t border-white/[0.07]">
                          <span>مبلغ قابل پرداخت</span>
                          <span className="text-[#FF5A1F]">
                            {formatPrice(totals.subtotal - totals.discount)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setStep("checkout")}
                        className="w-full h-12 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(255,90,31,0.3)] cursor-pointer"
                      >
                        <span>ادامه و تکمیل خرید</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </aside>
                  </div>
                )}
              </M.div>
            )}

            {/* ==========================================
                STEP 2: CHECKOUT PAGE
            ========================================== */}
            {step === "checkout" && (
              <M.form
                key="checkout"
                onSubmit={handleProceedToGateway}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: APEX_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left/Main Form Column */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <h1 className="text-2xl sm:text-3xl font-black text-white">
                      تکمیل اطلاعات و پرداخت
                    </h1>
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white cursor-pointer shrink-0"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                      بازگشت به سبد خرید
                    </button>
                  </div>

                  {/* 1. Shipping Info */}
                  <div className="p-6 rounded-3xl bg-[#111114] border border-white/[0.08] space-y-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-white pb-3 border-b border-white/[0.06]">
                      <MapPin className="w-4 h-4 text-[#FF5A1F]" />
                      <span>اطلاعات گیرنده و آدرس</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1.5">
                          نام و نام خانوادگی *
                        </label>
                        <input
                          type="text"
                          required
                          value={shipping.fullName}
                          onChange={(e) =>
                            setShipping({ ...shipping, fullName: e.target.value })
                          }
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1.5">
                          شماره موبایل *
                        </label>
                        <input
                          type="tel"
                          dir="ltr"
                          required
                          value={shipping.phone}
                          onChange={(e) =>
                            setShipping({ ...shipping, phone: e.target.value })
                          }
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1.5">
                          شهر *
                        </label>
                        <input
                          type="text"
                          required
                          value={shipping.city}
                          onChange={(e) =>
                            setShipping({ ...shipping, city: e.target.value })
                          }
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1.5">
                          کد پستی *
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          required
                          value={shipping.postalCode}
                          onChange={(e) =>
                            setShipping({
                              ...shipping,
                              postalCode: e.target.value,
                            })
                          }
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1.5">
                          مدل خودرو (جهت تطابق قطعه)
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={shipping.carModel}
                          onChange={(e) =>
                            setShipping({ ...shipping, carModel: e.target.value })
                          }
                          className="w-full h-11 px-4 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white text-left"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-zinc-400 mb-1.5">
                        آدرس کامل پستی *
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={shipping.address}
                        onChange={(e) =>
                          setShipping({ ...shipping, address: e.target.value })
                        }
                        className="w-full p-3.5 rounded-xl bg-[#070709] border border-white/10 focus:border-[#FF5A1F] focus:outline-none text-sm text-white resize-none"
                      />
                    </div>
                  </div>

                  {/* 2. Delivery Method */}
                  <div className="p-6 rounded-3xl bg-[#111114] border border-white/[0.08] space-y-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-white pb-3 border-b border-white/[0.06]">
                      <Truck className="w-4 h-4 text-[#FF5A1F]" />
                      <span>شیوه ارسال یا نصب</span>
                    </div>

                    <div className="space-y-3">
                      {DELIVERY_METHODS.map((method) => {
                        const active = deliveryMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setDeliveryMethod(method.id)}
                            className={`w-full p-4 rounded-2xl border text-right flex items-center justify-between gap-4 transition-all cursor-pointer ${
                              active
                                ? "bg-[#FF5A1F]/10 border-[#FF5A1F]"
                                : "bg-[#070709] border-white/[0.08] hover:border-white/20"
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                  active
                                    ? "bg-[#FF5A1F] text-white"
                                    : "bg-white/[0.05] text-zinc-400"
                                }`}
                              >
                                {createElement(method.icon, { className: "w-5 h-5" })}
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-sm font-bold text-white">
                                    {method.title}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-white/[0.07] text-[10px] text-[#FF7A45] font-semibold">
                                    {method.badge}
                                  </span>
                                </div>
                                <div className="text-xs text-zinc-400 mt-0.5">
                                  {method.subtitle}
                                </div>
                              </div>
                            </div>
                            <span className="text-xs font-bold text-white shrink-0">
                              {method.price === 0 ? "رایگان" : formatPrice(method.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Payment Method */}
                  <div className="p-6 rounded-3xl bg-[#111114] border border-white/[0.08] space-y-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-white pb-3 border-b border-white/[0.06]">
                      <CreditCard className="w-4 h-4 text-[#FF5A1F]" />
                      <span>روش پرداخت</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PAYMENT_METHODS.map((pm) => {
                        const active = paymentMethod === pm.id;
                        return (
                          <button
                            key={pm.id}
                            type="button"
                            onClick={() => setPaymentMethod(pm.id)}
                            className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                              active
                                ? "bg-[#FF5A1F]/10 border-[#FF5A1F]"
                                : "bg-[#070709] border-white/[0.08] hover:border-white/20"
                            }`}
                          >
                            <div className="text-sm font-bold text-white mb-1">
                              {pm.title}
                            </div>
                            <div className="text-xs text-zinc-400">
                              {pm.subtitle}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Sticky Checkout Summary */}
                <aside className="lg:col-span-4 rounded-3xl bg-[#111114] border border-white/[0.08] p-6 sticky top-28 space-y-5">
                  <h3 className="text-base font-extrabold text-white pb-4 border-b border-white/[0.07]">
                    جزئیات پرداخت
                  </h3>

                  <div className="space-y-3 max-h-48 overflow-y-auto pl-1">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 text-xs"
                      >
                        <span className="text-zinc-300 truncate">
                          {item.title} × {toPersianDigits(item.quantity)}
                        </span>
                        <span className="text-white font-semibold shrink-0">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5 text-sm pt-4 border-t border-white/[0.07]">
                    <div className="flex justify-between text-zinc-400">
                      <span>جمع کالاها</span>
                      <span className="text-white">
                        {formatPrice(totals.subtotal)}
                      </span>
                    </div>
                    {totals.discount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>تخفیف</span>
                        <span>- {formatPrice(totals.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-zinc-400">
                      <span>ارسال / نصب</span>
                      <span className="text-white">
                        {totals.deliveryCost === 0
                          ? "رایگان"
                          : formatPrice(totals.deliveryCost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-black text-white pt-3 border-t border-white/[0.07]">
                      <span>مبلغ نهایی</span>
                      <span className="text-[#FF5A1F]">
                        {formatPrice(totals.finalTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(255,90,31,0.35)] cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>اتصال به درگاه پرداخت</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>ضمانت اصالت و بازگشت وجه ۷ روزه</span>
                  </div>
                </aside>
              </M.form>
            )}

            {/* ==========================================
                STEP 3: PAYMENT GATEWAY BRIDGE (SIMULATOR)
            ========================================== */}
            {step === "processing" && (
              <M.div
                key="processing"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: APEX_EASE }}
                className="max-w-lg mx-auto my-12 p-8 rounded-3xl bg-[#111114] border border-white/[0.08] text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#FF5A1F]/15 border border-[#FF5A1F]/30 flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 border-2 border-[#FF5A1F]/30 border-t-[#FF5A1F] rounded-full animate-spin" />
                </div>
                <h2 className="text-xl font-extrabold text-white mb-2">
                  در حال انتقال به درگاه بانکی...
                </h2>
                <p className="text-sm text-zinc-400 mb-6">
                  مبلغ قابل پرداخت:{" "}
                  <span className="text-white font-bold">
                    {formatPrice(totals.finalTotal)}
                  </span>
                </p>

                {/* Demo Controls to Test Both Callback Outcomes */}
                <div className="p-4 rounded-2xl bg-[#070709] border border-white/[0.07] space-y-3">
                  <p className="text-[11px] text-zinc-500">
                    شبیه‌ساز بازگشت از درگاه بانک (برای تست):
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => completeSimulatedPayment("success")}
                      className="py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer transition-colors"
                    >
                      پرداخت موفق ✓
                    </button>
                    <button
                      type="button"
                      onClick={() => completeSimulatedPayment("failed")}
                      className="py-2.5 px-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 text-xs font-bold cursor-pointer transition-colors"
                    >
                      پرداخت ناموفق ✕
                    </button>
                  </div>
                  {!configured && (
                    <p className="text-[10px] text-zinc-500 pt-1">
                      این تراکنش شبیه‌سازی‌شده است و در حالت پیش‌نمایش مستقل به درگاه بانکی متصل نمی‌شود.
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  انصراف و بازگشت به اطلاعات پرداخت
                </button>
              </M.div>
            )}

            {/* ==========================================
                STEP 4: RETURNING RESULT PAGE
            ========================================== */}
            {step === "result" && (
              <M.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: APEX_EASE }}
                className="max-w-2xl mx-auto my-8"
              >
                {paymentStatus === "success" ? (
                  <div className="p-8 sm:p-10 rounded-3xl bg-[#111114] border border-emerald-500/25 text-center shadow-[0_24px_80px_rgba(0,0,0,0.6)] print:border-zinc-300 print:bg-white print:text-black print:shadow-none">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black text-white print:text-black mb-2">
                      سفارش شما با موفقیت ثبت شد!
                    </h1>
                    <p className="text-sm text-zinc-400 print:text-zinc-600 max-w-md mx-auto mb-8">
                      سپاس از اعتماد شما به اپکس موتور. پیامک تایید و کد رهگیری سفارش
                      برای شماره {shipping.phone} ارسال شد.
                    </p>

                    {/* Receipt Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-5 rounded-2xl bg-[#070709] border border-white/[0.07] text-right mb-6 print:bg-zinc-50 print:border-zinc-300">
                      <div>
                        <div className="text-[11px] text-zinc-500">کد سفارش</div>
                        <div className="text-sm font-mono font-bold text-[#FF5A1F] mt-1">
                          #{orderMeta.orderCode}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-zinc-500">
                          شماره پیگیری بانک
                        </div>
                        <div className="text-sm font-mono font-bold text-white print:text-black mt-1">
                          {orderMeta.refId}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-zinc-500">
                          مبلغ پرداخت‌شده
                        </div>
                        <div className="text-sm font-bold text-emerald-400 print:text-emerald-700 mt-1">
                          {formatPrice(totals.finalTotal)}
                        </div>
                      </div>
                    </div>

                    <div className="text-right text-xs text-zinc-400 print:text-zinc-600 p-4 rounded-2xl bg-[#070709]/60 border border-white/[0.05] mb-8 space-y-1.5 print:border-zinc-200 print:bg-white">
                      <div className="flex justify-between">
                        <span>تحویل‌گیرنده:</span>
                        <span className="text-white print:text-black font-semibold">{shipping.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>شیوه ارسال / نصب:</span>
                        <span className="text-white print:text-black font-semibold">{selectedDelivery.title}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>تاریخ ثبت:</span>
                        <span className="text-white print:text-black font-semibold">{orderMeta.date}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
                      <Link
                        to="/profile"
                        className="px-6 py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors"
                      >
                        پیگیری در پروفایل کاربری
                      </Link>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white cursor-pointer transition-colors"
                      >
                        <Printer className="w-4 h-4" />
                        چاپ فاکتور
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 sm:p-10 rounded-3xl bg-[#111114] border border-red-500/25 text-center shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
                    <div className="w-20 h-20 rounded-full bg-red-500/15 border border-red-500/35 flex items-center justify-center mx-auto mb-6">
                      <XCircle className="w-10 h-10 text-red-400" />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-black text-white mb-2">
                      پرداخت ناموفق بود
                    </h1>
                    <p className="text-sm text-zinc-400 max-w-md mx-auto mb-8 leading-relaxed">
                      متأسفانه تراکنش شما تکمیل نشد. سبد خرید شما همچنان ذخیره شده
                      است و در صورت کسر وجه از حساب، مبلغ حداکثر تا ۷۲ ساعت کاری
                      به‌صورت خودکار به حساب شما بازمی‌گردد.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep("checkout")}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-4 h-4" />
                        تلاش مجدد برای پرداخت
                      </button>
                      <Link
                        to="/about#contact"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition-colors"
                      >
                        <Headphones className="w-4 h-4" />
                        تماس با پشتیبانی
                      </Link>
                    </div>
                  </div>
                )}
              </M.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
