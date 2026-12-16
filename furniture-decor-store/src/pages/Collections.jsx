import { useCallback } from "react";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { listCollections, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { SeoHead } from "@/seo/SeoHead";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { collectionPath } from "@/lib/store-paths";
import { hasPersianText } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";
import { useSdkResource } from "@/lib/use-sdk-resource";

export default function CollectionsPage() {
  const loader = useCallback(() => listCollections(), []);
  const resource = useSdkResource(loader);
  const rows = (resource.data || []).filter((collection) => collection?.active !== false && hasPersianText(collection?.name));

  return (
    <>
      <SeoHead title="مجموعه‌ها | فرم و خانه" description="مجموعه‌های منتخب فروشگاه فرم و خانه، بر پایه‌ی داده‌های واقعی فروشگاه." />
      <main id="main" className="fh-main fh-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>مجموعه‌ها</span></nav>
          <header className="fh-page-heading"><h1>مجموعه‌های فرم و خانه</h1><p>هر مجموعه، روایتی از کالاهایی است که فروشگاه کنار هم قرار داده است.</p></header>
          {resource.isLoading ? <LoadingState label="در حال دریافت مجموعه‌ها…" /> : null}
          {!resource.isLoading && resource.error ? <ErrorState message={persianErrorMessage(resource.error, "مجموعه‌های فروشگاه دریافت نشد.")} onRetry={resource.retry} /> : null}
          {!resource.isLoading && !resource.error && rows.length ? (
            <div className="fh-collection-list">
              {rows.map((collection, index) => (
                <Link className="fh-collection-list__item" to={collectionPath(collection)} key={collection._id || collection.slug}>
                  <span className="fh-collection-list__image">
                    {collection.image ? <img src={collection.image} alt={`تصویری از مجموعه‌ی ${collection.name}`} width="1000" height="1200" loading="lazy" /> : <img src={image(index % 2 ? "categoryBedroom" : "categoryLounge", { width: 1000, format: "webp" })} alt={`فضایی الهام‌گرفته از مجموعه‌ی ${collection.name}`} width="1122" height="1402" loading="lazy" />}
                    <span className="fh-collection-list__arrow" aria-hidden="true"><ArrowUpLeft size={20} /></span>
                  </span>
                  <span className="fh-collection-list__body">
                    <span className="fh-collection-list__title">{collection.name}</span>
                    {collection.description && hasPersianText(collection.description) ? <span className="fh-collection-list__description">{collection.description}</span> : null}
                    <span className="fh-text-link">دیدن مجموعه <ArrowLeft aria-hidden="true" size={17} /></span>
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
          {!resource.isLoading && !resource.error && !rows.length ? <EmptyState title="مجموعه‌ای برای نمایش ثبت نشده است" body="مجموعه‌های منتشرشده‌ی فروشگاه پس از ثبت فارسی در این صفحه دیده می‌شوند." action="دیدن فروشگاه" to={SHOP_ROUTES.shopIndex} /> : null}
        </div>
      </main>
    </>
  );
}
