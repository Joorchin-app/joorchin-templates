import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "@/components/store/ProductCard";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { hasPersianText, formatPersianNumber } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";

export default function CatalogResults({
  description,
  rows = [],
  isLoading,
  error,
  retry,
  emptyTitle = "کالایی پیدا نشد",
  emptyBody = "با انتشار کالاهای فارسی در فروشگاه، نتایج این بخش نمایش داده می‌شوند.",
  showCount = true,
}) {
  const products = rows.filter((product) => hasPersianText(product?.title));
  const omitted = rows.length - products.length;
  return (
    <>
      {description ? <p className="fh-page-intro">{description}</p> : null}
      {isLoading ? <LoadingState label="در حال جست‌وجوی کالاهای فروشگاه…" /> : null}
      {!isLoading && error ? <ErrorState message={persianErrorMessage(error, "دریافت کالاها انجام نشد.")} onRetry={retry} /> : null}
      {!isLoading && !error && products.length ? (
        <>
          {showCount ? <p className="fh-results-count">{formatPersianNumber(rows.total ?? rows.length)} کالا</p> : null}
          <div className="fh-product-grid fh-product-grid--catalog">
            {products.map((product, index) => <ProductCard key={product._id || product.slug} product={product} index={index} />)}
          </div>
          {omitted ? <p className="fh-catalog-note">برای نمایش {formatPersianNumber(omitted)} کالای پنهان‌شده، عنوان فارسی را در تنظیمات فروشگاه ثبت کنید.</p> : null}
        </>
      ) : null}
      {!isLoading && !error && !products.length ? <EmptyState title={emptyTitle} body={emptyBody} action="بازگشت به فروشگاه" to={SHOP_ROUTES.shopIndex} /> : null}
      <div className="fh-catalog-back"><Link className="fh-text-link" to={SHOP_ROUTES.shopIndex}>همه‌ی کالاهای فروشگاه <ArrowLeft aria-hidden="true" size={17} /></Link></div>
    </>
  );
}
