import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import UIkit, { type UIkitDropdownInstance } from "uikit";
import { cn } from "@/utils/cn";

export interface UkSelectOption {
  value: string;
  label: string;
}

interface UkSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: UkSelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  triggerClassName?: string;
  prefix?: string;
  icon?: React.ReactNode;
}

/** UIkit-powered dropdown select styled with the industrial graphite & yellow design system. */
export default function UkSelect({
  value,
  onChange,
  options,
  placeholder = "انتخاب کنید",
  ariaLabel,
  className,
  triggerClassName,
  prefix,
  icon,
}: UkSelectProps) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<UIkitDropdownInstance | null>(null);
  const [open, setOpen] = useState(false);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const dropEl = dropRef.current;
    const triggerEl = triggerRef.current;
    if (!dropEl || !triggerEl) return;

    const instance = UIkit.dropdown(dropEl, {
      mode: "click",
      pos: "bottom-justify",
      offset: 6,
      flip: true,
      animation: "uk-animation-slide-top-small",
      duration: 180,
      container: false,
      toggle: triggerEl,
    });
    instanceRef.current = instance;

    const offShow = UIkit.util.on(dropEl, "show", () => setOpen(true));
    const offHide = UIkit.util.on(dropEl, "hide", () => setOpen(false));

    return () => {
      offShow();
      offHide();
      instance.$destroy(false);
      instanceRef.current = null;
    };
  }, []);

  function selectOption(nextValue: string) {
    onChange(nextValue);
    instanceRef.current?.hide(false);
    triggerRef.current?.focus();
  }

  function handleOptionKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const buttons = dropRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]');
    if (!buttons || buttons.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      buttons[(index + 1) % buttons.length].focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      buttons[(index - 1 + buttons.length) % buttons.length].focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      buttons[0].focus();
    } else if (e.key === "End") {
      e.preventDefault();
      buttons[buttons.length - 1].focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      instanceRef.current?.hide(false);
      triggerRef.current?.focus();
    }
  }

  function handleTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        instanceRef.current?.show();
      }
      window.requestAnimationFrame(() => {
        const active =
          dropRef.current?.querySelector<HTMLButtonElement>('[role="option"][aria-selected="true"]') ??
          dropRef.current?.querySelector<HTMLButtonElement>('[role="option"]');
        active?.focus();
      });
    }
  }

  return (
    <div className={cn("relative w-full", className)}>
      <button
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-label={ariaLabel}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "flex w-full items-center justify-between gap-2.5 rounded-xl border bg-brand-surface px-3.5 py-3 text-right text-sm text-white transition-all duration-150 focus:outline-none",
          open
            ? "border-brand-yellow ring-2 ring-brand-yellow/25"
            : "border-white/15 hover:border-white/30 focus-visible:border-brand-yellow focus-visible:ring-2 focus-visible:ring-brand-yellow/25",
          triggerClassName,
        )}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {icon && <span className="shrink-0 text-brand-yellow/90">{icon}</span>}
          {prefix && <span className="shrink-0 text-gray-400">{prefix}</span>}
          <span className={cn("truncate font-medium", !selected && "text-gray-400")}>
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200",
            open && "rotate-180 text-brand-yellow",
          )}
        />
      </button>

      <div
        ref={dropRef}
        id={`${id}-listbox`}
        role="listbox"
        aria-labelledby={`${id}-trigger`}
        dir="rtl"
        className="uk-dropdown uk-select-dropdown"
      >
        <ul className="uk-nav uk-dropdown-nav">
          {options.map((option, idx) => {
            const isSelected = option.value === value;
            return (
              <li key={option.value} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => selectOption(option.value)}
                  onKeyDown={(e) => handleOptionKeyDown(e, idx)}
                  className="uk-select-option"
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && <Check className="h-4 w-4 shrink-0 text-brand-yellow" strokeWidth={2.5} />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
