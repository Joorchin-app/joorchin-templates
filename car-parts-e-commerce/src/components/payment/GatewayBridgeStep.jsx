import { motion as M } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { APEX_EASE, formatPrice } from "@/data/apexData";

export default function GatewayBridgeStep({
  finalTotal,
  configured,
  onSimulateResult,
  onCancel,
}) {
  return (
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
        <span className="text-white font-bold">{formatPrice(finalTotal)}</span>
      </p>

      {/* Demo Controls to Test Both Callback Outcomes */}
      <div className="p-4 rounded-2xl bg-[#070709] border border-white/[0.07] space-y-3">
        <p className="text-[11px] text-zinc-500">
          شبیه‌ساز بازگشت از درگاه بانک (برای تست):
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => onSimulateResult("success")}
            className="py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer transition-colors"
          >
            پرداخت موفق ✓
          </button>
          <button
            type="button"
            onClick={() => onSimulateResult("failed")}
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
        onClick={onCancel}
        className="mt-5 inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white cursor-pointer"
      >
        <ArrowRight className="w-3.5 h-3.5" />
        انصراف و بازگشت به اطلاعات پرداخت
      </button>
    </M.div>
  );
}
