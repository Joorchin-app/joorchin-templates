// @ts-check
import { Link } from 'react-router-dom';
import { APP_ID } from '@/api/joorchin';
import { useCategories, useProducts } from '@/api/plugins/ecommerce';
import { SeoHead } from '@/seo/SeoHead';
import { Chrome, EmptyState, ErrorState, NewsletterSignup, ProductCard, ProductGridSkeleton } from './Storefront';
import { image } from '@/lib/images';
import './storefront.css';

export default function Shop() {
  const productQuery = useProducts({ sort: '-created_at', limit: 8 }, { enabled: Boolean(APP_ID) });
  const categoryQuery = useCategories({}, { enabled: Boolean(APP_ID) });
  const products = productQuery.data || [];
  const categories = categoryQuery.data || [];
  const discounted = products.filter((product) => Number(product.compareAtPrice) > Number(product.price));

  return (
    <Chrome>
      <SeoHead
        title="فرم و خانه | مبلمان و دکور خانه"
        description="مجموعهٔ مبلمان و دکور خانه را از فروشگاه واقعی فرم و خانه ببینید. موجودی و قیمت در سرویس فروشگاه بررسی می‌شود."
        canonical={undefined}
        ogImage={undefined}
      />
      <section className="store-container store-hero">
        <div className="hero-copy">
          <span className="hero-kicker">خانه، با نگاه تازه</span>
          <h1 className="hero-title">خانه را با <em>جزئیات</em> خودتان بسازید.</h1>
          <p>مبلمان و وسایل خانه را از مجموعهٔ ثبت‌شدهٔ فروشگاه ببینید و برای فضای خود انتخاب کنید.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/products">دیدن محصولات</Link>
            <Link className="button button-outline" to="/categories">کاوش دسته‌بندی‌ها</Link>
          </div>
        </div>
        <figure className="hero-media">
          <img src={image('homeInterior', { width: 1280, format: 'webp' })} alt="فضای نشیمن روشن با مبلمان چوبی و پارچه‌ای" fetchPriority="high" />
          <figcaption>الهام برای خانهٔ امروز</figcaption>
        </figure>
      </section>

      <section className="store-section store-section-alt">
        <div className="store-container">
          <div className="section-heading section-heading-stack">
            <h2>از کجا شروع کنیم؟</h2>
            <p>دسته‌بندی‌های فعال فروشگاه را ببینید.</p>
          </div>
          {!APP_ID ? <EmptyState title="فروشگاه هنوز به مقصد Joorchin متصل نشده است" body="پس از اتصال اپ به فروشگاه، دسته‌بندی‌ها و محصولات واقعی در اینجا نمایش داده می‌شوند." /> : null}
          {APP_ID && categoryQuery.isLoading ? <div className="category-grid" aria-label="در حال بارگذاری دسته‌بندی‌ها">{[1, 2, 3].map((n) => <div className="skeleton-block category-card" key={n} />)}</div> : null}
          {APP_ID && categoryQuery.isError ? <ErrorState title="دریافت دسته‌بندی‌ها ناموفق بود" onRetry={() => void categoryQuery.refetch()} /> : null}
          {APP_ID && categoryQuery.isSuccess && categories.length === 0 ? <EmptyState title="هنوز دسته‌بندی‌ای ثبت نشده است" body="دسته‌بندی‌های فروشگاه پس از ثبت توسط مدیر در این بخش دیده می‌شوند." /> : null}
          {APP_ID && categories.length > 0 ? (
            <div className="category-grid">
              {categories.slice(0, 6).map((category) => (
                <Link className="category-card" key={category._id} to={`/categories/${encodeURIComponent(category.slug)}`}>
                  {category.image ? <img src={category.image} alt="" loading="lazy" /> : <span className="category-no-image" aria-hidden="true" />}
                  <span>{category.name}</span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="store-section">
        <div className="store-container">
          <div className="section-heading">
            <div><h2>تازه‌های فروشگاه</h2><p>آخرین محصولاتی که در فروشگاه ثبت شده‌اند.</p></div>
            <Link className="text-link" to="/products">همهٔ محصولات</Link>
          </div>
          {!APP_ID ? <EmptyState title="نمایش محصولات نیازمند اتصال فروشگاه است" body="این قالب از محصول یا قیمت نمونه استفاده نمی‌کند. اطلاعات پس از اتصال مقصد واقعی بارگذاری می‌شود." /> : null}
          {APP_ID && productQuery.isLoading ? <ProductGridSkeleton /> : null}
          {APP_ID && productQuery.isError ? <ErrorState title="دریافت محصولات ناموفق بود" onRetry={() => void productQuery.refetch()} /> : null}
          {APP_ID && productQuery.isSuccess && products.length === 0 ? <EmptyState title="محصولی برای نمایش وجود ندارد" body="با ثبت محصولات فعال در پنل فروشگاه، این بخش به‌روز می‌شود." /> : null}
          {APP_ID && products.length > 0 ? <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} />)}</div> : null}
        </div>
      </section>

      {discounted.length > 0 ? (
        <section className="store-section store-section-featured">
          <div className="store-container">
            <div className="section-heading">
              <div><h2>قیمت‌های ویژهٔ ثبت‌شده</h2><p>فقط محصولاتی که قیمت مرجع و قیمت فعلی آن‌ها از فروشگاه دریافت شده است.</p></div>
              <Link className="text-link" to="/products?discount=true">مشاهدهٔ همه</Link>
            </div>
            <div className="product-grid">{discounted.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} compact />)}</div>
          </div>
        </section>
      ) : null}

      <section className="store-section store-section-alt">
        <div className="store-container room-feature">
          <div><h2>برای هر گوشهٔ خانه</h2><p>دسته‌ها را بر اساس چیزی که دنبالش هستید مرور کنید.</p><Link className="button button-primary" to="/categories">رفتن به دسته‌بندی‌ها</Link></div>
          <div className="room-note" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </section>
      <NewsletterSignup />
    </Chrome>
  );
}
