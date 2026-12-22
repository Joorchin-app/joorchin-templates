/**
 * پنجرهٔ ثبت/ویرایش تراکنش — فرم کنترل‌شده با اعتبارسنجی سمت کلاینت برای
 * درآمدها و هزینه‌های دورهای و یک‌باره.
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Loader2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSaveTransaction } from "@/lib/transaction-hooks";
import { digitsOnly, formatCompact } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import { todayKey } from "@/lib/jalali";
import {
  monthlyEquivalent,
  RECURRENCE_LABELS,
  TRANSACTION_RECURRENCES,
} from "@/lib/transactions";
import { cn } from "@/lib/utils";
import { JalaliDateSelect } from "@/components/cheques/JalaliDateSelect.jsx";

const AMOUNT_STEPS = [
  { label: "+ ۱ میلیون", value: 1_000_000 },
  { label: "+ ۱۰ میلیون", value: 10_000_000 },
  { label: "+ ۱۰۰ میلیون", value: 100_000_000 },
];

function FieldError({ children }) {
  if (!children) return null;
  return (
    <motion.p
      initial={{ opacity: 0, x: 6 }}
      animate={{ opacity: 1, x: [6, -4, 3, 0] }}
      transition={{ duration: 0.35 }}
      className="text-xs font-bold text-state-error-ink"
      role="alert"
    >
      {children}
    </motion.p>
  );
}

function TransactionForm({ initial, onClose, onSaved }) {
  const [kind, setKind] = useState(initial?.kind === "expense" ? "expense" : "income");
  const [recurrence, setRecurrence] = useState(
    TRANSACTION_RECURRENCES.includes(initial?.recurrence) ? initial.recurrence : "monthly",
  );
  const [amountRaw, setAmountRaw] = useState(initial?.amount ? String(initial.amount) : "");
  const [date, setDate] = useState(initial?.date || todayKey());
  const [note, setNote] = useState(initial?.note || "");
  const [errors, setErrors] = useState({});
  const { mutateAsync, isPending } = useSaveTransaction();

  const amount = Number(amountRaw) || 0;
  const isIn = kind === "income";
  const isOneTime = recurrence === "one-time";

  function validate() {
    const next = {};
    if (!amount) next.amount = "مبلغ تراکنش را وارد کنید";
    if (!date) next.date = isOneTime ? "تاریخ تراکنش را انتخاب کنید" : "تاریخ شروع دوره را انتخاب کنید";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    try {
      const saved = await mutateAsync({
        id: initial?.id,
        kind,
        recurrence,
        amount,
        date,
        note: note.trim(),
      });
      onSaved?.(saved);
      onClose();
    } catch {
      /* خطا با toast در قلاب اعلام می‌شود؛ فرم برای اصلاح باز می‌ماند */
    }
  }

  const equivalent = monthlyEquivalent({ recurrence, amount });

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
      {/* نوع تراکنش */}
      <div role="radiogroup" aria-label="نوع تراکنش" className="grid grid-cols-2 gap-1 rounded-2xl bg-neutral-100 p-1">
        {[
          { key: "income", label: "درآمد", hint: "پول به حسابم می‌رسد", icon: ArrowDownLeft },
          { key: "expense", label: "هزینه", hint: "پول از حسابم خارج می‌شود", icon: ArrowUpRight },
        ].map((option) => {
          const active = kind === option.key;
          const Icon = option.icon;
          return (
            <button
              key={option.key}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setKind(option.key)}
              className={cn(
                "relative flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active ? (option.key === "income" ? "text-brand-700" : "text-navy-900") : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active ? (
                <motion.span
                  layoutId="cv-txn-kind-pill"
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                  transition={{ type: "spring", stiffness: 500, damping: 36 }}
                />
              ) : null}
              <Icon aria-hidden="true" className="relative size-4" strokeWidth={2.4} />
              <span className="relative">{option.label}</span>
              <span className="relative hidden text-[11px] font-medium text-muted-foreground xl:inline">
                · {option.hint}
              </span>
            </button>
          );
        })}
      </div>

      {/* تکرار */}
      <div className="space-y-2">
        <p className="text-sm font-bold text-foreground">تکرار</p>
        <div role="radiogroup" aria-label="تکرار تراکنش" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {TRANSACTION_RECURRENCES.map((key) => {
            const active = recurrence === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setRecurrence(key)}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-sm font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-95",
                  active
                    ? "border-brand-600 bg-brand-600 text-white shadow-sm"
                    : "border-border bg-white text-foreground hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700",
                )}
              >
                {RECURRENCE_LABELS[key]}
              </button>
            );
          })}
        </div>
        <p className="text-xs leading-6 text-muted-foreground">
          {isOneTime
            ? "یک‌باره — فقط در تاریخ مشخص شده شمرده می‌شود."
            : "تکرارشونده — هر دوره در همان تاریخ تکرار ثبت می‌شود. چک‌ها همیشه یک‌باره‌اند."}
        </p>
      </div>

      {/* مبلغ */}
      <div className="space-y-2">
        <Label htmlFor="txn-amount" className="font-bold">
          مبلغ <span className="font-medium text-muted-foreground">(تومان)</span>
        </Label>
        <div className="relative">
          <Input
            id="txn-amount"
            inputMode="numeric"
            autoComplete="off"
            placeholder="مثلاً ۲۵۰٬۰۰۰٬۰۰۰"
            value={amountRaw ? faNum(Number(amountRaw)) : ""}
            onChange={(event) => setAmountRaw(digitsOnly(event.target.value).replace(/^0+/, "").slice(0, 15))}
            aria-invalid={errors.amount ? "true" : undefined}
            className="h-12 pe-16 text-lg font-black tabular-nums placeholder:text-sm placeholder:font-medium"
          />
          <span className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
            تومان
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {AMOUNT_STEPS.map((step) => (
            <button
              key={step.value}
              type="button"
              onClick={() => setAmountRaw(String(Math.min(amount + step.value, 999_999_999_999_999)))}
              className="rounded-full border border-border bg-white px-3 py-1 text-xs font-bold text-neutral-700 transition-[background-color,border-color,transform] duration-150 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 active:scale-95"
            >
              {step.label}
            </button>
          ))}
          {amount ? (
            <button
              type="button"
              onClick={() => setAmountRaw("")}
              className="rounded-full px-3 py-1 text-xs font-bold text-muted-foreground transition-colors hover:text-state-error-ink"
            >
              پاک کردن
            </button>
          ) : null}
        </div>
        <FieldError>{errors.amount}</FieldError>
      </div>

      {/* تاریخ + خلاصهٔ زنده */}
      <div className="grid gap-4 sm:grid-cols-2">
        <JalaliDateSelect
          label={isOneTime ? "تاریخ تراکنش" : "تاریخ شروع دوره"}
          value={date}
          onChange={setDate}
          error={errors.date}
          id="txn-date"
        />
        <div className="flex flex-col justify-end rounded-2xl border border-border/70 bg-neutral-50 p-3.5">
          <p className="text-[11px] font-semibold text-muted-foreground">
            {isOneTime ? "ماه حساب‌شده" : "ماهانهٔ تقریبی"}
          </p>
          <p className="mt-1 text-2xl font-black tabular-nums text-navy-900">
            {amount ? formatCompact(isOneTime ? amount : equivalent) : "—"}
          </p>
          {isOneTime ? null : (
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              در ماه جاری به حساب می‌آید (تقریب ماهانه)
            </p>
          )}
        </div>
      </div>

      {/* توضیحات */}
      <div className="space-y-2">
        <Label htmlFor="txn-note" className="font-bold">
          توضیحات <span className="font-medium text-muted-foreground">(اختیاری)</span>
        </Label>
        <Textarea
          id="txn-note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder={isIn ? "مثلاً دستمزد ماهانه" : "مثلاً اجارهٔ دفتر — هر ماه"}
          rows={2}
          maxLength={300}
        />
      </div>

      <DialogFooter className="sticky -bottom-6 -mx-6 -mb-6 flex-row gap-2 border-t border-border/70 bg-card/95 px-6 py-4 backdrop-blur sm:gap-2 md:col-span-2">
        <Button type="button" variant="ghost" onClick={onClose} disabled={isPending} className="h-11 rounded-full">
          انصراف
        </Button>
        <Button type="submit" disabled={isPending} className="h-11 flex-1 rounded-full sm:min-w-40 sm:flex-none">
          {isPending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
          {isPending ? "در حال ذخیره…" : initial?.id ? "ذخیرهٔ تغییرات" : "ثبت تراکنش"}
        </Button>
      </DialogFooter>
    </form>
  );
}

/**
 * پنجرهٔ ثبت/ویرایش تراکنش.
 */
export function TransactionDialog({ open, onOpenChange, initial = null, onSaved }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader className="flex-row items-center gap-3 space-y-0 text-start">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <Wallet className="size-5" />
          </span>
          <div className="space-y-0.5">
            <DialogTitle>{initial?.id ? "ویرایش تراکنش" : "ثبت تراکنش جدید"}</DialogTitle>
            <DialogDescription>
              {initial?.id
                ? "مشخصات تراکنش را ویرایش کنید و تغییرات را ذخیره کنید."
                : "درآمدها و هزینه‌های تکرارشونده و یک‌باره را اینجا ثبت کنید."}
            </DialogDescription>
          </div>
        </DialogHeader>
        <TransactionForm
          key={initial?.id || "new"}
          initial={initial}
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
        />
      </DialogContent>
    </Dialog>
  );
}

export default TransactionDialog;
