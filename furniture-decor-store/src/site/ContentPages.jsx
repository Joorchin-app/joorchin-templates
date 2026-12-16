// @ts-check
import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { APP_ID } from '@/api/joorchin';
import { listPosts, getPost, getPage } from '@/api/plugins/cms';
import { listFaqs } from '@/api/plugins/faq-kb';
import { getContactInfo } from '@/api/plugins/contact-info';
import { submitContactMessage } from '@/api/plugins/forms';
import { ArticleSeo } from '@/seo/EntitySeo';
import { SeoHead } from '@/seo/SeoHead';
import { Chrome, EmptyState, ErrorState } from './Storefront';
import { errorMessage, formatJalaliDate } from './presentation';
import './storefront.css';

/** @param {unknown} value @returns {Record<string, unknown> | null} */
function objectFrom(value) {
  if (Array.isArray(value)) return value[0] && typeof value[0] === 'object' ? value[0] : null;
  return value && typeof value === 'object' ? /** @type {Record<string, unknown>} */ (value) : null;
}

/** @param {unknown} value @returns {Array<Record<string, unknown>>} */
function postRows(value) {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object' && 'items' in value && Array.isArray(value.items)) return value.items;
  return [];
}

export function MagazinePage() {
  const query = useQuery({ queryKey: ['published-magazine-posts', APP_ID], queryFn: () => listPosts({ limit: 24 }), enabled: Boolean(APP_ID), staleTime: 30_000 });
  const posts = postRows(query.data);
  return (
    <Chrome>
      <SeoHead title="مجلهٔ خانه | فرم و خانه" description="مقاله‌های منتشرشدهٔ فروشگاه دربارهٔ مبلمان و دکور خانه." canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>مجله</span></nav><h1 className="page-title">مجلهٔ خانه</h1><p className="page-intro">مطلب‌های منتشرشده را از تحریریهٔ فروشگاه بخوانید.</p></div>
      <section className="store-container store-section">
        {!APP_ID ? <EmptyState title="اتصال فروشگاه لازم است" body="برای نمایش نوشته‌ها، اپ باید به مقصد Joorchin متصل باشد." /> : null}
        {APP_ID && query.isLoading ? <div className="post-skeleton-grid">{[1, 2, 3].map((item) => <div className="skeleton-block post-skeleton" key={item} />)}</div> : null}
        {APP_ID && query.isError ? <ErrorState title="نوشته‌ها بارگذاری نشدند" onRetry={() => void query.refetch()} /> : null}
        {APP_ID && query.isSuccess && posts.length === 0 ? <EmptyState title="هنوز نوشته‌ای منتشر نشده است" body="نوشته‌های مجله پس از انتشار از پنل مدیریت اینجا نمایش داده می‌شوند." /> : null}
        {APP_ID && posts.length > 0 ? <div className="post-grid">{posts.map((post, index) => {
          const id = String(post.slug || post._id || index);
          const image = typeof post.coverImageUrl === 'string' ? post.coverImageUrl : '';
          const publishedAt = typeof post.created_at === 'string' ? post.created_at : '';
          const publishedDate = formatJalaliDate(publishedAt);
          return <article className="post-card" key={id}>{image ? <img src={image} alt={String(post.coverAlt || '')} loading="lazy" /> : <div className="post-no-image" aria-hidden="true" />}<div>{publishedDate ? <time className="post-date" dateTime={publishedAt}>{publishedDate}</time> : null}<h2><Link to={`/magazine/${encodeURIComponent(id)}`}>{String(post.title || 'نوشتهٔ مجله')}</Link></h2><p>{String(post.excerpt || '')}</p><Link className="text-link" to={`/magazine/${encodeURIComponent(id)}`}>خواندن مطلب</Link></div></article>;
        })}</div> : null}
      </section>
    </Chrome>
  );
}

export function MagazineArticlePage() {
  const { slug = '' } = useParams();
  const query = useQuery({ queryKey: ['published-magazine-post', APP_ID, slug], queryFn: () => getPost(slug), enabled: Boolean(APP_ID && slug), staleTime: 30_000 });
  const post = objectFrom(query.data);
  return (
    <Chrome>
      {post ? <ArticleSeo post={/** @type {any} */ (post)} publisher="فرم و خانه" authorName="تحریریهٔ فرم و خانه" canonical={undefined} /> : <SeoHead title="مجلهٔ خانه | فرم و خانه" description="مطلب‌های منتشرشدهٔ مجلهٔ فرم و خانه." canonical={undefined} ogImage={undefined} />}
      {!APP_ID ? <div className="store-container store-section"><EmptyState title="اتصال فروشگاه لازم است" body="مطلب نمونه نمایش داده نمی‌شود." /></div> : null}
      {APP_ID && query.isLoading ? <div className="store-container store-section"><div className="skeleton-block skeleton-line" /><div className="skeleton-block skeleton-line" /></div> : null}
      {APP_ID && query.isError ? <div className="store-container store-section"><ErrorState title="دریافت مطلب ناموفق بود" onRetry={() => void query.refetch()} /></div> : null}
      {APP_ID && query.isSuccess && !post ? <div className="store-container store-section"><EmptyState title="این مطلب پیدا نشد" body="ممکن است نوشته از مجله برداشته شده باشد." /></div> : null}
      {post ? <article className="store-container article-page"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/magazine">مجله</Link><span aria-hidden="true">/</span><span>{String(post.title || '')}</span></nav><h1 className="page-title">{String(post.title || '')}</h1>{typeof post.created_at === 'string' && formatJalaliDate(post.created_at) ? <time className="post-date" dateTime={post.created_at}>{formatJalaliDate(post.created_at)}</time> : null}{String(post.excerpt || '') ? <p className="article-excerpt">{String(post.excerpt)}</p> : null}{typeof post.coverImageUrl === 'string' ? <img className="article-cover" src={post.coverImageUrl} alt={String(post.coverAlt || '')} /> : null}<div className="article-body">{String(post.body || '')}</div><Link className="text-link" to="/magazine">بازگشت به مجله</Link></article> : null}
    </Chrome>
  );
}

export function PublishedPage() {
  const location = useLocation();
  const key = location.pathname.split('/').filter(Boolean).at(-1) || '';
  const query = useQuery({ queryKey: ['published-static-page', APP_ID, key], queryFn: () => getPage(key), enabled: Boolean(APP_ID && key), staleTime: 30_000 });
  const page = objectFrom(query.data);
  /** @type {Record<string, string>} */
  const titles = { about: 'دربارهٔ ما', terms: 'شرایط استفاده', privacy: 'حریم خصوصی', 'shipping-returns': 'ارسال و بازگشت کالا' };
  const title = titles[key] || 'اطلاعات فروشگاه';
  return (
    <Chrome>
      {page ? <ArticleSeo post={/** @type {any} */ (page)} publisher="فرم و خانه" authorName="تحریریهٔ فرم و خانه" canonical={undefined} /> : <SeoHead title={`${title} | فرم و خانه`} description={`${title} و اطلاعات منتشرشدهٔ فروشگاه فرم و خانه.`} canonical={undefined} ogImage={undefined} />}
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>{title}</span></nav><h1 className="page-title">{String(page?.title || title)}</h1></div>
      {!APP_ID ? <div className="store-container store-section"><EmptyState title="اطلاعات صفحه منتشر نشده است" body="این بخش از محتوای منتشرشدهٔ مدیریت فروشگاه خوانده می‌شود." /></div> : null}
      {APP_ID && query.isLoading ? <div className="store-container store-section"><div className="skeleton-block skeleton-line" /></div> : null}
      {APP_ID && query.isError ? <div className="store-container store-section"><ErrorState title="دریافت محتوا ناموفق بود" onRetry={() => void query.refetch()} /></div> : null}
      {APP_ID && query.isSuccess && !page ? <div className="store-container store-section"><EmptyState title="محتوایی برای این صفحه ثبت نشده است" body="مدیر فروشگاه می‌تواند صفحه را از بخش مدیریت محتوا منتشر کند." /></div> : null}
      {page ? <article className="store-container article-page"><div className="article-body">{String(page.body || page.content || page.text || '')}</div></article> : null}
    </Chrome>
  );
}

export function FaqPage() {
  const query = useQuery({ queryKey: ['store-faq', APP_ID], queryFn: () => listFaqs({ limit: 50 }), enabled: Boolean(APP_ID), staleTime: 30_000 });
  const entries = postRows(query.data);
  return (
    <Chrome>
      <SeoHead title="پرسش‌های متداول | فرم و خانه" description="پاسخ پرسش‌های متداول منتشرشدهٔ فروشگاه." canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>پرسش‌های متداول</span></nav><h1 className="page-title">پرسش‌های متداول</h1></div>
      <section className="store-container store-section">
        {!APP_ID ? <EmptyState title="اتصال فروشگاه لازم است" body="پاسخ نمونه نمایش داده نمی‌شود." /> : null}
        {APP_ID && query.isLoading ? <div className="skeleton-block skeleton-line" /> : null}
        {APP_ID && query.isError ? <ErrorState title="پرسش‌ها بارگذاری نشدند" onRetry={() => void query.refetch()} /> : null}
        {APP_ID && query.isSuccess && entries.length === 0 ? <EmptyState title="پرسشی منتشر نشده است" body="پرسش‌ها و پاسخ‌ها پس از ثبت در پنل فروشگاه نمایش داده می‌شوند." /> : null}
        {entries.length > 0 ? <div className="faq-list">{entries.map((entry, index) => <details key={String(entry._id || index)}><summary>{String(entry.question || '')}</summary><p>{String(entry.answer || '')}</p></details>)}</div> : null}
      </section>
    </Chrome>
  );
}

export function ContactPage() {
  const contactsQuery = useQuery({ queryKey: ['store-contact-info', APP_ID], queryFn: getContactInfo, enabled: Boolean(APP_ID), staleTime: 60_000 });
  const [sent, setSent] = useState(false);
  /** @type {import('@tanstack/react-query').UseMutationResult<unknown, Error, Record<string, unknown>>} */
  const mutation = useMutation({ mutationFn: (data) => submitContactMessage(data), onSuccess: () => setSent(true) });
  /** @param {import('react').FormEvent<HTMLFormElement>} event */
  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({ name: String(form.get('name') || ''), email: String(form.get('email') || ''), phone: String(form.get('phone') || ''), message: String(form.get('message') || ''), language: 'fa' });
  }
  const channels = contactsQuery.data?.channels || [];
  return (
    <Chrome>
      <SeoHead title="تماس با ما | فرم و خانه" description="اطلاعات تماس منتشرشده و فرم ارتباط با فروشگاه فرم و خانه." canonical={undefined} ogImage={undefined} />
      <div className="store-container store-page-head"><nav className="breadcrumbs" aria-label="مسیر راهنما"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>تماس با ما</span></nav><h1 className="page-title">تماس با ما</h1><p className="page-intro">راه‌های ارتباطی منتشرشدهٔ فروشگاه را ببینید یا برای ما پیام بفرستید.</p></div>
      <section className="store-container contact-layout">
        <div className="contact-channels">
          {!APP_ID ? <EmptyState title="اطلاعات تماس در دسترس نیست" body="فروشگاه به مقصد Joorchin متصل نشده است." /> : null}
          {APP_ID && contactsQuery.isLoading ? <div className="skeleton-block skeleton-line" /> : null}
          {APP_ID && contactsQuery.isError ? <ErrorState title="اطلاعات تماس بارگذاری نشد" onRetry={() => void contactsQuery.refetch()} /> : null}
          {channels.map((channel) => <div className="contact-channel" key={channel.id}><span>{channel.label}</span>{channel.href ? <a href={channel.href}>{channel.value}</a> : <strong>{channel.value}</strong>}</div>)}
          {APP_ID && contactsQuery.isSuccess && channels.length === 0 ? <EmptyState title="راه ارتباطی ثبت نشده است" body="مدیر فروشگاه می‌تواند اطلاعات تماس را در پنل ثبت کند." /> : null}
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>پیام شما</h2>
          {sent ? <p className="success-message" role="status">پیام شما با موفقیت برای فروشگاه ارسال شد.</p> : <>
            <label>نام و نام خانوادگی<input name="name" autoComplete="name" required /></label>
            <label>پست الکترونیکی<input name="email" type="email" autoComplete="email" required /></label>
            <label>شمارهٔ تماس<input name="phone" type="tel" autoComplete="tel" /></label>
            <label>متن پیام<textarea name="message" rows={5} required /></label>
            {mutation.isError ? <p className="inline-error" role="alert">{errorMessage(mutation.error)}</p> : null}
            <button className="button button-primary" type="submit" disabled={mutation.isPending || !APP_ID}>{mutation.isPending ? 'در حال ارسال…' : 'ارسال پیام'}</button>
          </>}
        </form>
      </section>
    </Chrome>
  );
}
