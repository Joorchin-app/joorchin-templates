import { useEffect, useId, useMemo, useRef, useState } from "react";
import UIkit from "uikit";

/**
 * Museum-grade hairline dropdown powered by UIkit.dropdown.
 * Preserves Monograph Atelier's zero-card brutalist aesthetic across all themes.
 */
export default function AtelierDropdown({
  id,
  name,
  value,
  options,
  onChange,
  placeholder = "",
  disabled = false,
  invalid = false,
  dir,
  className = "",
}) {
  const fallbackId = useId();
  const triggerId = id || fallbackId;
  const dropRef = useRef(null);
  const triggerRef = useRef(null);
  const instanceRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const normalizedOptions = useMemo(
    () =>
      options.map((opt, index) => {
        if (typeof opt === "string") {
          return {
            value: opt,
            label: opt,
            code: String(index + 1).padStart(2, "0"),
          };
        }
        return {
          value: opt.value,
          label: opt.label,
          code: opt.code ?? String(index + 1).padStart(2, "0"),
        };
      }),
    [options]
  );

  const selectedOption = useMemo(
    () => normalizedOptions.find((opt) => opt.value === value) || normalizedOptions[0] || null,
    [normalizedOptions, value]
  );

  useEffect(() => {
    const el = dropRef.current;
    if (!el) return undefined;

    const instance = UIkit.dropdown(el, {
      mode: "click",
      pos: "bottom-justify",
      offset: 0,
      flip: true,
      animation: "uk-animation-slide-top-small",
      duration: 220,
    });
    instanceRef.current = instance;

    const handleShow = () => setIsOpen(true);
    const handleHide = () => setIsOpen(false);
    el.addEventListener("show", handleShow);
    el.addEventListener("hide", handleHide);

    return () => {
      el.removeEventListener("show", handleShow);
      el.removeEventListener("hide", handleHide);
      instance?.$destroy?.();
      instanceRef.current = null;
    };
  }, []);

  function handleSelect(nextValue) {
    onChange?.(nextValue);
    instanceRef.current?.hide(false);
    triggerRef.current?.focus();
  }

  return (
    <div className={`uk-inline atelier-dropdown-wrap ${isOpen ? "is-open" : ""} ${className}`.trim()}>
      {name ? <input type="hidden" name={name} value={value ?? ""} /> : null}
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className="atelier-dropdown-trigger"
        dir={dir}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={invalid || undefined}
      >
        <span className="atelier-dropdown-value">
          {selectedOption?.code ? (
            <span className="atelier-dropdown-code">{selectedOption.code}</span>
          ) : null}
          <span className="atelier-dropdown-label">
            {selectedOption?.label ?? placeholder}
          </span>
        </span>
        <span className="atelier-dropdown-chevron" aria-hidden="true">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.5 4.5L6 8L9.5 4.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="square"
            />
          </svg>
        </span>
      </button>

      <div
        ref={dropRef}
        className="uk-dropdown atelier-uk-dropdown"
        role="listbox"
        aria-labelledby={triggerId}
        dir={dir}
      >
        <ul className="uk-nav uk-dropdown-nav atelier-uk-dropdown-nav">
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} className={isSelected ? "uk-active" : undefined}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className="atelier-dropdown-option"
                  onClick={() => handleSelect(opt.value)}
                >
                  <span className="atelier-dropdown-option-main">
                    {opt.code ? <span className="atelier-dropdown-code">{opt.code}</span> : null}
                    <span className="atelier-dropdown-option-label">{opt.label}</span>
                  </span>
                  <span className="atelier-dropdown-mark" aria-hidden="true">
                    {isSelected ? "ACTIVE" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
