/**
 * پیش‌نمایش زندهٔ چک — برگهٔ چک واقعی که هم‌زمان با پر کردن فرم کامل می‌شود.
 * الهام از چک در دست ماسکات: کاغذ آبی، نام بانک، خطوط، امضا.
 */

import { AnimatePresence, motion } from "framer-motion";
import { amountWords, formatToman } from "@/lib/format";
import { formatJalali } from "@/lib/jalali";
import { cn } from "@/lib/utils";

/** ارقام لاتین → فارسی بدون جداکنندهٔ هزارگان (برای شمارهٔ چک). */
const toFaDigits = (value) => String(value).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

function Field({ label, value, placeholder, className, valueClassName }) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="text-[10px] font-semibold text-paper-ink/70">{label}</p>
      <div className="mt-0.5 min-h-6 border-b border-dashed border-paper-ink/35 pb-0.5">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={value || "empty"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className={cn(
              "truncate text-sm font-bold",
              value ? "text-navy-900" : "text-paper-ink/35",
              valueClassName,
            )}
          >
            {value || placeholder}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * @param {{direction: 'in'|'out', amount: number, counterparty: string, bank: string, number: string, dueDate: string, className?: string}} props
 */
export function ChequePreview({ direction, amount, counterparty, bank, number, dueDate, className }) {
  const isIn = direction === "in";
  const words = amountWords(amount);
  return (
    <motion.div
      layout
      className={cn(
        "cv-cheque-paper relative overflow-hidden rounded-2xl border border-paper-edge p-4 shadow-[0_14px_30px_-18px_rgb(42_108_181/0.6)]",
        className,
      )}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <motion.span
            className="mb-1.5 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-black text-white"
            animate={{ backgroundColor: isIn ? "#00704f" : "#0b1a33" }}
            transition={{ duration: 0.3 }}
          >
            {isIn ? "چک دریافتی" : "چک پرداختی"}
          </motion.span>
          <p className="truncate text-base font-black text-paper-ink">{bank || "بانک"}</p>
          <p className="text-[10px] font-semibold text-paper-ink/60 tabular-nums">
            سری/شماره: {number ? toFaDigits(number) : "———"}
          </p>
        </div>
        <div className="shrink-0 text-end">
          <p className="text-[10px] font-semibold text-paper-ink/70">تاریخ سررسید</p>
          <p className="text-sm font-black text-navy-900 tabular-nums">{dueDate ? formatJalali(dueDate) : "—/—/—"}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <Field
          label={isIn ? "صادرکننده" : "در وجه"}
          value={counterparty}
          placeholder={isIn ? "نام صادرکننده" : "نام دریافت‌کننده"}
        />
        <Field
          label="مبلغ به حروف"
          value={words ? `${words} تومان` : ""}
          placeholder="مبلغ به حروف اینجا نوشته می‌شود"
          valueClassName="text-xs leading-6 whitespace-normal line-clamp-2"
        />
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="rounded-xl border border-paper-edge bg-white/70 px-3 py-1.5">
          <p className="text-[10px] font-semibold text-paper-ink/70">مبلغ</p>
          <p className={cn("text-base font-black tabular-nums", amount ? "text-navy-900" : "text-paper-ink/35")}>
            {amount ? formatToman(amount) : "۰ تومان"}
          </p>
        </div>
        {/* امضا */}
        <svg viewBox="0 0 120 40" className="h-9 w-24 text-paper-ink" fill="none">
          <motion.path
            d="M6 28c10-14 18-20 22-14s-8 16-2 16 12-22 18-20-4 18 2 18 10-12 16-14 4 10 10 10 14-8 22-10 12 2 20 0"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: counterparty && amount ? 1 : 0.08, opacity: counterparty && amount ? 1 : 0.4 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </motion.div>
  );
}

export default ChequePreview;
