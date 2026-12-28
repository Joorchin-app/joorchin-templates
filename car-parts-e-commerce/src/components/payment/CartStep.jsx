import { Link } from "react-router-dom";
import { motion as M } from "framer-motion";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { image } from "@/lib/images";
import { APEX_EASE, formatPrice, toPersianDigits } from "@/data/apexData";

export default function CartStep({
  cart,
  totals,
  promoInput,
  appliedPromo,
  promoError,
  onPromoInputChange,
  onApplyPromo,
  onRemovePromo,
  onUpdateQty,
  onRemoveItem,
  onRestoreSampleCart,
  onContinue,
}) {
  return (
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
              onClick={onRestoreSampleCart}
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
                      onClick={() => onRemoveItem(item.id)}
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
                        onClick={() => onUpdateQty(item.id, 1)}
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
                        onClick={() => onUpdateQty(item.id, -1)}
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
            <form onSubmit={onApplyPromo} className="space-y-2">
              <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#FF5A1F]" />
                کد تخفیف (تست: APEX10)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  dir="ltr"
                  value={promoInput}
                  onChange={(e) => onPromoInputChange(e.target.value)}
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
                    onClick={onRemovePromo}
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
              onClick={onContinue}
              className="w-full h-12 rounded-xl bg-[#FF5A1F] hover:bg-[#ff6d38] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(255,90,31,0.3)] cursor-pointer"
            >
              <span>ادامه و تکمیل خرید</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </aside>
        </div>
      )}
    </M.div>
  );
}
