import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronLeft, Minus, Plus, ShoppingBasket, Sprout, Sun, Truck } from "lucide-react";
import { addToCart, APP_ID, useProduct, useProductSearch } from "@/api/plugins/ecommerce";
import ProductCard from "@/components/nursery/ProductCard";
import { EmptyState, ErrorState, LoadingState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { DEMO_PRODUCTS } from "@/lib/nursery-content";
import { image } from "@/lib/images";
import { formatMoney, formatPrice } from "@/lib/money";
import { CART_QUERY_KEY, faNum } from "@/lib/nursery-ui";
import { BreadcrumbSeo, ProductSeo } from "@/seo/EntitySeo";

const FALLBACKS = ["monstera-corner", "pots-shelf", "sapling-rows", "balcony-garden"];

function rowsOf(data) {
  if (Array.isArray(data)) return data;
  return data?.items || data?.data || data?.results || [];
}

export default function ProductDetail() {
  const { id } = useParams();
  // Remount per product so variant, quantity, image and status never carry over.
  return <ProductDetailView key={id} id={id} />;
}

function ProductDetailView({ id }) {
  const queryClient = useQueryClient();
  const [variantIndex, setVariantIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const demoRow = DEMO_PRODUCTS.find((row) => row._id === id) || null;
  const liveQuery = useProduct(demoRow ? undefined : id, { enabled: Boolean(APP_ID) && !demoRow });
  const product = demoRow || liveQuery.data || null;

  const categoryId = product?.categoryId || (Array.isArray(product?.categoryIds) ? product.categoryIds[0] : undefined);
  const relatedQuery = useProductSearch(
    { categoryId, limit: 8 },
    { enabled: Boolean(APP_ID) && !demoRow && Boolean(product) && Boolean(categoryId) },
  );

  if (!demoRow && APP_ID && liveQuery.isLoading) {
    return (
      <section className="container-max px-4 py-14 sm:px-6 lg:px-8">
        <LoadingState label="در حال بارگذاری مشخصات محصول…" />
      </section>
    );
  }

  if (!demoRow && APP_ID && liveQuery.isError) {
    return (
      <section className="container-max px-4 py-14 sm:px-6 lg:px-8">
        <ErrorState error={liveQuery.error} onRetry={() => liveQuery.refetch()} />
        <p className="pt-6 text-sm text-muted-foreground">
          یا به{" "}
          <Link to="/shop" className="font-bold text-primary underline underline-offset-4">
            فهرست محصولات فروشگاه
          </Link>{" "}
          برگردید.
        </p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="container-max px-4 py-14 sm:px-6 lg:px-8">
        <EmptyState
          title="این محصول پیدا نشد"
          body="ممکن است محصول حذف شده یا نشانی آن تغییر کرده باشد. فهرست کامل گیاهان فروشگاه را ببینید یا با ما تماس بگیرید."
          action={
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              مشاهده فروشگاه
            </Link>
          }
        />
      </section>
    );
  }

  const demo = Boolean(demoRow);
  const title = product.title || product.name || "گیاه بدون عنوان";
  const description = product.description || "";
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const stock = product.stock;
  const outOfStock = stock !== undefined && stock !== null && Number(stock) <= 0;
  const gallery = [
    ...(Array.isArray(product.images) && product.images.length ? product.images : product.image ? [product.image] : []),
  ];
  const cover =
    gallery[activeImage] ||
    gallery[0] ||
    image(product.imageKey || FALLBACKS[0], { width: 1000, format: "webp" });
  const hasDiscount =
    product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price);

  const related = demo
    ? DEMO_PRODUCTS.filter((row) => row.categoryId === product.categoryId && row._id !== product._id).slice(0, 3)
    : rowsOf(relatedQuery.data).filter((row) => (row._id || row.id) !== (product._id || product.id)).slice(0, 3);

  async function handleAdd() {
    if (demo) {
      setStatus("demo");
      setMessage(
        "این محصول نمایشی است و هنوز در فروشگاه ثبت نشده است. پس از ثبت واقعی در پنل فروشگاه، خرید این گیاه از همین صفحه انجام می‌شود.",
      );
      return;
    }
    setStatus("pending");
    setMessage("");
    try {
      const variant = variants[variantIndex];
      const variantId = variant ? variant.sku || variant._id || variant.id : undefined;
      await addToCart(product._id || product.id, qty, variantId);
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
      setStatus("done");
      setMessage("به سبد خرید اضافه شد. مبلغ نهایی هنگام تسویه توسط سرور محاسبه می‌شود.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message
          ? error.message
          : "افزودن به سبد انجام نشد. دوباره تلاش کنید.",
      );
    }
  }

  return (
    <>
      {!demo ? <ProductSeo product={product} brand="جوانه‌زار" /> : null}
      <BreadcrumbSeo
        trail={[
          { name: "خانه", url: "/" },
          { name: "فروشگاه", url: "/shop" },
          { name: "همه محصولات", url: "/shop/products" },
          { name: title },
        ]}
      />

      <section className="container-max px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1.5 pb-8 text-sm text-muted-foreground">
          <Link to="/" className="rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">خانه</Link>
          <ChevronLeft className="size-4" aria-hidden />
          <Link to="/shop" className="rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">فروشگاه</Link>
          <ChevronLeft className="size-4" aria-hidden />
          <Link to="/shop/products" className="rounded-sm hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">همه محصولات</Link>
          <ChevronLeft className="size-4" aria-hidden />
          <span aria-current="page" className="font-medium text-foreground">{title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="nur-lift relative overflow-hidden rounded-surface border border-border bg-card">
              <img
                src={cover}
                alt={title}
                width="1000"
                height="750"
                className="aspect-[4/3] w-full object-cover"
              />
              {demo ? (
                <span className="absolute start-3 top-3 rounded-pill bg-brand-900 px-3 py-1 text-xs font-bold text-brand-50">
                  نمایشی
                </span>
              ) : null}
              {outOfStock ? (
                <span className="absolute end-3 top-3 rounded-pill bg-card px-3 py-1 text-xs font-bold text-state-error-ink shadow-sm">
                  ناموجود
                </span>
              ) : null}
            </div>
            {gallery.length > 1 ? (
              <div className="flex gap-3 pt-4" role="group" aria-label="تصاویر محصول">
                {gallery.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-pressed={activeImage === i}
                    className="overflow-hidden rounded-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <img src={src} alt="" width="120" height="90" className="aspect-[4/3] w-24 object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <h1 className="font-heading text-3xl font-bold leading-snug sm:text-4xl">{title}</h1>
            {product.categoryName ? (
              <p className="pt-3 text-sm text-muted-foreground">دسته: {product.categoryName}</p>
            ) : null}

            <div className="flex flex-wrap items-end gap-x-4 gap-y-1 pt-6">
              <p className="font-heading text-2xl font-bold text-primary">{formatPrice(product)}</p>
              {hasDiscount ? (
                <p className="pb-1 text-sm text-muted-foreground line-through">
                  {formatMoney(product.compareAtPrice, product.currency)}
                </p>
              ) : null}
            </div>

            {description ? (
              <p className="max-w-xl pt-5 leading-9 text-muted-foreground">{description}</p>
            ) : (
              <p className="max-w-xl pt-5 leading-9 text-muted-foreground">
                مشخصات کامل این گیاه توسط فروشگاه ثبت می‌شود؛ برای پرسش درباره اندازه و شرایط نگهداری با ما در تماس باشید.
              </p>
            )}

            {variants.length > 0 ? (
              <label className="grid max-w-sm gap-1.5 pt-6 text-sm font-medium">
                انتخاب اندازه یا نوع
                <select
                  value={variantIndex}
                  onChange={(event) => setVariantIndex(Number(event.target.value))}
                  aria-label={`انتخاب اندازه یا نوع ${title}`}
                  className="h-12 rounded-control border border-input bg-background px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {variants.map((variant, i) => (
                    <option key={variant.sku || variant._id || variant.id || i} value={i}>
                      {variant.name || variant.title || variant.label || variant.sku || `گزینه ${faNum(i + 1)}`}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-7">
              <div className="flex items-center rounded-pill border border-input bg-card" role="group" aria-label="تعداد">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  disabled={qty <= 1 || outOfStock}
                  aria-label="کم کردن تعداد"
                  className="grid size-11 place-items-center rounded-full transition hover:bg-subtle disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Minus className="size-4" aria-hidden />
                </button>
                <span aria-live="polite" className="min-w-8 text-center font-bold">{faNum(qty)}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.min(Number.isFinite(Number(stock)) && Number(stock) > 0 ? Number(stock) : 99, value + 1))}
                  disabled={outOfStock}
                  aria-label="زیاد کردن تعداد"
                  className="grid size-11 place-items-center rounded-full transition hover:bg-subtle disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Plus className="size-4" aria-hidden />
                </button>
              </div>
              <Button
                type="button"
                onClick={handleAdd}
                disabled={status === "pending" || outOfStock || (demo && status === "demo")}
                className="h-12 flex-1 rounded-pill px-8 text-base sm:flex-none"
              >
                {demo ? (
                  "به‌زودی در فروشگاه"
                ) : status === "pending" ? (
                  "در حال افزودن…"
                ) : status === "done" ? (
                  <>
                    <Check className="size-5" aria-hidden /> به سبد اضافه شد
                  </>
                ) : (
                  <>
                    <ShoppingBasket className="size-5" aria-hidden /> افزودن به سبد خرید
                  </>
                )}
              </Button>
              {status === "done" ? (
                <Link
                  to="/shop/cart"
                  className="inline-flex h-12 items-center rounded-pill border border-input bg-background px-6 text-sm font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  مشاهده سبد خرید
                </Link>
              ) : null}
            </div>

            {message ? (
              <p
                role={status === "error" ? "alert" : "status"}
                className={`max-w-xl pt-4 text-sm leading-7 ${status === "error" ? "text-state-error-ink" : status === "demo" ? "text-muted-foreground" : "text-state-success-ink"}`}
              >
                {message}
              </p>
            ) : null}

            <p className="pt-5 text-sm text-muted-foreground">
              {outOfStock
                ? "این گیاه فعلاً موجود نیست؛ برای اطلاع از موجودی بعدی با ما در تماس باشید."
                : stock !== undefined && stock !== null
                  ? `موجودی: ${faNum(stock)} عدد در فروشگاه`
                  : "موجودی هنگام خرید از فروشگاه بررسی می‌شود."}
            </p>

            <ul className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
              <li className="flex items-start gap-3 rounded-2xl bg-subtle px-4 py-4">
                <Sun className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <span>
                  <strong className="block text-sm">نور مناسب</strong>
                  <span className="text-sm leading-7 text-muted-foreground">
                    {product.light || "نور روشن غیرمستقیم؛ نزدیک پنجره، دور از آفتاب مستقیم تند."}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-subtle px-4 py-4">
                <Sprout className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <span>
                  <strong className="block text-sm">آبیاری</strong>
                  <span className="text-sm leading-7 text-muted-foreground">
                    {product.watering || "وقتی سطح خاک خشک شد، آبیاری کامل انجام دهید و آب اضافی زیره‌ای خالی شود."}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-subtle px-4 py-4 sm:col-span-2">
                <Truck className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                <span>
                  <strong className="block text-sm">ارسال و تحویل</strong>
                  <span className="text-sm leading-7 text-muted-foreground">
                    روش‌های ارسال و هزینه آن‌ها هنگام تسویه نمایش داده می‌شود و مبلغ نهایی را سرور فروشگاه محاسبه می‌کند.
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {related.length > 0 ? (
          <section aria-labelledby="related-title" className="pt-16">
            <h2 id="related-title" className="font-heading text-2xl font-bold sm:text-3xl">
              گیاهان مرتبط
            </h2>
            <ul className="grid gap-5 pt-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((row, index) => (
                <li key={row._id || row.id || row.title}>
                  <ProductCard product={row} index={index} demo={demo} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </section>
    </>
  );
}
