import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SeoHead } from "@/seo/SeoHead";

export default function PrivacyPage() {
  return (
    <>
      <SeoHead title="حریم خصوصی | فرم و خانه" description="وضعیت انتشار سیاست حریم خصوصی فروشگاه فرم و خانه." />
      <main id="main" className="fh-main fh-page fh-legal-page">
        <div className="fh-container fh-legal-page__inner">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><Link to="/information">اطلاعات خرید</Link><span aria-hidden="true">/</span><span>حریم خصوصی</span></nav>
          <header className="fh-page-heading"><h1>حریم خصوصی</h1></header>
          <div className="fh-legal-notice" role="status"><span className="fh-legal-notice__mark" aria-hidden="true" /><div><h2>متن رسمی هنوز منتشر نشده است.</h2><p>سیاست حریم خصوصی باید از سوی فروشگاه بررسی و تأیید شود. برای پرسش درباره‌ی نحوه‌ی استفاده از اطلاعات فرم تماس، پیش از ارسال اطلاعات با فروشگاه ارتباط بگیرید.</p><Link className="fh-text-link" to="/contact">رفتن به صفحه‌ی تماس <ArrowLeft aria-hidden="true" size={17} /></Link></div></div>
        </div>
      </main>
    </>
  );
}
