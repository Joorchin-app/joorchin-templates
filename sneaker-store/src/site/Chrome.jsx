import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import config from "./config.json";
import { text, words } from "./shared";
import "./template.css";
export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(`${config.slug}:language`) === "fa"
        ? "fa"
        : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("is-fa", lang === "fa");
    document.title = text(config.brand, lang);
    try {
      localStorage.setItem(`${config.slug}:language`, lang);
    } catch {
      /* storage is optional */
    }
  }, [lang]);
  return [lang, setLang];
}
export default function Chrome({ children, lang, setLang, workspace = false }) {
  const t = words[lang];
  const toggle = (
    <Button
      variant="outline"
      type="button"
      aria-label={t.language}
      onClick={() => setLang(lang === "en" ? "fa" : "en")}
    >
      {lang === "en" ? "فارسی" : "English"}
    </Button>
  );
  return (
    <div
      className={`template ${workspace ? "workspace" : ""} ${lang === "fa" ? "is-fa" : ""}`}
      style={{ "--accent": config.accent }}
      dir={lang === "fa" ? "rtl" : "ltr"}
    >
      <a className="skip" href="#main">
        {t.explore}
      </a>
      <header className="masthead">
        <Link className="brand" to="/">
          {text(config.brand, lang)}
          <span className="brand-dot">✳</span>
        </Link>
        <nav aria-label={t.home}>
          <Link to="/">{t.home}</Link>
          <a href="#main">{workspace ? t.view : t.explore}</a>
          {!workspace && <a href="#contact">{t.contact}</a>}
          {toggle}
        </nav>
      </header>
      {children}
      <footer>
        <div>
          <Link className="brand" to="/">
            {text(config.brand, lang)}
          </Link>
          <p>{t.preview}</p>
        </div>
        {toggle}
      </footer>
    </div>
  );
}
