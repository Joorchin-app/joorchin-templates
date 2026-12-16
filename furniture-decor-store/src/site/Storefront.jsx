// @ts-check
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { APP_ID } from '@/api/joorchin';
import { getCart, searchProducts, addToCart, SHOP_ROUTES } from '@/api/plugins/ecommerce';
import { subscribe } from '@/api/plugins/newsletter';
import { formatToman, productImage, productPath } from './presentation';
import './storefront.css';

/** @typedef {import('../api/plugin-models').EcommerceProductRow} Product */

/** @param {{children: import('react').ReactNode}} props */
export function Chrome({ children }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const cartQuery = useQuery({
    queryKey: ['storefront-cart-count', APP_ID],
    queryFn: getCart,
    enabled: Boolean(APP_ID),
    staleTime: 20_000,
  });
  const suggestions = useQuery({
    queryKey: ['storefront-suggestions', APP_ID, search.trim()],
    queryFn: () => searchProducts({ q: search.trim(), limit: 5 }),
    enabled: Boolean(APP_ID) && search.trim().length > 1 && searchOpen,
    staleTime: 20_000,
  });
  const cartCount = (cartQuery.data?.items || []).reduce((sum, row) => sum + (Number(row.qty) || 0), 0);
  const isHome = location.pathname === '/';

  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function submitSearch(event) {
    event.preventDefault();
    const value = search.trim();
    if (!value) return;
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <div className="storefront" dir="rtl" lang="fa">
      <div className="announcement">انتخاب‌های خانه، با دقت و سلیقه</div>
      <header className="store-header">
        <div className="header-row store-container">
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span>{menuOpen ? 'بستن' : 'فهرست'}</span>
          </button>
          <Link className="wordmark" to="/" aria-label="فرم و خانه، صفحهٔ اصلی">
            <span className="wordmark-mark" aria-hidden="true">ف</span>
            <span>فرم و خانه</span>
          </Link>
          <nav id="main-navigation" className={`main-navigation ${menuOpen ? 'is-open' : ''}`} aria-label="ناوبری اصلی">
            <Link aria-current={isHome ? 'page' : undefined} to="/" onClick={() => setMenuOpen(false)}>خانه</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>همهٔ محصولات</Link>
            <Link to="/categories" onClick={() => setMenuOpen(false)}>دسته‌بندی‌ها</Link>
            <Link to="/magazine" onClick={() => setMenuOpen(false)}>مجله</Link>
          </nav>
          <div className="header-actions">
            <button type="button" className="header-link search-trigger" aria-expanded={searchOpen} aria-controls="header-search-panel" onClick={() => setSearchOpen((open) => !open)}>جست‌وجو</button>
            <Link className="header-link account-link" to={SHOP_ROUTES.account}>حساب کاربری</Link>
            <Link className="header-link cart-link" to={SHOP_ROUTES.cart} aria-label={`سبد خرید، ${new Intl.NumberFormat('fa-IR').format(cartCount)} کالا`}>
              سبد خرید{cartCount > 0 ? <span className="count-badge">{new Intl.NumberFormat('fa-IR').format(cartCount)}</span> : null}
            </Link>
          </div>
        </div>
        {searchOpen ? (
          <div id="header-search-panel" className="search-panel store-container">
            <form className="search-form" role="search" onSubmit={submitSearch}>
              <label className="sr-only" htmlFor="header-search">جست‌وجوی محصولات</label>
              <input id="header-search" autoFocus type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="نام محصول یا دسته را بنویسید" />
              <button className="button button-primary button-small" type="submit">جست‌وجو</button>
            </form>
            {search.trim().length > 1 ? (
              <div className="search-suggestions" aria-live="polite">
                {suggestions.isFetching ? <p className="muted-copy">در حال جست‌وجو…</p> : null}
                {suggestions.isError ? <p role="alert">نتیجه‌ها بارگذاری نشدند. جست‌وجو را در صفحهٔ نتایج ادامه دهید.</p> : null}
                {(Array.isArray(suggestions.data) ? /** @type {Product[]} */ (/** @type {unknown} */ (suggestions.data)) : []).map((product) => (
                  <Link key={product._id} className="suggestion-row" to={productPath(product)} onClick={() => setSearchOpen(false)}>
                    {productImage(product) ? <img src={productImage(product)} alt="" loading="lazy" /> : <span className="suggestion-no-image" aria-hidden="true" />}
                    <span>{product.title}</span><strong>{formatToman(product.price, product.currency)}</strong>
                  </Link>
                ))}
                {!suggestions.isFetching && !suggestions.isError && (suggestions.data || []).length === 0 ? <p className="muted-copy">محصولی با این عبارت پیدا نشد.</p> : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </header>
      <main id="main-content">{children}</main>
      <footer className="store-footer">
        <div className="store-container footer-grid">
          <div className="footer-brand">
            <Link className="wordmark" to="/"><span className="wordmark-mark" aria-hidden="true">ف</span><span>فرم و خانه</span></Link>
            <p>برای خانه‌ای که روایت خودش را دارد.</p>
          </div>
          <div><h2>راهنمای خرید</h2><Link to="/products">محصولات</Link><Link to="/categories">دسته‌بندی‌ها</Link><Link to={SHOP_ROUTES.orders}>پیگیری سفارش‌ها</Link></div>
          <div><h2>همراه شما</h2><Link to="/about">دربارهٔ ما</Link><Link to="/contact">تماس با ما</Link><Link to="/faq">پرسش‌های متداول</Link><Link to="/shipping-returns">ارسال و بازگشت</Link><Link to="/terms">شرایط استفاده</Link><Link to="/privacy">حریم خصوصی</Link></div>
          <div className="footer-checkout"><span className="footer-line" />
            <p>قیمت و موجودی هر کالا هنگام خرید از سرویس فروشگاه بررسی می‌شود.</p>
            <Link className="button button-light" to={SHOP_ROUTES.cart}>رفتن به سبد خرید</Link>
          </div>
        </div>
        <div className="store-container footer-bottom"><span>فرم و خانه</span><span>تمام قیمت‌ها به تومان نمایش داده می‌شوند.</span></div>
      </footer>
      <nav className="mobile-dock" aria-label="ناوبری سریع">
        <Link to="/">خانه</Link><Link to="/products">محصولات</Link><Link to={SHOP_ROUTES.cart}>سبد {cartCount > 0 ? new Intl.NumberFormat('fa-IR').format(cartCount) : ''}</Link><Link to={SHOP_ROUTES.account}>حساب</Link>
      </nav>
    </div>
  );
}

/** @param {{product: Product, compact?: boolean}} props */
export function ProductCard({ product, compact = false }) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: () => addToCart(product._id, 1),
    onSuccess: () => queryClient.invalidateQueries(),
  });
  const image = productImage(product);
  const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;
  return (
    <article className={`product-card ${compact ? 'product-card-compact' : ''}`}>
      <Link className="product-visual" to={productPath(product)} aria-label={`دیدن ${product.title}`}>
        {image ? <img src={image} alt={product.title} loading="lazy" /> : <span className="image-unavailable">تصویر این محصول ثبت نشده است</span>}
        {typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price ? <span className="product-badge">پیشنهاد ویژه</span> : null}
      </Link>
      <div className="product-card-info">
        <Link className="product-name" to={productPath(product)}>{product.title}</Link>
        <div className="product-price-row">
          <strong>{formatToman(product.price, product.currency)}</strong>
          {typeof product.compareAtPrice === 'number' && product.compareAtPrice > product.price ? <del>{formatToman(product.compareAtPrice, product.currency)}</del> : null}
        </div>
        <div className="product-actions">
          <Link className="text-link" to={productPath(product)}>جزئیات کالا</Link>
          {hasVariants ? <Link className="button button-outline button-small" to={productPath(product)}>انتخاب ویژگی</Link> : (
            <button className="button button-primary button-small" type="button" disabled={mutation.isPending || product.stock === 0} onClick={() => mutation.mutate()}>
              {product.stock === 0 ? 'ناموجود' : mutation.isPending ? 'در حال افزودن…' : 'افزودن به سبد'}
            </button>
          )}
        </div>
        {mutation.isError ? <p className="inline-error" role="alert">{mutation.error.message}</p> : null}
      </div>
    </article>
  );
}

export function ProductGridSkeleton({ count = 4 }) {
  return <div className="product-grid" aria-label="در حال بارگذاری محصولات">{Array.from({ length: count }, (_, index) => <div className="product-skeleton" key={index}><div className="skeleton-block skeleton-image" /><div className="skeleton-block skeleton-line" /><div className="skeleton-block skeleton-line short" /></div>)}</div>;
}

/** @param {{title: string, onRetry: () => void}} props */
export function ErrorState({ title, onRetry }) {
  return <div className="state-panel error-state" role="alert"><h2>{title}</h2><p>ارتباط با فروشگاه برقرار نشد. دوباره تلاش کنید.</p><button className="button button-primary" type="button" onClick={onRetry}>تلاش دوباره</button></div>;
}

/** @param {{title: string, body: string}} props */
export function EmptyState({ title, body }) {
  return <div className="state-panel empty-state"><span className="empty-mark" aria-hidden="true">ف</span><h2>{title}</h2><p>{body}</p></div>;
}

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const mutation = useMutation({
    mutationFn: () => subscribe({ email: email.trim(), source: 'storefront' }),
    onSuccess: () => { setNotice('درخواست عضویت شما ثبت شد.'); setEmail(''); },
    onError: (error) => setNotice(error instanceof Error ? error.message : 'ثبت درخواست ناموفق بود. دوباره تلاش کنید.'),
  });
  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function submit(event) {
    event.preventDefault();
    if (APP_ID && email.trim()) mutation.mutate();
  }
  return (
    <section className="newsletter-section">
      <div className="store-container newsletter-layout">
        <div><h2>خبرهای تازهٔ فروشگاه</h2><p>برای دریافت خبرهای منتشرشده، نشانی ایمیل خود را ثبت کنید.</p></div>
        <form className="newsletter-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="newsletter-email">نشانی ایمیل</label>
          <input id="newsletter-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="نشانی ایمیل" />
          <button className="button button-light" type="submit" disabled={!APP_ID || mutation.isPending}>{mutation.isPending ? 'در حال ثبت…' : 'عضویت'}</button>
          {notice ? <p className={mutation.isError ? 'inline-error' : 'newsletter-status'} role="status">{notice}</p> : null}
          {!APP_ID ? <p className="newsletter-status">برای ثبت عضویت، فروشگاه باید به مقصد Joorchin متصل باشد.</p> : null}
        </form>
      </div>
    </section>
  );
}
