import { Link } from "react-router-dom";
import { motion as M } from "framer-motion";
import {
  CheckCircle2,
  Headphones,
  Printer,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { APEX_EASE, formatPrice } from "@/data/apexData";

export default function PaymentResultStep({
  paymentStatus,
  orderMeta,
  shipping,
  selectedDelivery,
  finalTotal,
  onRetry,
}) {
  return (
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
              <div className="text-[11px] text-zinc-500">شماره پیگیری بانک</div>
              <div className="text-sm font-mono font-bold text-white print:text-black mt-1">
                {orderMeta.refId}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-zinc-500">مبلغ پرداخت‌شده</div>
              <div className="text-sm font-bold text-emerald-400 print:text-emerald-700 mt-1">
                {formatPrice(finalTotal)}
              </div>
            </div>
          </div>

          <div className="text-right text-xs text-zinc-400 print:text-zinc-600 p-4 rounded-2xl bg-[#070709]/60 border border-white/[0.05] mb-8 space-y-1.5 print:border-zinc-200 print:bg-white">
            <div className="flex justify-between">
              <span>تحویل‌گیرنده:</span>
              <span className="text-white print:text-black font-semibold">
                {shipping.fullName}
              </span>
            </div>
            <div className="flex justify-between">
              <span>شیوه ارسال / نصب:</span>
              <span className="text-white print:text-black font-semibold">
                {selectedDelivery.title}
              </span>
            </div>
            <div className="flex justify-between">
              <span>تاریخ ثبت:</span>
              <span className="text-white print:text-black font-semibold">
                {orderMeta.date}
              </span>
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
            متأسفانه تراکنش شما تکمیل نشد. سبد خرید شما همچنان ذخیره شده است و در
            صورت کسر وجه از حساب، مبلغ حداکثر تا ۷۲ ساعت کاری به‌صورت خودکار به
            حساب شما بازمی‌گردد.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onRetry}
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
  );
}
