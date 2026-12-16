// @ts-check
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { APP_ID } from '@/api/joorchin';
import { addToCart, useProduct, useProductSearch, SHOP_ROUTES } from '@/api/plugins/ecommerce';
import { AUTH_LOGIN_PATH } from '@/api/plugins/auth';
import { createReview, listApprovedReviews, reviewSummary } from '@/api/plugins/reviews';
import { ProductSeo, BreadcrumbSeo } from '@/seo/EntitySeo';
import { Chrome, EmptyState, ErrorState, ProductCard } from './Storefront';
import { asText, errorMessage, formatToman, productImage } from './presentation';
import './storefront.css';

/** @typedef {import('../api/plugin-models').EcommerceProductRow & {attributeList?: Array<{key:string,label:string,value:unknown}>}} Product */

/** @param {unknown} value @returns {Array<Record<string, unknown>>} */
function collectionRows(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object' && 'items' in value && Array.isArray(value.items)) return value.items;
  return [];
}

export default function ProductDetail() {
  const { slug = '' } = useParams();
  const query = useProduct(slug, { enabled: Boolean(APP_ID && slug) });
  const product = /** @type {Product | undefined} */ (query.data);
  const queryClient = useQueryClient();
  const [selectedImage, setSelectedImage] = useState('');
  const [variantSku, setVariantSku] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState('');
  const images = useMemo(() => product?.images?.filter((image) => typeof image === 'string' && image.length > 0) || [], [product?.images]);
  const currentImage = selectedImage || images[0] || productImage(product || /** @type {Product} */ ({}));
  const variants = product?.variants || [];
  const mutation = useMutation({
    mutationFn: () => addToCart(product?._id || '', quantity, variantSku || undefined),
    onSuccess: () => {
      setNotice('کالا به سبد خرید اضافه شد.');
      void queryClient.invalidateQueries();
    },
    onError: (error) => setNotice(errorMessage(error)),
  });
  const reviewQuery = useQuery({
    queryKey: ['approved-product-reviews', APP_ID, product?._id],
    queryFn: () => listApprovedReviews(product?._id || '', { limit: 5 }),
    enabled: Boolean(APP_ID && product?._id),
    staleTime: 30_000,
  });
  const summaryQuery = useQuery({
    queryKey: ['product-review-summary', APP_ID, product?._id],
    queryFn: () => reviewSummary(product?._id || ''),
    enabled: Boolean(APP_ID && product?._id),
    staleTime: 30_000,
  });
  const reviewMutation = useMutation({
    /** @param {Record<string, unknown>} payload */
    mutationFn: (payload) => createReview(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['approved-product-reviews', APP_ID, product?._id] });
      void queryClient.invalidateQueries({ queryKey: ['product-review-summary', APP_ID, product?._id] });
    },
  });
  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function submitReview(event) {
    event.preventDefault();
    if (!product?._id) return;
    const form = new FormData(event.currentTarget);
    reviewMutation.mutate({
      targetId: product._id,
      rating: Number(form.get('rating')),
      title: String(form.get('title') || '').trim(),
      body: String(form.get('body') || '').trim(),
    });
  }
  const relatedQuery = useProductSearch({ categoryId: product?.categoryId, limit: 4 }, { enabled: Boolean(APP_ID && product?.categoryId) });
  const related = (relatedQuery.data || []).filter((row) => row._id !== product?._id).slice(0, 4);
  const reviews = collectionRows(reviewQuery.data);
  const summary = summaryQuery.data && typeof summaryQuery.data === 'object' && !Array.isArray(summaryQuery.data)
    ? /** @type {Record<string, unknown>} */ (summaryQuery.data)
    : {};
  const categoryLabel = asText(product?.attributes?.category);
  const requiresVariant = variants.length > 0;
  const canAdd = Boolean(product && (!requiresVariant || variantSku));

  return (
    <Chrome>
      {!APP_ID ? <div className="store-container store-section"><EmptyState title="فروشگاه به مقصد Joorchin متصل نشده است" body="جزئیات کالای نمونه نمایش داده نمی‌شود. این صفحه پس از اتصال فروشگاه، اطلاعات محصول واقعی را دریافت می‌کند." /></div> : null}
      {APP_ID && query.isLoading ? <div className="store-container store-section"><div className="skeleton-block skeleton-image" /><div className="skeleton-block skeleton-line" /></div> : null}
      {APP_ID && query.isError ? <div className="store-container store-section"><ErrorState title="دریافت اطلاعات کالا ناموفق بود" onRetry={() => void query.refetch()} /><p className="inline-error" role="alert">{errorMessage(query.error)}</p></div> : null}
      {APP_ID && query.isSuccess && !product ? <div className="store-container store-section"><EmptyState title="این کالا پیدا نشد" body="ممکن است محصول از فروشگاه حذف یا غیرفعال شده باشد." /></div> : null}
      {APP_ID && product ? (
        <>
          <ProductSeo product={product} rating={summary} brand="فرم و خانه" canonical={undefined} />
          <BreadcrumbSeo trail={[{ name: 'خانه', url: '/' }, { name: 'محصولات', url: '/products' }, { name: product.title }]} />
          <div className="store-container product-detail">
            <div className="product-gallery">
              <figure className="product-gallery-main">
                {currentImage ? <img src={currentImage} alt={product.title} /> : <span className="image-unavailable">تصویری برای این کالا ثبت نشده است.</span>}
              </figure>
              {images.length > 1 ? <div className="gallery-thumbs" aria-label="تصاویر کالا">{images.map((image) => <button type="button" key={image} aria-label={`نمایش تصویر ${product.title}`} aria-pressed={currentImage === image} onClick={() => setSelectedImage(image)}><img src={image} alt="" loading="lazy" /></button>)}</div> : null}
            </div>
            <div className="product-detail-info">
              <nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/products">محصولات</Link><span aria-hidden="true">/</span><span>{product.title}</span></nav>
              {categoryLabel ? <span className="hero-kicker">{categoryLabel}</span> : null}
              <h1>{product.title}</h1>
              <div className="product-detail-price">{formatToman(product.price, product.currency)}</div>
              {typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price ? <p className="muted-copy"><del>{formatToman(product.compareAtPrice, product.currency)}</del></p> : null}
              {typeof product.stock === 'number' ? <p className="stock-copy">{product.stock > 0 ? `موجودی: ${new Intl.NumberFormat('fa-IR').format(product.stock)} عدد` : 'در حال حاضر ناموجود'}</p> : null}
              {product.description ? <p className="product-description">{product.description}</p> : null}
              {requiresVariant ? (
                <label className="variant-field">ویژگی کالا
                  <select value={variantSku} onChange={(event) => setVariantSku(event.target.value)}>
                    <option value="">یک گزینه انتخاب کنید</option>
                    {variants.map((variant, index) => {
                      const sku = typeof variant.sku === 'string' ? variant.sku : '';
                      const rawLabel = [variant.name, variant.title, variant.color, variant.size].find((value) => typeof value === 'string');
                      const label = typeof rawLabel === 'string' ? rawLabel : sku || `گزینهٔ ${new Intl.NumberFormat('fa-IR').format(index + 1)}`;
                      return <option value={sku} key={sku || index} disabled={!sku}>{label}{!sku ? '، شناسهٔ خرید ثبت نشده' : ''}</option>;
                    })}
                  </select>
                </label>
              ) : null}
              {product.stock !== 0 ? <label className="variant-field">تعداد
                <input type="number" min="1" max={typeof product.stock === 'number' && product.stock > 0 ? product.stock : 99} value={quantity} onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))} />
              </label> : null}
              <div className="detail-actions">
                <button className="button button-primary" type="button" disabled={!canAdd || product.stock === 0 || mutation.isPending} onClick={() => mutation.mutate()}>{mutation.isPending ? 'در حال افزودن…' : 'افزودن به سبد خرید'}</button>
                <Link className="button button-outline" to={SHOP_ROUTES.cart}>مشاهدهٔ سبد</Link>
              </div>
              {notice ? <p className={mutation.isError ? 'inline-error' : 'store-note'} role="status">{notice}</p> : null}
              <p className="store-note">قیمت نهایی و موجودی هنگام ثبت سفارش توسط فروشگاه بررسی می‌شود.</p>
              {product.attributeList?.length ? <section className="detail-attributes"><h2>ویژگی‌های کالا</h2><dl className="attribute-grid">{product.attributeList.map((attribute) => <div className="attribute-item" key={attribute.key}><dt>{attribute.label}</dt><dd>{String(attribute.value ?? 'ثبت نشده')}</dd></div>)}</dl></section> : null}
            </div>
          </div>

          <section className="store-container store-section reviews-section">
            <div className="section-heading section-heading-stack"><h2>دیدگاه‌های خریداران</h2><p>{typeof summary.count === 'number' ? `${new Intl.NumberFormat('fa-IR').format(summary.count)} دیدگاه ثبت‌شده` : 'دیدگاه‌های تأییدشدهٔ این کالا'}</p></div>
            {reviewQuery.isLoading ? <p className="muted-copy">در حال دریافت دیدگاه‌ها…</p> : null}
            {reviewQuery.isError ? <ErrorState title="دیدگاه‌ها بارگذاری نشدند" onRetry={() => void reviewQuery.refetch()} /> : null}
            {reviewQuery.isSuccess && reviews.length === 0 ? <EmptyState title="هنوز دیدگاهی ثبت نشده است" body="پس از ثبت و تأیید دیدگاه خریداران، آن‌ها در این بخش نمایش داده می‌شوند." /> : null}
            {reviews.length > 0 ? <div className="review-list">{reviews.map((review, index) => <article className="review-row" key={String(review._id || index)}><strong>{String(review.title || 'دیدگاه خریدار')}</strong><p>{String(review.body || review.comment || review.text || '')}</p>{typeof review.rating === 'number' ? <span>امتیاز: {new Intl.NumberFormat('fa-IR').format(review.rating)}</span> : null}</article>)}</div> : null}
            <form className="review-form" onSubmit={submitReview}>
              <h3>دیدگاه خود را ثبت کنید</h3>
              {reviewMutation.isSuccess ? <p className="success-message" role="status">دیدگاه شما برای بررسی مدیر فروشگاه ارسال شد.</p> : <>
                <label>امتیاز<select name="rating" defaultValue="5"><option value="5">۵ — عالی</option><option value="4">۴ — خوب</option><option value="3">۳ — متوسط</option><option value="2">۲ — ضعیف</option><option value="1">۱ — بسیار ضعیف</option></select></label>
                <label>عنوان دیدگاه<input name="title" maxLength={120} required /></label>
                <label>متن دیدگاه<textarea name="body" rows={4} maxLength={3000} required /></label>
                {reviewMutation.isError ? <p className="inline-error" role="alert">{errorMessage(reviewMutation.error)} برای ارسال دیدگاه باید وارد حساب شوید.</p> : null}
                <p className="muted-copy">دیدگاه پس از ارسال در صف بررسی قرار می‌گیرد و فقط پس از تأیید نمایش داده می‌شود. <Link to={AUTH_LOGIN_PATH}>ورود به حساب کاربری</Link></p>
                <button className="button button-primary" type="submit" disabled={reviewMutation.isPending}>{reviewMutation.isPending ? 'در حال ارسال…' : 'ارسال دیدگاه'}</button>
              </>}</form>
          </section>

          {related.length > 0 ? <section className="store-section store-section-alt"><div className="store-container"><div className="section-heading section-heading-stack"><h2>محصولات هم‌دسته</h2></div><div className="product-grid">{related.map((item) => <ProductCard key={item._id} product={item} compact />)}</div></div></section> : null}
        </>
      ) : null}
    </Chrome>
  );
}
