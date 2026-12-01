/**
 * پنجرهٔ ثبت/ویرایش چک — فرم کنترل‌شده با اعتبارسنجی سمت کلاینت.
 * ریست شدن فرم با کلید remount انجام می‌شود (نه setState داخل effect).
 */

import { useState } from "react";
import { Download, Upload } from "lucide-react";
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
import { amountWords, digitsOnly, formatToman } from "@/lib/format";
import { todayKey } from "@/lib/jalali";
import { cn } from "@/lib/utils";
import { JalaliDateSelect } from "./JalaliDateSelect.jsx";

function ChequeForm({ initial, onClose, onSaved }) {
  const [direction, setDirection] = useState(initial?.direction === "out" ? "out" : "in");
  const [amountRaw, setAmountRaw] = useState(
    initial?.amount ? String(initial.amount) : "",
  );
  const [dueDate, setDueDate] = useState(initial?.dueDate || "");
  const [issueDate, setIssueDate] = useState(initial?.issueDate || todayKey());
  const [bank, setBank] = useState(initial?.bank || "");
  const [number, setNumber] = useState(initial?.number || "");
  const [counterparty, setCounterparty] = useState(initial?.counterparty || "");
  const [note, setNote] = useState(initial?.note || "");
  const [errors, setErrors] = useState({});
  const { mutateAsync, isPending } = useSaveCheque();

  const amount = Number(amountRaw) || 0;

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

  const isIn = direction === "in";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      {/* نوع چک */}
      <div role="radiogroup" aria-label="نوع چک" className="grid grid-cols-2 gap-2 rounded-control bg-subtle p-1">
        <button
          type="button"
          role="radio"
          aria-checked={isIn}
          onClick={() => setDirection("in")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-sm px-3 py-2 text-sm font-semibold transition",
            isIn
              ? "bg-background text-state-success-ink shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Download aria-hidden="true" className="size-4" />
          دریافتی
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={!isIn}
          onClick={() => setDirection("out")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-sm px-3 py-2 text-sm font-semibold transition",
            !isIn
              ? "bg-background text-state-error-ink shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Upload aria-hidden="true" className="size-4" />
          پرداختی
        </button>
      </div>

      {/* مبلغ */}
      <div className="space-y-1.5">
        <Label htmlFor="cheque-amount">مبلغ (تومان)</Label>
        <Input
          id="cheque-amount"
          inputMode="numeric"
          autoComplete="off"
          placeholder="مثلاً ۲۵۰٬۰۰۰٬۰۰۰"
          value={amountRaw}
          onChange={(event) => setAmountRaw(digitsOnly(event.target.value))}
          aria-invalid={errors.amount ? "true" : undefined}
          className="tabular-nums"
        />
        {amount > 0 ? (
          <p className="text-xs leading-5 text-muted-foreground" aria-live="polite">
            {formatToman(amount)}
            {amountWords(amount) ? <> — قلم به حروف: {amountWords(amount)} تومان</> : null}
          </p>
        ) : null}
        {errors.amount ? (
          <p className="text-xs font-medium text-state-error-ink" role="alert">
            {errors.amount}
          </p>
        ) : null}
      </div>

      {/* طرف حساب */}
      <div className="space-y-1.5">
        <Label htmlFor="cheque-counterparty">
          {isIn ? "صادرکننده (پرداخت‌کننده)" : "در وجه (دریافت‌کننده)"}
        </Label>
        <Input
          id="cheque-counterparty"
          value={counterparty}
          onChange={(event) => setCounterparty(event.target.value)}
          placeholder={isIn ? "نام شخص یا شرکت صادرکننده" : "نام شخص یا شرکت دریافت‌کننده"}
          aria-invalid={errors.counterparty ? "true" : undefined}
          maxLength={120}
        />
        {errors.counterparty ? (
          <p className="text-xs font-medium text-state-error-ink" role="alert">
            {errors.counterparty}
          </p>
        ) : null}
      </div>

      {/* بانک و شماره چک */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cheque-bank">بانک</Label>
          <Input
            id="cheque-bank"
            list="checkovara-banks"
            value={bank}
            onChange={(event) => setBank(event.target.value)}
            placeholder="انتخاب یا تایپ نام بانک"
            maxLength={60}
          />
          <datalist id="checkovara-banks">
            {BANKS.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cheque-number">شمارهٔ چک</Label>
          <Input
            id="cheque-number"
            inputMode="numeric"
            value={number}
            onChange={(event) => setNumber(digitsOnly(event.target.value))}
            placeholder="اختیاری"
            className="tabular-nums"
          />
        </div>
      </div>

      {/* تاریخ‌ها */}
      <div className="grid gap-4 sm:grid-cols-2">
        <JalaliDateSelect
          label="تاریخ سررسید"
          value={dueDate}
          onChange={setDueDate}
          error={errors.dueDate}
          id="cheque-due"
        />
        <JalaliDateSelect
          label="تاریخ صدور"
          value={issueDate}
          onChange={setIssueDate}
          id="cheque-issue"
        />
      </div>

      {/* توضیحات */}
      <div className="space-y-1.5">
        <Label htmlFor="cheque-note">توضیحات</Label>
        <Textarea
          id="cheque-note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="اختیاری — مثلاً «قسط دوم خرید کالا»"
          rows={2}
          maxLength={300}
        />
      </div>

      <DialogFooter className="gap-2 pt-2 sm:gap-2">
        <Button type="button" variant="ghost" onClick={onClose} disabled={isPending}>
          انصراف
        </Button>
        <Button type="submit" disabled={isPending}>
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
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{initial?.id ? "ویرایش چک" : "ثبت چک جدید"}</DialogTitle>
          <DialogDescription>
            {initial?.id
              ? "مشخصات چک را ویرایش کنید و تغییرات را ذخیره کنید."
              : "مشخصات چک را وارد کنید؛ فقط مبلغ، سررسید و طرف حساب الزامی است."}
          </DialogDescription>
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
