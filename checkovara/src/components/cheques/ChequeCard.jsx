/**
 * کارت چک — نمایش یک چک مناسب موبایل و پنل روز تقویم.
 */

import { CalendarClock, Landmark } from "lucide-react";
import { formatJalali, todayKey } from "@/lib/jalali";
import { cn } from "@/lib/utils";
import { AmountText, DirectionIcon, DueChip, StatusBadge } from "./bits.jsx";
import { ChequeActionsMenu } from "./ChequeActionsMenu.jsx";

/**
 * @param {{cheque: object, onEdit?: (cheque: object) => void, className?: string, withActions?: boolean}} props
 */
export function ChequeCard({ cheque, onEdit, className, withActions = true }) {
  const muted = cheque.status === "cancelled";
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[1.25rem] border border-border/70 bg-card p-4 shadow-sm transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-md",
        muted && "opacity-70",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-4 start-0 w-1 rounded-e-full",
          cheque.direction === "in" ? "bg-brand-500" : "bg-navy-900",
        )}
      />
      <div className="flex items-start gap-3">
        <DirectionIcon direction={cheque.direction} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-black">{cheque.counterparty || "بدون طرف حساب"}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Landmark aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">{cheque.bank || "بدون بانک"}</span>
            {cheque.number ? <span className="tabular-nums">· {cheque.number}</span> : null}
          </p>
        </div>
        {withActions ? <ChequeActionsMenu cheque={cheque} onEdit={onEdit} className="-me-2 -mt-1" /> : null}
      </div>
      <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-border pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={cheque.status} />
          <DueChip cheque={cheque} today={todayKey()} />
        </div>
        <div className="text-end">
          <AmountText cheque={cheque} compact className="block text-lg" signed />
          {cheque.dueDate ? (
            <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground tabular-nums">
              <CalendarClock aria-hidden="true" className="size-3" />
              {formatJalali(cheque.dueDate)}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ChequeCard;
