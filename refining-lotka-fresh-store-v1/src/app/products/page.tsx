import { ProductBrowser } from "@/components/ProductBrowser";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageHeader } from "@/components/States";
import { listCategories } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "محصولات",
  description: "ماهی، میگو، مرغ بومی و گوشت تازهٔ لوتکا — روی یخِ امروز، لاهیجان.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  let categories: Awaited<ReturnType<typeof listCategories>> = [];
  let failure = "";
  try {
    categories = await listCategories(true);
  } catch (err) {
    failure = err instanceof Error ? err.message : "دسته‌بندی‌ها بارگذاری نشدند.";
  }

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
          {failure ? (
            <div
              role="alert"
              className="rounded-2xl border border-line bg-paper p-8 text-center text-sm text-ink-soft"
            >
              {failure}
            </div>
          ) : (
            <ProductBrowser categories={categories} initialCategory={category ?? ""} />
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
