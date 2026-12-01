"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

type Props = { open: boolean; onClose: () => void; title: string; children: ReactNode; drawer?: boolean; wide?: boolean; closeLabel?: string };

export default function Dialog({ open, onClose, title, children, drawer = false, wide = false, closeLabel = "Close" }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  const titleId = useId();
  useEffect(() => { close.current = onClose; }, [onClose]);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => {
      const first = panel.current?.querySelector<HTMLElement>("[data-autofocus], input, select, textarea");
      (first ?? panel.current)?.focus();
    });
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") close.current();
      if (event.key !== "Tab" || !panel.current) return;
      const elements = Array.from(panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter((el) => el.getClientRects().length > 0);
      if (!elements.length) { event.preventDefault(); panel.current.focus(); return; }
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", handleKey);
      previous?.focus();
    };
  }, [open]);
  if (!open) return null;
  return (
    <div className={`dialog-backdrop ${drawer ? "is-drawer" : ""}`} onMouseDown={(event) => { if (event.target === event.currentTarget) close.current(); }}>
      <div className={`dialog-panel ${drawer ? "drawer-panel" : ""} ${wide ? "dialog-wide" : ""}`} role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panel} tabIndex={-1}>
        <div className="dialog-heading"><h2 id={titleId}>{title}</h2><button className="icon-button close-button" onClick={onClose} aria-label={closeLabel}><X size={21} /></button></div>
        {children}
      </div>
    </div>
  );
}
