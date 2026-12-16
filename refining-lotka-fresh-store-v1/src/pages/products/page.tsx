import { useSearchParams } from "react-router-dom";
import { ProductBrowser } from "@/components/ProductBrowser";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHeader } from "@/components/States";
import { useStore } from "@/lib/store";

export default function ProductsPage() {
  const [params] = useSearchParams();
  const { categories } = useStore();
  const category = params.get("category") ?? "";

  return (
    <>
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="پیشخوان امروز"
          title="همهٔ چیزهایی که روی یخ هستند"
          intro="موجودی لحظه‌ای است؛ آنچه تمام شود همان روز از فهرست حذف می‌شود. سفارش تا ساعت ۱۸ همان روز تحویل داده می‌شود."
        />
        <div className="mx-auto w-full max-w-6xl px-5 py-10">
          <ProductBrowser categories={categories} initialCategory={category} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
