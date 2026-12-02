/**
 * پنجرهٔ ثبت/ویرایش چک — فرم کنترل‌شده با اعتبارسنجی سمت کلاینت و پیش‌نمایش زندهٔ چک.
 * ریست شدن فرم با کلید remount انجام می‌شود (نه setState داخل effect).
 */

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Loader2, ReceiptText } from "lucide-react";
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
import { BANKS } from "@/lib/cheques";
import { useSaveCheque } from "@/lib/cheque-hooks";
import { digitsOnly } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import { addDaysToKey, dateKey, jalaliMonthLength, toGregorian, toJalali, todayKey } from "@/lib/jalali";
import { cn } from "@/lib/utils";
import { ChequePreview } from "./ChequePreview.jsx";
import { JalaliDateSelect } from "./JalaliDateSelect.jsx";

const AMOUNT_STEPS = [
  { label: "+ ۱ میلیون", value: 1_000_000 },
  { label: "+ ۱۰ میلیون", value: 10_000_000 },
  { label: "+ ۱۰۰ میلیون", value: 100_000_000 },
];

const DUE_PRESETS = [
  { label: "یک ماهه", months: 1 },
  { label: "سه ماهه", months: 3 },
  { label: "شش ماهه", months: 6 },
];

/** n ماه شمسی بعد از امروز (روز ماه در صورت لزوم به آخر ماه می‌چسبد). */
function addJalaliMonths(months) {
  const j = toJalali(new Date());
  const total = j.jm - 1 + months;
  const jy = j.jy + Math.floor(total / 12);
  const jm = (total % 12) + 1;
  const jd = Math.min(j.jd, jalaliMonthLength(jy, jm));
  return dateKey(toGregorian(jy, jm, jd));
}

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

function ChequeForm({ initial, onClose, onSaved }) {
  const [direction, setDirection] = useState(initial?.direction === "out" ? "out" : "in");
  const [amountRaw, setAmountRaw] = useState(initial?.amount ? String(initial.amount) : "");
  const [dueDate, setDueDate] = useState(initial?.dueDate || "");
  const [issueDate, setIssueDate] = useState(initial?.issueDate || todayKey());
  const [bank, setBank] = useState(initial?.bank || "");
  const [number, setNumber] = useState(initial?.number || "");
  const [counterparty, setCounterparty] = useState(initial?.counterparty || "");
  const [note, setNote] = useState(initial?.note || "");
  const [errors, setErrors] = useState({});
  const { mutateAsync, isPending } = useSaveCheque();

  const amount = Number(amountRaw) || 0;
  const isIn = direction === "in";

  function validate() {
    const next = {};
    if (!amount) next.amount = "مبلغ چک را وارد کنید";
    if (!dueDate) next.dueDate = "تاریخ سررسید را انتخاب کنید";
    if (!counterparty.trim()) next.counterparty = "نام طرف حساب را وارد کنید";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    try {
      const saved = await mutateAsync({
        id: initial?.id,
        direction,
        status: initial?.status || "pending",
        amount,
        currency: "IRT",
        bank: bank.trim(),
        number: number.trim(),
        counterparty: counterparty.trim(),
        note: note.trim(),
        issueDate,
        dueDate,
      });
      onSaved?.(saved);
      onClose();
    } catch {
      /* خطا با toast در قلاب اعلام می‌شود؛ فرم برای اصلاح باز می‌ماند */
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-[1fr_19rem]" noValidate>
      {/* پیش‌نمایش — بالای فرم در موبایل، ستون کناری در دسکتاپ */}
      <div className="md:col-start-2 md:row-start-1">
        <div className="md:sticky md:top-0">
          <ChequePreview
            direction={direction}
            amount={amount}
            counterparty={counterparty.trim()}
            bank={bank.trim()}
            number={number.trim()}
            dueDate={dueDate}
          />
          <p className="mt-3 hidden text-center text-xs leading-6 text-muted-foreground md:block">
            چک شما همین‌طور که فرم را پر می‌کنید ساخته می‌شود.
          </p>
        </div>
      </div>

      <div className="grid content-start gap-5 md:col-start-1 md:row-start-1">
        {/* نوع چک */}
        <div role="radiogroup" aria-label="نوع چک" className="grid grid-cols-2 gap-1 rounded-2xl bg-neutral-100 p-1">
          {[
            { key: "in", label: "دریافتی", hint: "پول به حسابم می‌آید", icon: ArrowDownLeft },
            { key: "out", label: "پرداختی", hint: "پول از حسابم می‌رود", icon: ArrowUpRight },
          ].map((option) => {
            const active = direction === option.key;
            const Icon = option.icon;
            return (
              <button
                key={option.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setDirection(option.key)}
                className={cn(
                  "relative flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? (option.key === "in" ? "text-brand-700" : "text-navy-900") : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="cv-direction-pill"
                    className="absolute inset-0 rounded-xl bg-white shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  />
                ) : null}
                <Icon aria-hidden="true" className="relative size-4" strokeWidth={2.4} />
                <span className="relative">{option.label}</span>
                <span className="relative hidden text-[11px] font-medium text-muted-foreground lg:inline">
                  · {option.hint}
                </span>
              </button>
            );
          })}
        </div>

        {/* مبلغ */}
        <div className="space-y-2">
          <Label htmlFor="cheque-amount" className="font-bold">
            مبلغ <span className="font-medium text-muted-foreground">(تومان)</span>
          </Label>
          <div className="relative">
            <Input
              id="cheque-amount"
              inputMode="numeric"
              autoComplete="off"
              placeholder="مثلاً ۲۵۰٬۰۰۰٬۰۰۰"
              value={amountRaw ? faNum(Number(amountRaw)) : ""}
              onChange={(event) => setAmountRaw(digitsOnly(event.target.value).replace(/^0+/, "").slice(0, 15))}
              aria-invalid={errors.amount ? "true" : undefined}
              aria-describedby="cheque-amount-help"
              className="h-12 pe-16 text-lg font-black tabular-nums placeholder:text-sm placeholder:font-medium"
            />
            <span className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
              تومان
            </span>
          </div>
          <div id="cheque-amount-help" className="flex flex-wrap gap-1.5">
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

        {/* طرف حساب */}
        <div className="space-y-2">
          <Label htmlFor="cheque-counterparty" className="font-bold">
            {isIn ? "صادرکننده (پرداخت‌کننده)" : "در وجه (دریافت‌کننده)"}
          </Label>
          <Input
            id="cheque-counterparty"
            value={counterparty}
            onChange={(event) => setCounterparty(event.target.value)}
            placeholder={isIn ? "نام شخص یا شرکت صادرکننده" : "نام شخص یا شرکت دریافت‌کننده"}
            aria-invalid={errors.counterparty ? "true" : undefined}
            maxLength={120}
            className="h-11"
          />
          <FieldError>{errors.counterparty}</FieldError>
        </div>

        {/* بانک و شماره چک */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="cheque-bank" className="font-bold">
              بانک
            </Label>
            <Input
              id="cheque-bank"
              list="chekovara-banks"
              value={bank}
              onChange={(event) => setBank(event.target.value)}
              placeholder="انتخاب یا تایپ نام بانک"
              maxLength={60}
              className="h-11"
            />
            <datalist id="chekovara-banks">
              {BANKS.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>
          <div className="space-y-2">
            <Label htmlFor="cheque-number" className="font-bold">
              شمارهٔ چک <span className="font-medium text-muted-foreground">(اختیاری)</span>
            </Label>
            <Input
              id="cheque-number"
              inputMode="numeric"
              value={number}
              onChange={(event) => setNumber(digitsOnly(event.target.value).slice(0, 20))}
              placeholder="مثلاً ۵۵۴۱۰۲"
              className="h-11 tabular-nums"
            />
          </div>
        </div>

        {/* تاریخ‌ها */}
        <div className="grid gap-4">
          <div className="space-y-2">
            <JalaliDateSelect
              label="تاریخ سررسید"
              value={dueDate}
              onChange={setDueDate}
              error={errors.dueDate}
              id="cheque-due"
            />
            <div className="flex flex-wrap gap-1.5">
              {DUE_PRESETS.map((preset) => {
                const key = addJalaliMonths(preset.months);
                const active = dueDate === key;
                return (
                  <button
                    key={preset.months}
                    type="button"
                    onClick={() => setDueDate(key)}
                    aria-pressed={active}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-95",
                      active
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-border bg-white text-neutral-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700",
                    )}
                  >
                    {preset.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setDueDate(addDaysToKey(todayKey(), 7))}
                className="rounded-full border border-border bg-white px-3 py-1 text-xs font-bold text-neutral-700 transition-[background-color,border-color,transform] duration-150 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 active:scale-95"
              >
                هفتهٔ بعد
              </button>
            </div>
          </div>
          <JalaliDateSelect label="تاریخ صدور" value={issueDate} onChange={setIssueDate} id="cheque-issue" />
        </div>

        {/* توضیحات */}
        <div className="space-y-2">
          <Label htmlFor="cheque-note" className="font-bold">
            توضیحات <span className="font-medium text-muted-foreground">(اختیاری)</span>
          </Label>
          <Textarea
            id="cheque-note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="مثلاً «قسط دوم خرید کالا»"
            rows={2}
            maxLength={300}
          />
        </div>

      </div>

      <DialogFooter className="sticky -bottom-5 z-10 -mx-5 -mb-5 flex-row gap-2 border-t border-border/70 bg-card/95 px-5 py-4 backdrop-blur sm:-bottom-6 sm:-mx-6 sm:-mb-6 sm:gap-2 sm:px-6 md:col-span-2">
        <Button type="button" variant="ghost" onClick={onClose} disabled={isPending} className="h-11 rounded-full">
          انصراف
        </Button>
        <Button type="submit" disabled={isPending} className="h-11 flex-1 rounded-full sm:min-w-40 sm:flex-none">
          {isPending ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
          {isPending ? "در حال ذخیره…" : initial?.id ? "ذخیرهٔ تغییرات" : "ثبت چک"}
        </Button>
      </DialogFooter>
    </form>
  );
}

/**
 * پنجرهٔ ثبت/ویرایش چک.
 * @param {{open: boolean, onOpenChange: (open: boolean) => void, initial?: object|null, onSaved?: (cheque: object) => void}} props
 */
export function ChequeDialog({ open, onOpenChange, initial = null, onSaved }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader className="flex-row items-center gap-3 space-y-0 text-start">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <ReceiptText className="size-5" />
          </span>
          <div className="space-y-0.5">
            <DialogTitle>{initial?.id ? "ویرایش چک" : "ثبت چک جدید"}</DialogTitle>
            <DialogDescription>
              {initial?.id
                ? "مشخصات چک را ویرایش کنید و تغییرات را ذخیره کنید."
                : "فقط مبلغ، سررسید و طرف حساب الزامی است."}
            </DialogDescription>
          </div>
        </DialogHeader>
        <ChequeForm
          key={initial?.id || "new"}
          initial={initial}
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
        />
      </DialogContent>
    </Dialog>
  );
}

export default ChequeDialog;
