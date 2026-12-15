import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/lib/cart-context";
import Newsletter from "./Newsletter";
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
  const cart = useContext(CartContext);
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
          {!workspace && <><Link to="/categories">{lang === "fa" ? "دسته‌بندی" : "Shelves"}</Link><Link to="/authors">{lang === "fa" ? "نویسندگان" : "Authors"}</Link><Link to="/collections">{lang === "fa" ? "مجموعه‌ها" : "Collections"}</Link><Link to="/journal">{lang === "fa" ? "مجله" : "Journal"}</Link><Link to="/contact">{lang === "fa" ? "تماس" : "Contact"}</Link><a href="/shop/cart" className="header-cart">{lang === "fa" ? "سبد" : "Bag"}{cart?.count > 0 ? ` · ${cart.count}` : ""}</a><a href="/shop/account" className="header-cart">{lang === "fa" ? "حساب" : "Account"}</a><a href="/auth/login" className="header-cart">{lang === "fa" ? "ورود" : "Sign in"}</a></>}
          <a href="#main">{workspace ? t.view : t.explore}</a>
          {toggle}
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-top"><div><Link className="brand" to="/">{text(config.brand, lang)}</Link><p>{lang === "fa" ? "کتاب‌هایی برای ذهن‌های کنجکاو." : "A considered bookshop for curious readers."}</p></div><Newsletter /></div>
        <div className="footer-bottom"><span>© Margin Books · {new Date().getFullYear()}</span><div><Link to="/categories">{lang === "fa" ? "قفسه‌ها" : "Browse shelves"}</Link><a href="/shop/account/orders">{lang === "fa" ? "پیگیری سفارش" : "Order history"}</a><Link to="/contact">{lang === "fa" ? "پشتیبانی" : "Support"}</Link><Link to="/faq">FAQ</Link><Link to="/policies/shipping">{lang === "fa" ? "ارسال" : "Shipping"}</Link></div>{toggle}</div>
      </footer>
    </div>
  );
}
