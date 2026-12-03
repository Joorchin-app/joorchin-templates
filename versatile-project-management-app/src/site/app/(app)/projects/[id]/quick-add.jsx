"use client";
import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/site/lib/utils";
import { useTerms } from "@/site/components/terms";
function QuickAdd({
  onAdd,
  className,
  label
}) {
  const terms = useTerms();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const ref = useRef(null);
  if (!open) {
    return <button
      onClick={() => setOpen(true)}
      className={cn(
        "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-slate-500 transition hover:bg-slate-200/60 hover:text-slate-800",
        className
      )}
    >
        <Plus className="h-4 w-4" /> {label ?? `Add ${terms.taskLower}`}
      </button>;
  }
  return <form
    className={className}
    onSubmit={(e) => {
      e.preventDefault();
      const t = value.trim();
      if (!t) return;
      onAdd(t);
      setValue("");
      ref.current?.focus();
    }}
  >
      <input
    ref={ref}
    autoFocus
    value={value}
    onChange={(e) => setValue(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setValue("");
      }
    }}
    onBlur={() => {
      if (!value.trim()) setOpen(false);
    }}
    placeholder={`${terms.task} title \u2014 press Enter`}
    className="w-full rounded-lg border border-indigo-400 bg-white px-3 py-2 text-sm shadow-sm outline-none ring-2 ring-indigo-500/20 placeholder:text-slate-400"
    maxLength={300}
  />
    </form>;
}
export {
  QuickAdd
};
