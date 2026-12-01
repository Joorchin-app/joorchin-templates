import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LanguageProvider } from "@/morrow/components/language-provider";
import { StoreProvider } from "@/morrow/components/storefront";
import { image } from "@/lib/images";
export default function Layout({ children }) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    let attempts = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) target.scrollIntoView();
      if (target || ++attempts >= 40) window.clearInterval(timer);
    }, 50);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return <div className="morrow-site" style={{ "--morrow-shop-image": 'url("' + image("photo_6963769") + '")' }}><LanguageProvider><StoreProvider>{children}</StoreProvider></LanguageProvider></div>;
}
