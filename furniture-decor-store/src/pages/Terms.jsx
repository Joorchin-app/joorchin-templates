import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SeoHead } from "@/seo/SeoHead";

export default function TermsPage() {
  return (
    <>
      <SeoHead title="شرایط استفاده | فرم و خانه" description="وضعیت انتشار شرایط استفاده از فروشگاه فرم و خانه." />
      <main id="main" className="fh-main fh-page fh-legal-page">
        <div className="fh-container fh-legal-page__inner">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/information">اطلاعات خرید</Link><span aria-hidden="true">/</span><span>شرایط استفاده</span></nav>
          <header className="fh-page-heading"><h1>شرایط استفاده</h1></header>
          <div className="fh-legal-notice" role="status"><span className="fh-legal-notice__mark" aria-hidden="true" /><div><h2>شرایط رسمی هنوز منتشر نشده است.</h2><p>پیش از انتشار فروشگاه، متن شرایط استفاده و قواعد خرید باید توسط مالک فروشگاه ثبت و تأیید شود. این صفحه جایگزین متن حقوقی فروشگاه نیست.</p><Link className="fh-text-link" to="/contact">پرسش از فروشگاه <ArrowLeft aria-hidden="true" size={17} /></Link></div></div>
        </div>
      </main>
    </>
  );
}
