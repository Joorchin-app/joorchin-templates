import { SeoHead } from "@/seo/SeoHead";
import { SiteShell } from "@/components/petcare/SiteShell";
import { ShopPage } from "@/components/petcare/ShopPage";
import { ROUTES } from "@/content/petcare";

const TITLE = "لوازم جانبی حیوانات خانگی";
const DESCRIPTION =
  "اسباب‌بازی، قلاده، جای خواب، ظرف غذا و لوازم بهداشتی سگ و گربه؛ انتخاب‌شده برای دوام، ایمنی و راحتی دوست پشمالوی شما.";

/** `/accessories` — toys, collars, beds, bowls and hygiene. */
export default function Accessories() {
  return (
    <SiteShell>
      {({ catalog, wishlist, query, setQuery, onAdd, onQuickView }) => (
        <>
          <SeoHead title={`${TITLE} | پتی‌پا`} description={DESCRIPTION} />
          <main id="main">
            <ShopPage
              eyebrow="برای بازی، خواب و بهداشت"
              title={TITLE}
              description={DESCRIPTION}
              baseGroup="accessories"
              petTabs={[
                { id: "dog", label: "سگ" },
                { id: "cat", label: "گربه" },
                { id: "bird", label: "پرندگان" },
              ]}
              catalog={catalog}
              wishlist={wishlist}
              query={query}
              onClearQuery={() => setQuery("")}
              onAdd={onAdd}
              onQuickView={onQuickView}
              crossLink={{ href: ROUTES.dryFood, label: "غذای خشک" }}
            />
          </main>
        </>
      )}
    </SiteShell>
  );
}
