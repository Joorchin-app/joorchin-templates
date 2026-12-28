import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import PaymentHeader from "@/components/payment/PaymentHeader";
import CartStep from "@/components/payment/CartStep";
import {
  CART_STORAGE_KEY,
  INITIAL_CART,
  PROMO_STORAGE_KEY,
  readStoredCart,
  readStoredPromo,
} from "@/components/payment/paymentConfig";
import "@/styles/apex.css";

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(() => readStoredCart() || INITIAL_CART);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(() => readStoredPromo());
  const [promoError, setPromoError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (appliedPromo) {
        localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [appliedPromo]);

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

  const totals = useMemo(() => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const discount = appliedPromo
      ? Math.round((subtotal * appliedPromo.percent) / 100)
      : 0;
    return { subtotal, discount, deliveryCost: 0, finalTotal: Math.max(0, subtotal - discount) };
  }, [cart, appliedPromo]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="apex-app min-h-screen bg-[#070709] text-white selection:bg-[#FF5A1F]/30 pb-20"
        style={{ fontFamily: "'Vazirmatn', system-ui, sans-serif" }}
      >
        <PaymentHeader currentStepIndex={0} />

        <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-10">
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
            onContinue={() => navigate("/payment-flow")}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
