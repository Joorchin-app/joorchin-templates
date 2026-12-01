/**
 * کارت چک — نمایش یک سطر از چک مناسب موبایل و پنل روز تقویم.
 */

import { Landmark } from "lucide-react";
import { todayKey } from "@/lib/jalali";
import { cn } from "@/lib/utils";
import { AmountText, DirectionBadge, DueChip, StatusBadge } from "./bits.jsx";
import { ChequeActionsMenu } from "./ChequeActionsMenu.jsx";

/**
 * @param {{cheque: object, onEdit?: (cheque: object) => void, className?: string, withActions?: boolean}} props
 */
export function ChequeCard({ cheque, onEdit, className, withActions = true }) {
  return (
    <div
      className={cn(
        "rounded-surface border bg-card p-4 shadow-sm transition-shadow duration-150 hover:shadow-md",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <DirectionBadge direction={cheque.direction} />
            <StatusBadge status={cheque.status} />
            <DueChip cheque={cheque} today={todayKey()} />
          </div>
          <p className="truncate text-sm font-bold">{cheque.counterparty || "بدون طرف حساب"}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Landmark aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">{cheque.bank || "بدون بانک"}</span>
            {cheque.number ? <span className="tabular-nums">· {cheque.number}</span> : null}
          </p>
          <div className="flex items-center justify-between gap-2">
            <AmountText cheque={cheque} compact className="text-base" />
          </div>
        </div>
        {withActions ? (
          <ChequeActionsMenu cheque={cheque} onEdit={onEdit} />
        ) : null}
      </div>
    </div>
  );
}

export default ChequeCard;
