"use client";

import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

export function Panel({
  title,
  description,
  actions,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-line bg-paper ${className}`}>
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h2 className="font-heading text-base font-bold">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-[0.82rem] text-ink-soft">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Field({
  label,
  hint,
  children,
  required,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.78rem] font-bold text-ink-soft">
        {label}
        {required ? <span className="text-clay"> *</span> : null}
      </span>
      {children}
      {hint ? <span className="mt-1 block text-[0.72rem] text-ink-soft">{hint}</span> : null}
    </label>
  );
}

const control =
  "w-full rounded-lg border border-line bg-ice/50 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-deep placeholder:text-ink-soft/70";

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${control} ${props.className ?? ""}`} />;
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3 text-sm"
    >
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-deep" : "bg-line"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "right-0.5" : "right-[1.375rem]"
          }`}
        />
      </span>
      <span className="text-ink-soft">{label}</span>
    </button>
  );
}

export function Notice({
  tone = "ok",
  children,
}: {
  tone?: "ok" | "error";
  children: ReactNode;
}) {
  if (!children) return null;
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`mb-4 rounded-lg px-4 py-3 text-sm ${
        tone === "ok" ? "bg-deep/10 text-deep" : "bg-clay/10 text-clay"
      }`}
    >
      {children}
    </p>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: string }) {
  const styles =
    tone === "green"
      ? "bg-deep/10 text-deep"
      : tone === "clay"
        ? "bg-clay/12 text-clay"
        : "bg-ice-deep text-ink-soft";
  return (
    <span className={`num inline-block rounded-full px-2.5 py-1 text-[0.72rem] font-bold ${styles}`}>
      {children}
    </span>
  );
}

export function EmptyRow({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-line px-4 py-8 text-center text-sm text-ink-soft">
      {children}
    </p>
  );
}

export function RowSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-12 animate-pulse rounded-lg bg-ice-deep" />
      ))}
    </div>
  );
}

export const inputClass = control;
