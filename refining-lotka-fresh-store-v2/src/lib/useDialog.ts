import { useEffect, useRef } from "react";

/**
 * Minimal modal behaviour shared by the cart drawer and admin form dialogs:
 * Escape closes, Tab is trapped inside the panel, body scroll is locked,
 * focus moves into the panel on open and returns to the trigger on close.
 * Returns a ref to attach to the panel element.
 *
 * The panel may mount one render after `open` flips (the drawer keeps
 * itself mounted briefly for its exit transition), so the panel is always
 * read through the ref at event/focus time rather than captured once.
 */
export function useDialog<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T | null>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusables = () => {
      const panel = ref.current;
      return panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => el.offsetParent !== null || el === panel)
        : [];
    };

    // Focus the panel's first control as soon as it exists (retry for a few
    // frames while an exit-transition mount handshake completes).
    let frames = 0;
    let raf = 0;
    const tryFocus = () => {
      const panel = ref.current;
      if (panel) {
        const target =
          panel.querySelector<HTMLElement>("[data-autofocus]") ?? focusables()[0] ?? panel;
        target?.focus?.();
        return;
      }
      if (++frames < 20) raf = requestAnimationFrame(tryFocus);
    };
    raf = requestAnimationFrame(tryFocus);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab" || !ref.current) return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
    };
  }, [open]);

  return ref;
}
