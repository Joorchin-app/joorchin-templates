import ShopCatalogue from "@/components/nursery/ShopCatalogue";
import { image } from "@/lib/images";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

export default function Shop() {
  return (
    <>
      <SeoHead
        title="فروشگاه گیاه | جوانه‌زار"
        description="خرید گیاه آپارتمانی، نهال، خاک و گلدان از نهالستان جوانه‌زار؛ قیمت و موجودی زنده از فروشگاه، با جست‌وجو، فیلتر دسته‌بندی و مرتب‌سازی قیمت."
        ogImage={image("greenhouse-hero", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "فروشگاه" }]} />
      <ShopCatalogue
        heading="فروشگاه گیاه جوانه‌زار"
        intro="گیاه سالم با قیمت و موجودی لحظه‌ای فروشگاه. جست‌وجو کنید، بر اساس دسته یا موجودی فیلتر کنید و بر حسب قیمت یا تازه‌ترین‌ها مرتب کنید؛ مبلغ نهایی هنگام تسویه توسط سرور محاسبه می‌شود."
      />
    </>
  );
}
