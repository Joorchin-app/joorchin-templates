import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { listCategories, searchProducts, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import CatalogResults from "@/components/store/CatalogResults";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { useSdkResource } from "@/lib/use-sdk-resource";
import { hasPersianText } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";

export default function CategoryDetailPage() {
  const { slug } = useParams();
  const loader = useCallback(async () => {
    const categories = await listCategories();
    const category = categories.find((row) => row.slug === slug || row._id === slug);
    if (!category) return { category: null, products: [] };
    const products = await searchProducts({ categoryId: category._id, limit: 24 });
    return { category, products };
  }, [slug]);
  const resource = useSdkResource(loader, { key: slug });
  const category = resource.data?.category;
  const title = hasPersianText(category?.name) ? category.name : "دسته‌بندی فروشگاه";
  const description = hasPersianText(category?.description) ? category.description : "کالاهای این دسته از فهرست زنده‌ی فروشگاه دریافت می‌شوند.";

  return (
    <>
      <SeoHead title={`${title} | فرم و خانه`} description={description} />
      <main id="main" className="fh-main fh-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/categories">دسته‌بندی‌ها</Link><span aria-hidden="true">/</span><span>{title}</span></nav>
          <header className="fh-page-heading"><h1>{title}</h1><p>{description}</p></header>
          {resource.isLoading ? <LoadingState label="در حال دریافت این دسته…" /> : null}
          {!resource.isLoading && resource.error ? <ErrorState message={persianErrorMessage(resource.error, "دریافت این دسته انجام نشد.")} onRetry={resource.retry} /> : null}
          {!resource.isLoading && !resource.error && !category ? <EmptyState title="این دسته‌بندی در فروشگاه پیدا نشد" body="ممکن است دسته حذف شده باشد یا نشانی آن تغییر کرده باشد." action="دیدن همه‌ی دسته‌ها" to="/categories" /> : null}
          {!resource.isLoading && !resource.error && category ? <CatalogResults rows={resource.data.products || []} isLoading={false} error={null} emptyTitle="در این دسته کالایی منتشر نشده است" emptyBody="با انتشار کالاهای فارسی در این دسته، فهرست آن‌ها نمایش داده می‌شود." /> : null}
          <div className="fh-catalog-back"><Link className="fh-text-link" to={SHOP_ROUTES.shopIndex}>همه‌ی کالاهای فروشگاه</Link></div>
        </div>
      </main>
    </>
  );
}
