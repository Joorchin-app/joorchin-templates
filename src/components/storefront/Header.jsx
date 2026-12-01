/**
 * tazeh market — site header.
 *
 * Brand mark, in-page nav, language toggle, and the cart button (which opens
 * the cart drawer). The cart count comes from `useCart()` — server-owned.
 */

import { useLanguage } from "./LanguageContext";
import { useCart } from "@/lib/cart-context";
import { Bag, Menu, Close, Fish } from "@/lib/icons";

const NAV = [
  { id: "shop", labelEn: "Shop", labelFa: "فروشگاه" },
  { id: "plans", labelEn: "Plans", labelFa: "برنامه‌ها" },
  { id: "recipes", labelEn: "Recipes", labelFa: "روش‌پخت" },
  { id: "faq", labelEn: "FAQ", labelFa: "پرسش‌وپاسخ" },
];

export default function Header({ onOpenCart, onNavigate }) {
  const { lang, toggle, L } = useLanguage();
  const { count } = useCart();

  function go(id) {
    onNavigate?.(`#${id}`);
  }

  return (
    <header className="tazeh-header">
      <div className="tazeh-container tazeh-header-inner">
        <a href="#top" className="tazeh-brand" onClick={(e) => { e.preventDefault(); onNavigate?.("#top"); }}>
          <span className="tazeh-brand-mark">
            <Fish size={22} />
          </span>
          <span>tazeh</span>
        </a>

        <nav className="tazeh-nav" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); go(item.id); }}>
              {L(item.labelEn, item.labelFa)}
            </a>
          ))}
        </nav>

        <div className="tazeh-header-actions">
          <button
            type="button"
            className="tazeh-icon-btn"
            onClick={toggle}
            aria-label={lang === "fa" ? "Change to English" : "تبدیل به فارسی"}
            title={lang === "fa" ? "English" : "فارسی"}
          >
            {lang === "fa" ? "EN" : "FA"}
          </button>
          <button
            type="button"
            className="tazeh-icon-btn"
            onClick={() => onOpenCart?.()}
            aria-label={L("Open cart", "باز کردن سبد خرید")}
          >
            <Bag size={22} />
            {count > 0 ? <span className="tazeh-cart-count">{count}</span> : null}
          </button>
          <button
            type="button"
            className="tazeh-icon-btn"
            onClick={() => onNavigate?.("#shop")}
            aria-label={L("Menu", "منو")}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
