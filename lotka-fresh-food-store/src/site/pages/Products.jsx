import { useLocation } from "react-router-dom";
import { SeoHead } from "@/seo/SeoHead";
import PageHeader from "@/site/components/PageHeader";
import ProductsBrowser from "@/site/components/ProductsBrowser";
import { useSiteLanguage } from "@/site/lib/i18n";

export default function ProductsPage() {
  const location = useLocation();
  const { locale, t } = useSiteLanguage();
  const params = new URLSearchParams(location.search);
  return (
    <main>
      <SeoHead title={locale === "fa" ? "پیشخوان محصولات لوتکا" : "Shop the Lotka counter"} description={locale === "fa" ? "محصولات منتشرشدهٔ فروشگاه لوتکا، با قیمت و موجودی ثبت‌شده در کاتالوگ جورچین." : "Browse products published in Lotka’s Joorchin Ecommerce catalog."} />
      <PageHeader eyebrow={t("products.eyebrow")} title={t("products.title")} body={t("products.lead")} />
      <div className="site-shell page-content catalog-page-content">
        <ProductsBrowser key={JSON.stringify([params.get("cat") || "", params.get("q") || ""])} initialCategory={params.get("cat") || ""} initialQuery={params.get("q") || ""} />
      </div>
    </main>
  );
}
