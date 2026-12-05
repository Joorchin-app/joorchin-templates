import { useEffect, useState } from "react";

const THEMES = [
  { id: "noir", label: "NOIR" },
  { id: "swiss", label: "SWISS GALLERY" },
  { id: "monograph", label: "WARM MONOGRAPH" },
];

export default function ThemeDock() {
  const [theme, setTheme] = useState("noir");

  useEffect(() => {
    const current = document.body.getAttribute("data-theme");
    if (current === "swiss" || current === "monograph" || current === "noir") {
      setTheme(current);
    }
  }, []);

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
