/**
 * منوی اقدام هر چک — ویرایش، تغییر وضعیت با یک کلیک، حذف با تأیید.
 */

import { useState } from "react";
import {
  Ban,
  CheckCircle2,
  MoreVertical,
  Pencil,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRemoveCheque, useSetChequeStatus } from "@/lib/cheque-hooks";
import { formatToman } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_ACTIONS = [
  { status: "cleared", label: "پاس شد", icon: CheckCircle2, show: (s) => s !== "cleared" && s !== "cancelled" },
  { status: "bounced", label: "برگشتی", icon: XCircle, show: (s) => s !== "bounced" && s !== "cancelled" },
  { status: "cancelled", label: "ابطال چک", icon: Ban, show: (s) => s === "pending" || s === "cleared" },
  { status: "pending", label: "بازگشت به جریان", icon: RotateCcw, show: (s) => s !== "pending" },
];

/**
 * @param {{cheque: object, onEdit?: (cheque: object) => void, className?: string}} props
 */
export function ChequeActionsMenu({ cheque, onEdit, className }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const setStatus = useSetChequeStatus();
  const remove = useRemoveCheque();

  return (
    <div className={cn("flex justify-end", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`اقدامات چک ${cheque.counterparty || ""}`}
            className="text-muted-foreground"
          >
            <MoreVertical aria-hidden="true" className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-44">
          <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
            {cheque.bank || "بدون بانک"} · {cheque.number || "بدون شماره"}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => onEdit?.(cheque)}>
            <Pencil aria-hidden="true" className="size-4 text-muted-foreground" />
            ویرایش چک
          </DropdownMenuItem>
          {STATUS_ACTIONS.filter((action) => action.show(cheque.status)).map((action) => {
            const Icon = action.icon;
            return (
              <DropdownMenuItem
                key={action.status}
                onSelect={() => setStatus.mutate({ cheque, status: action.status })}
              >
                <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
                {action.label}
              </DropdownMenuItem>
            );
          })}
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => setConfirmOpen(true)}
            className="text-state-error-ink focus:text-state-error-ink"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            حذف چک
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>حذف چک</DialogTitle>
            <DialogDescription>
              چک {formatToman(cheque.amount)} به نام «{cheque.counterparty}» حذف می‌شود. این
              عملیات بازگشت‌پذیر نیست.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              انصراف
            </Button>
            <Button
              variant="destructive"
              disabled={remove.isPending}
              onClick={() => {
                remove.mutate(cheque.id, {
                  onSuccess: () => setConfirmOpen(false),
                });
              }}
            >
              {remove.isPending ? "در حال حذف…" : "حذف قطعی"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ChequeActionsMenu;
