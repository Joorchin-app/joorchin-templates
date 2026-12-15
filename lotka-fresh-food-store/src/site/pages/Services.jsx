import { createElement, useEffect, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Check, PackageCheck, ShieldCheck, Snowflake, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { listDeliveryMethods } from "@/api/plugins/delivery";
import { SeoHead } from "@/seo/SeoHead";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows } from "@/site/lib/commerce";

const STEPS = [
  { icon: PackageCheck, title: "services.liveCatalog", body: "services.liveCatalogBody" },
  { icon: Snowflake, title: "services.serverCart", body: "services.serverCartBody" },
  { icon: ShieldCheck, title: "services.checkout", body: "services.checkoutBody" },
];

export default function ServicesPage() {
  const { locale, t, dir } = useSiteLanguage();
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    listDeliveryMethods()
      .then((result) => { if (alive) setMethods(asRows(result).filter((row) => row.active !== false)); })
      .catch((reason) => { if (alive) setError(reason instanceof Error ? reason.message : t("services.deliveryError")); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [t]);

  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "روش کار و ارسال — لوتکا" : "How Lotka works"} description={locale === "fa" ? "گزینه‌های ارسال از پیکربندی فعال فروشگاه جورچین دریافت می‌شوند؛ تسویه و جمع مبلغ توسط سرور تأیید می‌شوند." : "Lotka’s delivery choices are read from Joorchin. The shop service validates checkout and the final total."} />
      <PageHeader eyebrow={t("services.eyebrow")} title={t("services.title")} body={t("services.lead")} />
      <section className="site-shell page-content">
        <div className="service-steps-grid">
          {STEPS.map(({ icon: Icon, title, body }, index) => <article className="service-step-card" key={title}><span className="step-number">0{index + 1}</span><span className="step-icon">{createElement(Icon, { size: 20 })}</span><h2>{t(title)}</h2><p>{t(body)}</p></article>)}
        </div>
        <section className="delivery-methods-panel">
          <div className="delivery-panel-heading"><span className="step-icon"><Truck size={20} /></span><div><p className="section-kicker">{t("services.deliveryTitle")}</p><h2>{t("services.deliveryTitle")}</h2></div></div>
          {loading ? <p className="muted-note">{t("common.loading")}</p> : null}
          {error ? <div className="inline-alert" role="alert"><p>{t("services.deliveryError")}</p><p>{error}</p></div> : null}
          {!loading && !error && !methods.length ? <div className="editorial-empty"><p>{t("services.deliveryEmpty")}</p><p className="muted-note">{t("setup.deliveryEmpty")}</p></div> : null}
          {!loading && !error && methods.length ? <ul className="delivery-method-list">{methods.map((method) => {
            const label = locale === "en" ? method.nameEn || method.name : method.nameFa || method.name;
            const kind = method.kind ? String(method.kind).replaceAll("_", " ") : "";
            return <li key={method._id || method.id || label}><span className="delivery-method-mark"><Check size={15} /></span><span><strong>{label}</strong>{kind ? <small>{kind}</small> : null}</span>{method.etaDays ? <span className="delivery-eta">{locale === "fa" ? `${method.etaDays} روز` : `${method.etaDays} days`}</span> : null}</li>;
          })}</ul> : null}
          <p className="muted-note delivery-truth-note">{locale === "fa" ? "هزینهٔ ارسال در کد ثابت نشده؛ سرویس فروشگاه آن را با توجه به روش انتخابی و مقصد محاسبه می‌کند." : "Delivery pricing is never hard-coded here; the shop service prices the selected method for the destination."}</p>
          <Link className="button button-fire" to="/products">{t("hero.shop")}<ArrowLeft size={16} /></Link>
        </section>
        <div className="process-note"><Snowflake size={20} /><p>{locale === "fa" ? "اطلاعات نهایی سفارش، قیمت و موجودی پس از تأیید سمت سرور نمایش داده می‌شود." : "The server confirms final product availability, prices and order totals before accepting checkout."}</p><ArrowUpLeft size={17} /></div>
      </section>
    </main>
  );
}
