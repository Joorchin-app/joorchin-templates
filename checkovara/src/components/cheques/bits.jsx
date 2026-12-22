/**
 * قطعات نمایشی مشترک چک‌ها — نشان وضعیت، برچسب سررسید، مبلغ، نوع، کارت آمار،
 * حالت خالی با ماسکات و اسکلتون.
 */

import { Link } from "react-router-dom";
import { ArrowDownLeft, ArrowUpRight, ChevronLeft, FlaskConical } from "lucide-react";
import { Mascot } from "@/components/brand/Mascot.jsx";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber.jsx";
import { formatCompact, formatToman } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import { formatJalali } from "@/lib/jalali";
import { STATUS_META } from "@/lib/cheques";
import { dueInfo } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_CLASSES = {
  pending: "bg-state-warning/12 text-state-warning-ink ring-state-warning/30",
  cleared: "bg-state-success/12 text-state-success-ink ring-state-success/30",
  bounced: "bg-state-error/10 text-state-error-ink ring-state-error/30",
  cancelled: "bg-neutral-100 text-muted-foreground ring-neutral-300/70",
};

/** نشان رنگی وضعیت چک با نقطهٔ رنگی (نقطهٔ «در جریان» می‌تپد). */
export function StatusBadge({ status, className }) {
  const meta = STATUS_META[status] ?? STATUS_META.pending;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset",
        STATUS_CLASSES[status] ?? STATUS_CLASSES.pending,
        className,
      )}
    >
      <span aria-hidden="true" className="relative flex size-1.5">
        {status === "pending" ? (
          <span className="cv-ping absolute inset-0 rounded-full bg-current" />
        ) : null}
        <span className="relative size-1.5 rounded-full bg-current" />
      </span>
      {meta.label}
    </span>
  );
}

const DUE_CLASSES = {
  overdue: "bg-state-error text-white",
  today: "bg-state-warning text-navy-900",
  tomorrow: "bg-state-info/12 text-state-info-ink",
  soon: "bg-neutral-100 text-neutral-700",
};

/** برچسب فاصلهٔ سررسید — فقط برای چک‌های در جریان. */
export function DueChip({ cheque, today, className }) {
  if (!cheque || cheque.status !== "pending") return null;
  const info = dueInfo(cheque.dueDate, today);
  if (!info.label) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums",
        DUE_CLASSES[info.kind] ?? DUE_CLASSES.soon,
        className,
      )}
    >
      {info.label}
    </span>
  );
}

/** متن مبلغ رنگی بر اساس جهت چک. */
export function AmountText({ cheque, compact = false, className, signed = false }) {
  const isIn = cheque.direction === "in";
  return (
    <span
      dir="rtl"
      className={cn(
        "whitespace-nowrap font-black tabular-nums tracking-tight",
        isIn ? "text-state-success-ink" : "text-navy-900",
        className,
      )}
    >
      {signed ? (isIn ? "+ " : "− ") : null}
      {compact ? formatCompact(cheque.amount) : formatToman(cheque.amount)}
    </span>
  );
}

/** دایرهٔ آیکن جهت چک — فلش ورود (سبز) یا خروج (سرمه‌ای با ستارهٔ قرمز). */
export function DirectionIcon({ direction, className }) {
  const isIn = direction === "in";
  const Icon = isIn ? ArrowDownLeft : ArrowUpRight;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-2xl",
        isIn ? "bg-brand-50 text-brand-700" : "bg-neutral-100 text-navy-900",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={2.4} />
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
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-bold",
        isIn ? "bg-brand-50 text-brand-700" : "bg-neutral-100 text-navy-900",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-3.5" strokeWidth={2.4} />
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
        "flex items-center gap-2.5 rounded-2xl border border-dashed border-state-warning/50 bg-state-warning/8 px-3.5 py-2.5 text-xs leading-6 text-state-warning-ink",
        className,
      )}
    >
      <FlaskConical aria-hidden="true" className="size-4 shrink-0" />
      <span>
        <b className="font-bold">حالت نمایشی:</b> داده‌های نمونه نمایش داده می‌شود و تا اتصال به سرور، تغییرات
        در همین مرورگر ذخیره می‌شود.
      </span>
    </p>
  );
}

const TONES = {
  danger: { chip: "bg-state-error/10 text-state-error-ink", bar: "bg-state-error" },
  success: { chip: "bg-brand-50 text-brand-700", bar: "bg-brand-500" },
  warning: { chip: "bg-state-warning/15 text-state-warning-ink", bar: "bg-state-warning" },
  default: { chip: "bg-neutral-100 text-muted-foreground", bar: "bg-neutral-300" },
};

/** کارت آمار داشبورد با شمارندهٔ متحرک و پیوند اختیاری. */
export function StatCard({ icon, label, count = 0, sum = 0, emptyHint, unit = "چک", tone = "default", to, className }) {
  const Icon = icon;
  const t = TONES[tone] ?? TONES.default;
  const body = (
    <>
      <span aria-hidden="true" className={cn("absolute inset-x-5 top-0 h-1 rounded-b-full opacity-80", t.bar)} />
      <div className="flex items-center justify-between gap-2">
        <span aria-hidden="true" className={cn("grid size-10 shrink-0 place-items-center rounded-xl", t.chip)}>
          <Icon className="size-5" />
        </span>
        {to ? (
          <ChevronLeft
            aria-hidden="true"
            className="size-4 text-muted-foreground opacity-0 transition-[opacity,transform] duration-200 group-hover:-translate-x-1 group-hover:opacity-100"
          />
        ) : null}
      </div>
      <p className="mt-4 text-sm font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-black tabular-nums tracking-tight">
        <AnimatedNumber value={count} format={(n) => faNum(Math.round(n))} />
        <span className="ms-1 text-sm font-bold text-muted-foreground">{unit}</span>
      </p>
      <p className="mt-1 text-xs font-medium text-muted-foreground tabular-nums">
        {count ? formatCompact(sum) : emptyHint}
      </p>
    </>
  );
  const cls = cn(
    "group relative block overflow-hidden rounded-[1.25rem] border border-border/70 bg-card p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-border hover:shadow-md",
    className,
  );
  return to ? (
    <Link to={to} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** حالت خالی — با ماسکات (پیش‌فرض) یا آیکن. */
export function EmptyState({ icon, title, description, action, className, mascot = false }) {
  const Icon = icon;
  return (
    <div
      className={cn(
        "relative flex flex-col items-center gap-3 overflow-hidden rounded-[1.5rem] border border-dashed border-neutral-300 bg-card px-6 py-10 text-center",
        className,
      )}
    >
      {mascot ? (
        <Mascot size="sm" className="-mb-2 w-44" />
      ) : Icon ? (
        <span aria-hidden="true" className="grid size-14 place-items-center rounded-2xl bg-neutral-100 text-muted-foreground">
          <Icon className="size-7" />
        </span>
      ) : null}
      <p className="text-base font-black">{title}</p>
      {description ? <p className="max-w-sm text-sm leading-7 text-muted-foreground">{description}</p> : null}
      {action}
    </div>
  );
}

/** اسکلتون بارگذاری — بلوک‌های درخشان. */
export function SkeletonBlock({ className }) {
  return <div aria-hidden="true" className={cn("cv-skeleton rounded-[1.25rem]", className)} />;
}

/** سرتیتر بخش با پیوند اختیاری. */
export function SectionHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn("mb-4 flex flex-wrap items-end justify-between gap-2", className)}>
      <div>
        <h2 className="text-lg font-black tracking-tight sm:text-xl">{title}</h2>
        {subtitle ? <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}
