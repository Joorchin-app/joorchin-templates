import { useSearchParams } from "@/lib/router";
import { getCategories, getProducts } from "@/lib/data";
import ProductsBrowser from "@/components/ProductsBrowser";
import PageHero from "@/components/PageHero";

export default function ProductsPage() {
  const sp = useSearchParams();
  const products = getProducts();
  const categories = getCategories();

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10">
      <PageHero
        eyebrow={<>توزین روزانه · {new Date().toLocaleDateString("fa-IR")}</>}
        title={
          <>
            پیشخوان <span className="outline-fire">محصولات</span>
          </>
        }
        lead="همهٔ اقلام همان روز تازه می‌شوند. وزن و بسته‌بندی را خودتان انتخاب کنید؛ قیمت نمایش‌داده‌شده برای همان بسته است و تخفیف پلکانی خودکار در فاکتور اعمال می‌شود."
      />

      <ProductsBrowser
        products={products}
        categories={categories}
        initialCat={sp.get("cat") ?? "all"}
        initialQuery={sp.get("q") ?? ""}
      />
    </div>
  );
}
