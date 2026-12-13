import { SeoHead } from "@/seo/SeoHead";
import { SiteShell } from "@/components/petcare/SiteShell";
import { ShopPage } from "@/components/petcare/ShopPage";
import { ROUTES } from "@/content/petcare";

const TITLE = "غذای خشک سگ و گربه";
const DESCRIPTION =
  "غذای خشک سگ و گربه با ترکیبات کامل و پروتئین حیوانی؛ مناسب سن، وزن و نیاز غذایی دوست پشمالوی شما، با ارسال سریع به سراسر کشور.";

/** `/dry-food` — the dry-food slice of the catalog (DESIGN.md card + tab styling). */
export default function DryFood() {
  return (
    <SiteShell>
      {({ catalog, wishlist, query, setQuery, onAdd, onQuickView }) => (
        <>
          <SeoHead title={`${TITLE} | پتی‌پا`} description={DESCRIPTION} />
          <main id="main">
            <ShopPage
              eyebrow="غذای کامل و متعادل"
              title={TITLE}
              description={DESCRIPTION}
              baseGroup="dry"
              petTabs={[
                { id: "dog", label: "غذای خشک سگ" },
                { id: "cat", label: "غذای خشک گربه" },
                { id: "bird", label: "دانه و غذای پرندگان" },
                { id: "small-pet", label: "غذای حیوانات کوچک" },
              ]}
              catalog={catalog}
              wishlist={wishlist}
              query={query}
              onClearQuery={() => setQuery("")}
              onAdd={onAdd}
              onQuickView={onQuickView}
              crossLink={{ href: ROUTES.accessories, label: "لوازم جانبی" }}
            />
          </main>
        </>
      )}
    </SiteShell>
  );
}
