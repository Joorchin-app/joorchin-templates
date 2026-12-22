/**
 * منوی اقدام هر تراکنش — ویرایش و حذف با تأیید.
 */

import { useState } from "react";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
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
import { useRemoveTransaction } from "@/lib/transaction-hooks";
import { formatToman } from "@/lib/format";
import { KIND_META, RECURRENCE_LABELS } from "@/lib/transactions";
import { cn } from "@/lib/utils";

/**
 * @param {{tx: object, onEdit?: (tx: object) => void, className?: string}} props
 */
export function TransactionActionsMenu({ tx, onEdit, className }) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const remove = useRemoveTransaction();

  return (
    <div className={cn("flex justify-end", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`اقدامات تراکنش ${tx.note || KIND_META[tx.kind]?.label || ""}`}
            className="rounded-full text-muted-foreground hover:text-foreground data-[state=open]:bg-neutral-100 data-[state=open]:text-foreground"
          >
            <MoreVertical aria-hidden="true" className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-52">
          <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
            {KIND_META[tx.kind]?.label || "—"} · {RECURRENCE_LABELS[tx.recurrence] ?? "—"}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => onEdit?.(tx)}>
            <Pencil aria-hidden="true" className="size-4 text-muted-foreground" />
            ویرایش تراکنش
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onSelect={() => setConfirmOpen(true)}
            className="text-state-error-ink focus:text-state-error-ink"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            حذف تراکنش
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader className="items-center text-center sm:text-center">
            <span aria-hidden="true" className="mb-2 grid size-14 place-items-center rounded-2xl bg-state-error/10 text-state-error">
              <Trash2 className="size-6" />
            </span>
            <DialogTitle>حذف تراکنش</DialogTitle>
            <DialogDescription>
              تراکنش {formatToman(tx.amount)}
              {tx.note ? ` «${tx.note}»` : ""} حذف می‌شود. این
              عملیات بازگشت‌پذیر نیست.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:justify-center sm:gap-2">
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              انصراف
            </Button>
            <Button
              variant="destructive"
              disabled={remove.isPending}
              onClick={() => {
                remove.mutate(tx.id, {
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

export default TransactionActionsMenu;
