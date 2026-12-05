import { useState } from "react";

const THEMES = [
  { id: "noir", label: "NOIR" },
  { id: "swiss", label: "SWISS GALLERY" },
  { id: "monograph", label: "WARM MONOGRAPH" },
];

function getInitialTheme() {
  if (typeof document === "undefined") return "noir";
  const current = document.body.getAttribute("data-theme");
  return current === "swiss" || current === "monograph" || current === "noir" ? current : "noir";
}

export default function ThemeDock() {
  const [theme, setTheme] = useState(getInitialTheme);

  function apply(next) {
    setTheme(next);
    document.body.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("monograph_theme", next);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="theme-dock" role="group" aria-label="انتخاب تم گالری">
      {THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={theme === item.id}
          onClick={() => apply(item.id)}
          title={`تم ${item.label}`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
