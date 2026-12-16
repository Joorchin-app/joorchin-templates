import type { ReactNode } from "react";

export function AdminHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b-2 border-pine pb-5">
      <div>
        <span className="eyebrow text-persimmon">{eyebrow}</span>
        <h1 className="mt-2.5 font-display text-[clamp(1.5rem,3.4vw,2.2rem)] leading-tight text-pine">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-soft">{description}</p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function Field({
  label,
  hint,
  children,
  span,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  span?: boolean;
}) {
  return (
    <label className={`grid gap-1.5 ${span ? "sm:col-span-2" : ""}`}>
      <span className="eyebrow text-ink-faint">{label}</span>
      {children}
      {hint && <span className="text-[0.72rem] text-ink-faint">{hint}</span>}
    </label>
  );
}

export function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-2.5 border-2 px-3 py-2 text-sm font-bold transition-colors ${
        checked
          ? "border-pine bg-pine text-kraft"
          : "border-kraft-line bg-paper text-ink-faint"
      }`}
    >
      <span
        className={`grid h-4 w-4 place-items-center rounded-full border ${
          checked ? "border-kraft bg-persimmon" : "border-ink-faint"
        }`}
      >
        {checked && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      </span>
      {label}
    </button>
  );
}

export function Notice({ kind, children }: { kind: "error" | "success"; children: ReactNode }) {
  return (
    <p
      role={kind === "error" ? "alert" : "status"}
      className={`border-r-4 px-3 py-2 text-sm ${
        kind === "error"
          ? "border-danger bg-danger/10 text-danger"
          : "border-pine bg-pine/10 text-pine"
      }`}
    >
      {children}
    </p>
  );
}

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="border border-dashed border-kraft-line bg-kraft/50 px-6 py-14 text-center">
      <p className="font-display text-xl text-pine">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-ink-soft">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export async function attempt<T>(operation: Promise<T>) {
  try {
    return { ok: true as const, data: await operation };
  } catch (e) {
    return { ok: false as const, error: e instanceof Error ? e.message : "خطای ارتباط با سرور" };
  }
}
