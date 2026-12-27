import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { APP_ID } from "@/api/joorchin";
import PaymentHeader from "@/components/payment/PaymentHeader";
import CartStep from "@/components/payment/CartStep";
import CheckoutStep from "@/components/payment/CheckoutStep";
import GatewayBridgeStep from "@/components/payment/GatewayBridgeStep";
import PaymentResultStep from "@/components/payment/PaymentResultStep";
import {
  CART_STORAGE_KEY,
  DELIVERY_METHODS,
  INITIAL_CART,
  readStoredCart,
} from "@/components/payment/paymentConfig";
import "@/styles/apex.css";

export default function PaymentFlow() {
  const [searchParams] = useSearchParams();
  const initialStepParam = searchParams.get("step");
  const initialStatusParam = searchParams.get("status");
  const configured = Boolean(APP_ID);

  // Flow step: 'cart' | 'checkout' | 'processing' | 'result'
  const [step, setStep] = useState(() =>
    initialStepParam === "checkout" ||
    initialStepParam === "processing" ||
    initialStepParam === "result"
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

  const handleShippingChange = (field, value) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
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
    () =>
      DELIVERY_METHODS.find((m) => m.id === deliveryMethod) ||
      DELIVERY_METHODS[0],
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
        <PaymentHeader currentStepIndex={currentStepIndex} />

        <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-10">
          <AnimatePresence mode="wait">
            {step === "cart" && (
              <CartStep
                cart={cart}
                totals={totals}
                promoInput={promoInput}
                appliedPromo={appliedPromo}
                promoError={promoError}
                onPromoInputChange={setPromoInput}
                onApplyPromo={handleApplyPromo}
                onRemovePromo={() => setAppliedPromo(null)}
                onUpdateQty={updateQty}
                onRemoveItem={removeItem}
                onRestoreSampleCart={() => setCart(INITIAL_CART)}
                onContinue={() => setStep("checkout")}
              />
            )}

            {step === "checkout" && (
              <CheckoutStep
                cart={cart}
                shipping={shipping}
                deliveryMethod={deliveryMethod}
                paymentMethod={paymentMethod}
                totals={totals}
                onShippingChange={handleShippingChange}
                onDeliveryChange={setDeliveryMethod}
                onPaymentMethodChange={setPaymentMethod}
                onBack={() => setStep("cart")}
                onSubmit={handleProceedToGateway}
              />
            )}

            {step === "processing" && (
              <GatewayBridgeStep
                finalTotal={totals.finalTotal}
                configured={configured}
                onSimulateResult={completeSimulatedPayment}
                onCancel={() => setStep("checkout")}
              />
            )}

            {step === "result" && (
              <PaymentResultStep
                paymentStatus={paymentStatus}
                orderMeta={orderMeta}
                shipping={shipping}
                selectedDelivery={selectedDelivery}
                finalTotal={totals.finalTotal}
                onRetry={() => setStep("checkout")}
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
