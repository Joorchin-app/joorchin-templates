import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { listCollections, searchProducts, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import CatalogResults from "@/components/store/CatalogResults";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { useSdkResource } from "@/lib/use-sdk-resource";
import { hasPersianText } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";

export default function CollectionDetailPage() {
  const { slug } = useParams();
  const loader = useCallback(async () => {
    const collections = await listCollections();
    const collection = collections.find((row) => row.slug === slug || row._id === slug);
    if (!collection) return { collection: null, products: [] };
    const products = await searchProducts({ collectionId: collection.slug, limit: 24 });
    return { collection, products };
  }, [slug]);
  const resource = useSdkResource(loader, { key: slug });
  const collection = resource.data?.collection;
  const title = hasPersianText(collection?.name) ? collection.name : "مجموعه‌ی فروشگاه";
  const description = hasPersianText(collection?.description) ? collection.description : "کالاهای این مجموعه از فهرست زنده‌ی فروشگاه دریافت می‌شوند.";

  return (
    <>
      <SeoHead title={`${title} | فرم و خانه`} description={description} />
      <main id="main" className="fh-main fh-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/collections">مجموعه‌ها</Link><span aria-hidden="true">/</span><span>{title}</span></nav>
          <header className="fh-page-heading"><h1>{title}</h1><p>{description}</p></header>
          {resource.isLoading ? <LoadingState label="در حال دریافت مجموعه…" /> : null}
          {!resource.isLoading && resource.error ? <ErrorState message={persianErrorMessage(resource.error, "دریافت این مجموعه انجام نشد.")} onRetry={resource.retry} /> : null}
          {!resource.isLoading && !resource.error && !collection ? <EmptyState title="این مجموعه در فروشگاه پیدا نشد" body="ممکن است مجموعه حذف شده باشد یا نشانی آن تغییر کرده باشد." action="دیدن همه‌ی مجموعه‌ها" to="/collections" /> : null}
          {!resource.isLoading && !resource.error && collection ? <CatalogResults rows={resource.data.products || []} isLoading={false} error={null} emptyTitle="در این مجموعه کالایی منتشر نشده است" emptyBody="با افزودن کالاهای فارسی به این مجموعه، فهرست آن‌ها نمایش داده می‌شود." /> : null}
          <div className="fh-catalog-back"><Link className="fh-text-link" to={SHOP_ROUTES.shopIndex}>همه‌ی کالاهای فروشگاه</Link></div>
        </div>
      </main>
    </>
  );
}
