import { createElement } from "react";
import { motion as M } from "framer-motion";
import {
  ArrowRight,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { APEX_EASE, formatPrice, toPersianDigits } from "@/data/apexData";
import { DELIVERY_METHODS, PAYMENT_METHODS } from "./paymentConfig";

export default function CheckoutStep({
  cart,
  shipping,
  deliveryMethod,
  paymentMethod,
  totals,
  onShippingChange,
  onDeliveryChange,
  onPaymentMethodChange,
  onBack,
  onSubmit,
}) {
  return (
    <M.form
      key="checkout"
      onSubmit={onSubmit}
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
            onClick={onBack}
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
                onChange={(e) => onShippingChange("fullName", e.target.value)}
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
                onChange={(e) => onShippingChange("phone", e.target.value)}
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
                onChange={(e) => onShippingChange("city", e.target.value)}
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
                onChange={(e) => onShippingChange("postalCode", e.target.value)}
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
                onChange={(e) => onShippingChange("carModel", e.target.value)}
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
              onChange={(e) => onShippingChange("address", e.target.value)}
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
                  onClick={() => onDeliveryChange(method.id)}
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
                  onClick={() => onPaymentMethodChange(pm.id)}
                  className={`p-4 rounded-2xl border text-right transition-all cursor-pointer ${
                    active
                      ? "bg-[#FF5A1F]/10 border-[#FF5A1F]"
                      : "bg-[#070709] border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  <div className="text-sm font-bold text-white mb-1">
                    {pm.title}
                  </div>
                  <div className="text-xs text-zinc-400">{pm.subtitle}</div>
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
            <span className="text-white">{formatPrice(totals.subtotal)}</span>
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
  );
}
