// @ts-check
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { APP_ID } from '@/api/joorchin';
import { useCategories, useProductSearch } from '@/api/plugins/ecommerce';
import { SeoHead } from '@/seo/SeoHead';
import { Chrome, EmptyState, ErrorState, ProductCard, ProductGridSkeleton } from './Storefront';
import './storefront.css';

/** @param {URLSearchParams} searchParams */
function catalogParams(searchParams) {
  const min = Number(searchParams.get('minPrice'));
  const max = Number(searchParams.get('maxPrice'));
  return {
    q: searchParams.get('q') || undefined,
    minPrice: Number.isFinite(min) && min > 0 ? min : undefined,
    maxPrice: Number.isFinite(max) && max > 0 ? max : undefined,
    inStock: searchParams.get('inStock') === 'true' ? /** @type {'true'} */ ('true') : undefined,
    sort: searchParams.get('sort') || '-created_at',
    limit: 24,
    skip: Math.max(0, Number(searchParams.get('page') || 1) - 1) * 24,
    facets: /** @type {'true'} */ ('true'),
  };
}

/** @param {{searchParams: URLSearchParams, setSearchParams: (next: URLSearchParams) => void}} props */
function CatalogFilters({ searchParams, setSearchParams }) {
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const inStock = searchParams.get('inStock') === 'true';
  const sort = searchParams.get('sort') || '-created_at';
  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function apply(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = new URLSearchParams(searchParams);
    for (const key of ['minPrice', 'maxPrice']) {
      const value = String(form.get(key) || '').trim();
      value ? next.set(key, value) : next.delete(key);
    }
    const selectedSort = String(form.get('sort') || '-created_at');
    selectedSort === '-created_at' ? next.delete('sort') : next.set('sort', selectedSort);
    form.get('inStock') ? next.set('inStock', 'true') : next.delete('inStock');
    next.delete('page');
    setSearchParams(next);
  }
  return (
    <form className="catalog-tools" onSubmit={apply}>
      <div className="filter-fields">
        <label>کمترین قیمت (تومان)<input name="minPrice" inputMode="numeric" type="number" min="0" defaultValue={minPrice} /></label>
        <label>بیشترین قیمت (تومان)<input name="maxPrice" inputMode="numeric" type="number" min="0" defaultValue={maxPrice} /></label>
        <label className="stock-filter"><input type="checkbox" name="inStock" value="true" defaultChecked={inStock} /> فقط کالاهای موجود</label>
      </div>
      <label>مرتب‌سازی<select name="sort" defaultValue={sort}><option value="-created_at">تازه‌ترین</option><option value="price">ارزان‌ترین</option><option value="-price">گران‌ترین</option></select></label>
      <button className="button button-primary button-small" type="submit">اعمال فیلتر</button>
    </form>
  );
}

/** @param {{query: Parameters<typeof useProductSearch>[0], emptyTitle: string, discountOnly?: boolean}} props */
function ProductResults({ query, emptyTitle, discountOnly = false }) {
  const result = useProductSearch(query, { enabled: Boolean(APP_ID) });
  const rows = Array.from(result.data || []);
  const products = discountOnly
    ? rows.filter((product) => Number(product.compareAtPrice) > Number(product.price))
    : rows;
  return (
    <>
      {!APP_ID ? <EmptyState title="فروشگاه به مقصد Joorchin متصل نشده است" body="فهرست نمونه‌ای نمایش داده نمی‌شود. پس از اتصال مقصد واقعی، کالاهای ثبت‌شده بارگذاری خواهند شد." /> : null}
      {APP_ID && result.isLoading ? <ProductGridSkeleton /> : null}
      {APP_ID && result.isError ? <ErrorState title="بارگذاری فهرست کالاها ناموفق بود" onRetry={() => void result.refetch()} /> : null}
      {APP_ID && result.isSuccess && products.length === 0 ? <EmptyState title={emptyTitle} body="فیلترها را تغییر دهید یا بعداً دوباره سر بزنید." /> : null}
      {APP_ID && products.length > 0 ? <div className="product-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div> : null}
    </>
  );
}

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = catalogParams(searchParams);
  return (
    <Chrome>
      <SeoHead title="همهٔ محصولات | فرم و خانه" description="محصولات فعال فروشگاه را با فیلتر و مرتب‌سازی مرور کنید." canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>محصولات</span></nav><h1 className="page-title">همهٔ محصولات</h1><p className="page-intro">کالاهای ثبت‌شده در فروشگاه را بررسی و بر اساس نیازتان مرتب کنید.</p></div>
      <section className="store-container store-section" aria-label="فهرست محصولات">
        <CatalogFilters searchParams={searchParams} setSearchParams={setSearchParams} />
        <ProductResults query={query} emptyTitle="محصولی با این مشخصات پیدا نشد" discountOnly={searchParams.get('discount') === 'true'} />
      </section>
    </Chrome>
  );
}

export function CategoriesPage() {
  const query = useCategories({}, { enabled: Boolean(APP_ID) });
  const categories = query.data || [];
  return (
    <Chrome>
      <SeoHead title="دسته‌بندی‌ها | فرم و خانه" description="دسته‌بندی‌های فعال فروشگاه مبلمان و دکور را مرور کنید." canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>دسته‌بندی‌ها</span></nav><h1 className="page-title">دسته‌بندی‌ها</h1><p className="page-intro">برای رسیدن به انتخاب مناسب، از دستهٔ موردنظرتان شروع کنید.</p></div>
      <section className="store-container store-section">
        {!APP_ID ? <EmptyState title="اتصال فروشگاه لازم است" body="دسته‌بندی نمونه نداریم. دسته‌های واقعی پس از اتصال اپ نمایش داده می‌شوند." /> : null}
        {APP_ID && query.isLoading ? <div className="category-grid">{[1, 2, 3].map((item) => <div className="skeleton-block category-card" key={item} />)}</div> : null}
        {APP_ID && query.isError ? <ErrorState title="دریافت دسته‌بندی‌ها ناموفق بود" onRetry={() => void query.refetch()} /> : null}
        {APP_ID && query.isSuccess && categories.length === 0 ? <EmptyState title="دسته‌بندی‌ای ثبت نشده است" body="مدیر فروشگاه می‌تواند دسته‌بندی‌ها را از پنل مدیریت اضافه کند." /> : null}
        {APP_ID && categories.length > 0 ? <div className="category-grid">{categories.map((category) => <Link className="category-card" key={category._id} to={`/categories/${encodeURIComponent(category.slug)}`}>{category.image ? <img src={category.image} alt="" loading="lazy" /> : <span className="category-no-image" aria-hidden="true" />}<span>{category.name}</span></Link>)}</div> : null}
      </section>
    </Chrome>
  );
}

export function CategoryProductsPage() {
  const { slug = '' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryQuery = useCategories({}, { enabled: Boolean(APP_ID) });
  const category = (categoryQuery.data || []).find((item) => item.slug === slug);
  const query = { ...catalogParams(searchParams), category: slug };
  return (
    <Chrome>
      <SeoHead title={`${category?.name || 'دسته‌بندی'} | فرم و خانه`} description={category?.description || 'محصولات ثبت‌شده در این دسته‌بندی را ببینید.'} canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/categories">دسته‌بندی‌ها</Link><span aria-hidden="true">/</span><span>{category?.name || 'دسته‌بندی'}</span></nav><h1 className="page-title">{category?.name || 'محصولات دسته‌بندی'}</h1>{category?.description ? <p className="page-intro">{category.description}</p> : null}</div>
      <section className="store-container store-section">
        <CatalogFilters searchParams={searchParams} setSearchParams={setSearchParams} />
        {APP_ID && categoryQuery.isLoading ? <div className="skeleton-block skeleton-line" aria-label="در حال دریافت دسته‌بندی" /> : null}
        {APP_ID && categoryQuery.isError ? <ErrorState title="دریافت اطلاعات دسته‌بندی ناموفق بود" onRetry={() => void categoryQuery.refetch()} /> : null}
        {(!APP_ID || categoryQuery.isSuccess) ? <ProductResults query={query} emptyTitle="در این دسته محصولی ثبت نشده است" /> : null}
      </section>
    </Chrome>
  );
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const value = searchParams.get('q') || '';
  const query = { ...catalogParams(searchParams), q: value || undefined };
  return (
    <Chrome>
      <SeoHead title={value ? `جست‌وجوی ${value} | فرم و خانه` : 'جست‌وجو | فرم و خانه'} description="جست‌وجوی محصولات واقعی فروشگاه فرم و خانه." canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>جست‌وجو</span></nav><h1 className="page-title">{value ? `نتیجه‌های جست‌وجوی «${value}»` : 'جست‌وجوی محصولات'}</h1><p className="page-intro">نتیجه‌ها از فهرست فروشگاه دریافت می‌شوند.</p></div>
      <section className="store-container store-section"><CatalogFilters searchParams={searchParams} setSearchParams={setSearchParams} />{value ? <ProductResults query={query} emptyTitle="نتیجه‌ای پیدا نشد" /> : <EmptyState title="عبارت جست‌وجو را وارد کنید" body="از کادر جست‌وجوی بالای صفحه استفاده کنید." />}</section>
    </Chrome>
  );
}
