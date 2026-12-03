import { useSearchParams } from "@/site/lib/router";
import { getCategories, getProducts } from "@/site/lib/data";
import ProductsBrowser from "@/site/components/ProductsBrowser";
import PageHero from "@/site/components/PageHero";
function ProductsPage() {
  const sp = useSearchParams();
  const products = getProducts();
  const categories = getCategories();
  return <div className="mx-auto max-w-[1400px] px-4 py-10">
      <PageHero
    eyebrow={<>توزین روزانه · {(/* @__PURE__ */ new Date()).toLocaleDateString("fa-IR")}</>}
    title={<>
            پیشخوان <span className="outline-fire">محصولات</span>
          </>}
    lead="همهٔ اقلام همان روز تازه می‌شوند. وزن و بسته‌بندی را خودتان انتخاب کنید؛ قیمت نمایش‌داده‌شده برای همان بسته است و تخفیف پلکانی خودکار در فاکتور اعمال می‌شود."
  />

      <ProductsBrowser
    products={products}
    categories={categories}
    initialCat={sp.get("cat") ?? "all"}
    initialQuery={sp.get("q") ?? ""}
  />
    </div>;
}
export {
  ProductsPage as default
};
