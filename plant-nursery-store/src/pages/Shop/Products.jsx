import ShopCatalogue from "@/components/nursery/ShopCatalogue";
import { image } from "@/lib/images";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

export default function ShopProducts() {
  return (
    <>
      <SeoHead
        title="همه محصولات فروشگاه | جوانه‌زار"
        description="فهرست کامل محصولات فروشگاه جوانه‌زار؛ گیاهان آپارتمانی و فضای باز، نهال، گلدان، خاک و ابزار با قیمت و موجودی زنده و امکان خرید آنلاین."
        ogImage={image("pots-shelf", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo
        trail={[
          { name: "خانه", url: "/" },
          { name: "فروشگاه", url: "/shop" },
          { name: "همه محصولات" },
        ]}
      />
      <ShopCatalogue
        heading="همه محصولات فروشگاه"
        intro="از گیاهان آپارتمانی مقاوم تا نهال باغچه و خاک و گلدان؛ هرچه در فروشگاه موجود است با قیمت روز همین‌جا می‌بینید و می‌توانید مستقیم به سبد خرید اضافه کنید."
      />
    </>
  );
}
