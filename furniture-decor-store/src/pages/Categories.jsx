import { useCallback } from "react";
import { ArrowLeft, ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import { listCategories, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { SeoHead } from "@/seo/SeoHead";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { categoryPath } from "@/lib/store-paths";
import { hasPersianText } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";
import { useSdkResource } from "@/lib/use-sdk-resource";

const CATEGORY_IMAGES = ["categoryLounge", "categoryDining", "categoryBedroom"];

export default function CategoriesPage() {
  const loader = useCallback(() => listCategories(), []);
  const resource = useSdkResource(loader);
  const rows = (resource.data || []).filter((category) => hasPersianText(category?.name));

  return (
    <>
      <SeoHead title="دسته‌بندی‌ها | فرم و خانه" description="دسته‌بندی‌های فارسی مبلمان و دکور خانه در فرم و خانه." />
      <main id="main" className="fh-main fh-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>دسته‌بندی‌ها</span></nav>
          <header className="fh-page-heading"><h1>دسته‌بندی‌های خانه</h1><p>از فضایی که بیشتر دوست دارید شروع کنید.</p></header>
          {resource.isLoading ? <LoadingState label="در حال دریافت دسته‌بندی‌ها…" /> : null}
          {!resource.isLoading && resource.error ? <ErrorState message={persianErrorMessage(resource.error, "دسته‌بندی‌های فروشگاه دریافت نشد.")} onRetry={resource.retry} /> : null}
          {!resource.isLoading && !resource.error && rows.length ? (
            <div className="fh-category-list">
              {rows.map((category, index) => {
                const src = category.image || image(CATEGORY_IMAGES[index % CATEGORY_IMAGES.length], { width: 1000, format: "webp" });
                return (
                  <Link className="fh-category-list__item" to={categoryPath(category)} key={category._id || category.slug}>
                    <span className="fh-category-list__image">
                      {src ? <img src={src} alt={`فضای الهام‌گرفته از ${category.name}`} width="1000" height="1100" loading="lazy" /> : <ImageOff aria-hidden="true" size={24} />}
                    </span>
                    <span className="fh-category-list__body">
                      <span className="fh-category-list__name">{category.name}</span>
                      {category.description && hasPersianText(category.description) ? <span className="fh-category-list__description">{category.description}</span> : null}
                      <span className="fh-text-link">دیدن دسته <ArrowLeft aria-hidden="true" size={17} /></span>
                    </span>
                  </Link>
                );
              })}
            </div>
          ) : null}
          {!resource.isLoading && !resource.error && !rows.length ? <EmptyState title="دسته‌بندی فارسی ثبت نشده است" body="پس از افزودن دسته‌های فارسی به فروشگاه، آن‌ها را در اینجا خواهید دید." action="رفتن به فروشگاه" to={SHOP_ROUTES.shopIndex} /> : null}
        </div>
      </main>
    </>
  );
}
