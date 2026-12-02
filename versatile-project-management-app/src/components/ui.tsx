"use client";

import { useEffect, type ButtonHTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, ArrowDown, ArrowUp, Check, Equal, X } from "lucide-react";
import { color, COLOR_KEYS, COLORS } from "@/lib/colors";
import { cn, initials } from "@/lib/utils";
import type { MemberT, Priority } from "@/lib/types";

/* ------------------------------ Button ------------------------------ */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
};

export function Button({ variant = "secondary", size = "md", className, ...props }: ButtonProps) {
  const variants = {
    primary: "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 focus-visible:ring-indigo-500",
    secondary:
      "border border-slate-300 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus-visible:ring-indigo-500",
    ghost: "text-slate-600 hover:bg-slate-100 focus-visible:ring-indigo-500",
    danger: "bg-red-600 text-white shadow-sm hover:bg-red-700 focus-visible:ring-red-500",
  };
  const sizes = { sm: "h-8 gap-1.5 px-2.5 text-[13px]", md: "h-9 gap-2 px-3.5 text-sm" };
  return (
    <button
      {...props}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
    />
  );
}

/* ------------------------------ Modal ------------------------------- */

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
      <div onClick={onClose} className="animate-fade absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "animate-pop relative flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl",
          width,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">{title}</h2>
            {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="-mr-1.5 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-3 sm:rounded-b-2xl">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/* ------------------------------ Avatars ----------------------------- */

const avatarSizes = {
  xs: "h-5 w-5 text-[9px]",
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-11 w-11 text-sm",
  xl: "h-14 w-14 text-lg",
};

export function Avatar({
  member,
  size = "sm",
  ring = false,
}: {
  member: Pick<MemberT, "name" | "color"> | null | undefined;
  size?: keyof typeof avatarSizes;
  ring?: boolean;
}) {
  if (!member) {
    return (
      <span
        title="Unassigned"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border border-dashed border-slate-300 text-slate-400",
          avatarSizes[size],
        )}
      >
        ?
      </span>
    );
  }
  return (
    <span
      title={member.name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
        color(member.color).solid,
        avatarSizes[size],
        ring && "ring-2 ring-white",
      )}
    >
      {initials(member.name)}
    </span>
  );
}

export function AvatarStack({ people, max = 4 }: { people: MemberT[]; max?: number }) {
  if (people.length === 0) return null;
  const shown = people.slice(0, max);
  return (
    <div className="flex -space-x-1.5">
      {shown.map((m) => (
        <Avatar key={m.id} member={m} ring />
      ))}
      {people.length > max && (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600 ring-2 ring-white">
          +{people.length - max}
        </span>
      )}
    </div>
  );
}

/* ------------------------- Chips, bars, icons ----------------------- */

export function Chip({ colorKey, children, className }: { colorKey: string; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        color(colorKey).badge,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function StatusDot({ colorKey, className }: { colorKey: string; className?: string }) {
  return <span className={cn("inline-block h-2 w-2 shrink-0 rounded-full", color(colorKey).dot, className)} />;
}

export function ProgressBar({ value, total, colorKey = "indigo", className }: { value: number; total: number; colorKey?: string; className?: string }) {
  const pct = total === 0 ? 0 : Math.round((value / total) * 100);
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-slate-100", className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-500", pct === 100 ? "bg-emerald-500" : color(colorKey).dot)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export const PRIORITIES: { key: Priority; label: string; text: string; badge: string }[] = [
  { key: "low", label: "Low", text: "text-slate-400", badge: "bg-slate-100 text-slate-600" },
  { key: "medium", label: "Medium", text: "text-blue-500", badge: "bg-blue-50 text-blue-700" },
  { key: "high", label: "High", text: "text-orange-500", badge: "bg-orange-50 text-orange-700" },
  { key: "urgent", label: "Urgent", text: "text-red-500", badge: "bg-red-50 text-red-700" },
];

export function priorityMeta(p: Priority) {
  return PRIORITIES.find((x) => x.key === p) ?? PRIORITIES[1];
}

export function PriorityIcon({ priority, className = "h-3.5 w-3.5" }: { priority: Priority; className?: string }) {
  const meta = priorityMeta(priority);
  const Icon = priority === "low" ? ArrowDown : priority === "medium" ? Equal : priority === "high" ? ArrowUp : AlertTriangle;
  return <Icon className={cn(className, meta.text)} aria-label={`${meta.label} priority`} />;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const meta = priorityMeta(priority);
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium", meta.badge)}>
      <PriorityIcon priority={priority} className="h-3 w-3" />
      {meta.label}
    </span>
  );
}

/* ------------------------------ Pickers ----------------------------- */

export function ColorPicker({ value, onChange }: { value: string; onChange: (c: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {COLOR_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          aria-label={key}
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-full transition hover:scale-110",
            COLORS[key].swatch,
            value === key && "ring-2 ring-slate-900 ring-offset-2",
          )}
        >
          {value === key && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
        </button>
      ))}
    </div>
  );
}

/* ----------------------------- Empty state -------------------------- */

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">{icon}</div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
