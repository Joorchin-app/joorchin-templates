import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { APP_ID } from "@/api/joorchin";
import PaymentHeader from "@/components/payment/PaymentHeader";
import CheckoutStep from "@/components/payment/CheckoutStep";
import GatewayBridgeStep from "@/components/payment/GatewayBridgeStep";
import PaymentResultStep from "@/components/payment/PaymentResultStep";
import {
  CART_STORAGE_KEY,
  DELIVERY_METHODS,
  INITIAL_CART,
  readStoredCart,
  readStoredPromo,
} from "@/components/payment/paymentConfig";
import "@/styles/apex.css";

export default function PaymentFlow() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialStepParam = searchParams.get("step");
  const initialStatusParam = searchParams.get("status");
  const configured = Boolean(APP_ID);

  // Flow step: 'checkout' | 'processing' | 'result'
  const [step, setStep] = useState(() =>
    initialStepParam === "processing" || initialStepParam === "result"
      ? initialStepParam
      : "checkout"
  );
  const [paymentStatus, setPaymentStatus] = useState(() =>
    initialStatusParam === "failed" ? "failed" : "success"
  );

  // Cart & Promo State — synced from /cart
  const [cart] = useState(() => readStoredCart() || INITIAL_CART);
  const [appliedPromo] = useState(() => readStoredPromo());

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

  // Ensure cart persists across reloads on /payment-flow
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [cart]);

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

  const currentStepIndex = step === "result" ? 2 : 1;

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
                onBack={() => navigate("/cart")}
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
