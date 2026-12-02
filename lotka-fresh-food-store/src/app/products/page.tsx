import type { Metadata } from "next";
import { getCategories, getProducts } from "@/lib/catalog";
import ProductsBrowser from "@/components/ProductsBrowser";
import PageHero from "@/components/PageHero";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "محصولات",
  description:
    "مرغ، گوشت قرمز، ماهی تازهٔ خزر، میگو و ماهی شور گیلان — با وزن دلخواه و ارسال در لاهیجان.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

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
        initialCat={sp.cat ?? "all"}
        initialQuery={sp.q ?? ""}
      />
    </div>
  );
}
