import { useParams } from "react-router-dom";
import { toast } from "@/components/ui/sonner";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { breadcrumbJsonLd, productJsonLd } from "@/seo/jsonld";
import { SiteShell } from "@/components/petcare/SiteShell";
import { ProductPage as ProductDetail } from "@/components/petcare/ProductPage";
import { useProductDetail } from "@/components/petcare/hooks";
import { BRAND, PRODUCT_PAGE, ROUTES } from "@/content/petcare";

/**
 * Dedicated product page — served at `/product/:productId`.
 *
 * Route: `src/pages/Product/[slug].jsx` → `/product/:slug` (the scaffold's
 * documented param convention). `useParams` also falls back to the last path
 * segment, so a renamed param never blanks the page.
 */
export default function ProductPage() {
  const params = useParams();
  // `:slug` is the documented param; the extra fallbacks keep the page alive if
  // the route table is ever regenerated with a different param name.
  const productId =
    params.slug ||
    params.id ||
    params.productId ||
    (typeof window !== "undefined" ? window.location.pathname.split("/").filter(Boolean).pop() : "");

  const { product, detail, mode, loading, error } = useProductDetail(productId);
  const shopHref = product?.groups?.includes("dry") ? ROUTES.dryFood : ROUTES.accessories;

  return (
    <SiteShell>
      {({ catalog, wishlist, onAdd, onQuickView }) => (
        <>
          {product ? (
            <>
              <SeoHead
                title={`${product.title} | ${BRAND.name}`}
                description={product.description}
                ogImage={product.images?.[0]}
              />
              <JsonLd
                data={productJsonLd(
                  {
                    title: product.title,
                    description: product.description,
                    price: product.price,
                    currency: product.currency,
                    images: product.images,
                    stock: product.stock,
                  },
                  { brand: detail?.brand, url: ROUTES.product(product.id) },
                )}
              />
              <JsonLd
                data={breadcrumbJsonLd([
                  { name: "خانه", url: ROUTES.home },
                  { name: product.groups?.includes("dry") ? "غذای خشک" : "لوازم جانبی", url: shopHref },
                  { name: product.title },
                ])}
              />
            </>
          ) : (
            <SeoHead
              title={`${PRODUCT_PAGE.notFoundTitle} | ${BRAND.name}`}
              description={PRODUCT_PAGE.notFoundBody}
            />
          )}

          <main id="main">
            {error ? (
              <p
                role="alert"
                className="mx-auto my-16 max-w-2xl rounded-3xl border border-cream-300 bg-white p-6 text-center text-sm text-muted"
              >
                {error.message || "دریافت اطلاعات محصول ناموفق بود."}
              </p>
            ) : (
              <ProductDetail
                product={product}
                detail={detail}
                mode={mode}
                loading={loading}
                catalog={catalog}
                wishlist={wishlist}
                onAdd={onAdd}
                onQuickView={onQuickView}
                onWishlist={wishlist.toggle}
                onToast={(message) => toast.success(message)}
              />
            )}
          </main>
        </>
      )}
    </SiteShell>
  );
}
