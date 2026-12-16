import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { useContactInfo } from "@/api/plugins/contact-info";
import ContactChannels from "@/components/store/ContactChannels";
import { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import Reveal from "@/components/store/Reveal";
import { SeoHead } from "@/seo/SeoHead";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";

export default function AboutPage() {
  const { byPlacement, loading: contactLoading, error: contactError } = useContactInfo();
  return (
    <>
      <SeoHead title="داستان فرم و خانه" description="آشنایی با نگاه فرم و خانه به مبلمان، دکور و ساختن فضایی آرام برای زندگی." />
      <main id="main" className="fh-main fh-page fh-about-page">
        <div className="fh-container">
          <nav className="fh-breadcrumbs" aria-label="مسیر صفحه"><Link to="/">خانه</Link><span aria-hidden="true">/</span><span>داستان ما</span></nav>
          <header className="fh-about-intro">
            <h1>خانه، از دلِ انتخاب‌های کوچک ساخته می‌شود.</h1>
            <p>فرم و خانه نگاهی آرام به مبلمان و دکور دارد؛ نگاهی که زیبایی را در تناسب، کاربرد و بافت‌های طبیعی جست‌وجو می‌کند.</p>
          </header>
          <figure className="fh-about-hero">
            <img src={image("heroEditorial", { width: 1800, format: "webp" })} alt="فضایی روشن با مبل گرم‌رنگ و میز چوبی در خانه‌ای آرام" width="1586" height="992" fetchPriority="high" />
            <figcaption>فرم و خانه؛ جایی برای زندگی روزمره</figcaption>
          </figure>
          <Reveal className="fh-about-story" aria-labelledby="fh-about-story-title">
            <div className="fh-about-story__heading"><h2 id="fh-about-story-title">سادگی، به‌معنای توجه است.</h2></div>
            <div className="fh-about-story__copy">
              <p>به نسبت‌ها، به لمس چوب، به نور روی پارچه و به فاصله‌ای که میان وسایل باقی می‌ماند. همین جزئیات کوچک‌اند که یک فضا را برای زندگی روزانه دل‌نشین می‌کنند.</p>
              <p>در این فروشگاه، کالاها و مجموعه‌ها از فهرست واقعی فروشگاه دریافت می‌شوند. ویژگی‌ها، قیمت‌ها و گزینه‌های خرید را در هر صفحه از اطلاعات ثبت‌شده‌ی همان کالا ببینید.</p>
            </div>
          </Reveal>
          <section className="fh-about-materials" aria-labelledby="fh-about-materials-title">
            <figure><img src={image("materialStudy", { width: 1000, format: "webp" })} alt="بافت نزدیک چوب گردو، پارچه‌ی کتان و سنگ روشن" width="1536" height="1024" loading="lazy" /></figure>
            <div><h2 id="fh-about-materials-title">زیباییِ قابل لمس</h2><p>چوب، پارچه و سنگ هرکدام نور و بافت را به شیوه‌ای متفاوت بازتاب می‌دهند. ترکیب سنجیده‌ی آن‌ها می‌تواند خانه را ساده‌تر، گرم‌تر و شخصی‌تر کند.</p></div>
          </section>
          {contactLoading ? <section className="fh-about-contact"><h2>راه‌های ارتباطی</h2><LoadingState compact label="در حال دریافت راه‌های ارتباطی…" /></section> : contactError ? <section className="fh-about-contact"><h2>راه‌های ارتباطی</h2><ErrorState compact message="اطلاعات تماس فروشگاه دریافت نشد." /></section> : byPlacement.about?.length ? <section className="fh-about-contact"><h2>راه‌های ارتباطی</h2><ContactChannels channels={byPlacement.about} /></section> : null}
          <div className="fh-about-cta"><Link className="fh-button" to={SHOP_ROUTES.shopIndex}>رفتن به فروشگاه <ArrowLeft aria-hidden="true" size={17} /></Link></div>
        </div>
      </main>
    </>
  );
}
