import { useCallback } from "react";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getShippingMethods } from "@/api/plugins/ecommerce";
import { useContactInfo } from "@/api/plugins/contact-info";
import ContactChannels from "@/components/store/ContactChannels";
import { SeoHead } from "@/seo/SeoHead";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import { hasPersianText } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";
import { useSdkResource } from "@/lib/use-sdk-resource";

export default function InformationPage() {
  const loader = useCallback(() => getShippingMethods(), []);
  const shipping = useSdkResource(loader);
  const { byPlacement, loading: contactLoading, error: contactError } = useContactInfo();
  const methods = (shipping.data || [])
    .map((method) => ({
      method,
      name: hasPersianText(method?.name) ? method.name : method?.title,
    }))
    .filter(({ name }) => hasPersianText(name));

  return (
    <>
      <SeoHead title="اطلاعات خرید | فرم و خانه" description="اطلاعات ارسال و پیگیری خرید از فرم و خانه، بر پایه‌ی تنظیمات فروشگاه." />
      <main id="main" className="fh-main fh-page fh-info-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>اطلاعات خرید</span></nav>
          <header className="fh-page-heading"><h1>پیش از انتخاب، بدانید.</h1><p>اطلاعات زیر تنها زمانی نمایش داده می‌شود که فروشگاه آن را در جورچین تنظیم کرده باشد.</p></header>
          <div className="fh-info-grid">
            <section className="fh-info-panel" aria-labelledby="fh-shipping-title">
              <h2 id="fh-shipping-title">روش‌های ارسال</h2>
              {shipping.isLoading ? <LoadingState compact label="در حال دریافت روش‌های ارسال…" /> : null}
              {!shipping.isLoading && shipping.error ? <ErrorState compact message={persianErrorMessage(shipping.error, "روش‌های ارسال دریافت نشد.")} onRetry={shipping.retry} /> : null}
              {!shipping.isLoading && !shipping.error && methods.length ? <ul className="fh-method-list">{methods.map(({ method, name }) => <li key={method.id || method._id || method.name || method.title}><span>{name}</span>{method.description && hasPersianText(method.description) ? <p>{method.description}</p> : null}</li>)}</ul> : null}
              {!shipping.isLoading && !shipping.error && !methods.length ? <EmptyState title="روش ارسالی تنظیم نشده است" body="روش‌های قابل انتخاب پس از ثبت در فروشگاه نمایش داده می‌شوند." /> : null}
            </section>
            <section className="fh-info-panel fh-info-panel--quiet" aria-labelledby="fh-payment-title">
              <h2 id="fh-payment-title">پرداخت و نهایی‌سازی سفارش</h2>
              <p>مسیر پرداخت و ثبت نهایی سفارش در این نسخه فعال نشده است. تا زمان پیکربندی و بررسی در محیط جورچین، هیچ پرداخت یا سفارشی تأییدشده تلقی نمی‌شود.</p>
              <Link className="fh-text-link" to="/contact">پرسش از فروشگاه <ArrowLeft aria-hidden="true" size={17} /></Link>
            </section>
            <section className="fh-info-panel" aria-labelledby="fh-policy-title">
              <h2 id="fh-policy-title">قوانین و سیاست‌ها</h2>
              <p>متن رسمی حریم خصوصی، شرایط استفاده و بازگشت کالا باید از سوی فروشگاه تأیید و منتشر شود. تا آن زمان، شرایطی از طرف این وب‌سایت ساخته یا وعده داده نمی‌شود.</p>
              <div className="fh-info-panel__links"><Link to="/privacy">حریم خصوصی <ArrowUpLeft aria-hidden="true" size={16} /></Link><Link to="/terms">شرایط استفاده <ArrowUpLeft aria-hidden="true" size={16} /></Link></div>
            </section>
            {contactLoading ? <section className="fh-info-panel" aria-labelledby="fh-info-contact-title"><h2 id="fh-info-contact-title">ارتباط با فروشگاه</h2><LoadingState compact label="در حال دریافت راه‌های ارتباطی…" /></section> : contactError ? <section className="fh-info-panel" aria-labelledby="fh-info-contact-title"><h2 id="fh-info-contact-title">ارتباط با فروشگاه</h2><ErrorState compact message="اطلاعات تماس فروشگاه دریافت نشد." /></section> : byPlacement.contact?.length ? <section className="fh-info-panel" aria-labelledby="fh-info-contact-title"><h2 id="fh-info-contact-title">ارتباط با فروشگاه</h2><ContactChannels channels={byPlacement.contact} /></section> : null}
          </div>
        </div>
      </main>
    </>
  );
}
