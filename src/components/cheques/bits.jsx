/**
 * قطعات نمایشی کوچک مشترک چک‌ها — نشان وضعیت، برچسب سررسید، مبلغ، نوع و… .
 */

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { formatCompact, formatToman } from "@/lib/format";
import { formatJalali } from "@/lib/jalali";
import { STATUS_META } from "@/lib/cheques";
import { dueInfo } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CLASSES = {
  pending: "bg-state-warning/15 text-state-warning-ink border-state-warning/30",
  cleared: "bg-state-success/15 text-state-success-ink border-state-success/30",
  bounced: "bg-state-error/15 text-state-error-ink border-state-error/30",
  cancelled: "bg-subtle text-muted-foreground border-border",
};

/** نشان رنگی وضعیت چک با نقطهٔ رنگی. */
export function StatusBadge({ status, className }) {
  const meta = STATUS_META[status] ?? STATUS_META.pending;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border px-2.5 py-1 text-xs font-semibold",
        STATUS_CLASSES[status] ?? STATUS_CLASSES.pending,
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  );
}

const DUE_CLASSES = {
  overdue: "bg-state-error/10 text-state-error-ink",
  today: "bg-state-warning/20 text-state-warning-ink",
  tomorrow: "bg-state-info/10 text-state-info-ink",
  soon: "bg-subtle text-muted-foreground",
};

/** برچسب فاصلهٔ سررسید — فقط برای چک‌های در جریان. */
export function DueChip({ cheque, today, className }) {
  if (!cheque || cheque.status !== "pending") return null;
  const info = dueInfo(cheque.dueDate, today);
  if (!info.label) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-pill px-2 py-0.5 text-[11px] font-semibold tabular-nums",
        DUE_CLASSES[info.kind] ?? DUE_CLASSES.soon,
        className,
      )}
    >
      {info.label}
    </span>
  );
}

/** متن مبلغ رنگی بر اساس جهت چک. */
export function AmountText({ cheque, compact = false, className }) {
  const isIn = cheque.direction === "in";
  return (
    <span
      dir="rtl"
      className={cn(
        "whitespace-nowrap font-bold tabular-nums",
        isIn ? "text-state-success-ink" : "text-state-error-ink",
        className,
      )}
    >
      {compact ? formatCompact(cheque.amount) : formatToman(cheque.amount)}
    </span>
  );
}

/** نشان نوع چک — دریافتی/پرداختی با آیکن ورود/خروج پول. */
export function DirectionBadge({ direction, className }) {
  const isIn = direction === "in";
  const Icon = isIn ? ArrowDownLeft : ArrowUpRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-pill px-2 py-0.5 text-xs font-semibold",
        isIn ? "bg-state-success/10 text-state-success-ink" : "bg-state-error/10 text-state-error-ink",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {isIn ? "دریافتی" : "پرداختی"}
    </span>
  );
}

/** تاریخ سررسید به شمسی — ستون تاریخ جداول. */
export function DueDateText({ cheque, className }) {
  if (!cheque?.dueDate) return <span className="text-muted-foreground">—</span>;
  return <span className={cn("tabular-nums", className)}>{formatJalali(cheque.dueDate)}</span>;
}

/** نوار اطلاع دادهٔ نمونه — فقط وقتی بک‌اند در دسترس نیست. */
export function DemoNotice({ className }) {
  return (
    <p
      role="note"
      className={cn(
        "rounded-surface border border-state-warning/40 bg-state-warning/10 px-3 py-2 text-xs text-state-warning-ink",
        className,
      )}
    >
      داده‌های نمونه نمایش داده می‌شود — تا زمان اتصال به سرور، تغییرات در همین
      مرورگر ذخیره می‌شود.
    </p>
  );
}

/** کارت آمار داشبورد با آیکن. */
export function StatCard({ icon, label, value, hint, tone = "default", className }) {
  const toneClass =
    tone === "danger"
      ? "bg-state-error/10 text-state-error-ink"
      : tone === "success"
        ? "bg-state-success/10 text-state-success-ink"
        : tone === "warning"
          ? "bg-state-warning/15 text-state-warning-ink"
          : "bg-subtle text-muted-foreground";
  const Icon = icon;
  return (
    <div className={cn("rounded-surface border bg-card p-4 shadow-sm", className)}>
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className={cn("grid size-9 shrink-0 place-items-center rounded-control", toneClass)}>
          <Icon className="size-4.5" />
        </span>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </div>
      <p className="mt-3 text-lg font-extrabold tabular-nums">{value}</p>
      {hint ? <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

/** حالت خالی با آیکن و دکمهٔ اقدام. */
export function EmptyState({ icon, title, description, action, className }) {
  const Icon = icon;
  return (
    <div className={cn("flex flex-col items-center gap-3 rounded-surface border border-dashed bg-card px-6 py-12 text-center", className)}>
      {Icon ? (
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-pill bg-subtle text-muted-foreground">
          <Icon className="size-7" />
        </span>
      ) : null}
      <p className="text-base font-bold">{title}</p>
      {description ? (
        <p className="max-w-sm text-sm leading-6 text-muted-foreground">{description}</p>
      ) : null}
      {action}
    </div>
  );
}

/** اسکلتون بارگذاری — بلوک‌های پالس‌دار. */
export function SkeletonBlock({ className }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-surface bg-subtle", className)} />;
}
