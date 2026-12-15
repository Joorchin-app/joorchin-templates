import { createElement } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpLeft, Fish, Leaf, PackageCheck, ShieldCheck, Snowflake } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import { useCategories, useProductSearch } from "@/api/plugins/ecommerce";
import { image } from "@/lib/images";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd } from "@/seo/EntitySeo";
import { organizationJsonLd } from "@/seo/jsonld";
import ProductCard from "@/site/components/ProductCard";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows, imageSource, safeInternalPath } from "@/site/lib/commerce";

const STEPS = [
  { icon: Fish, title: "home.stepBrowse", body: "home.stepBrowseBody" },
  { icon: PackageCheck, title: "home.stepCart", body: "home.stepCartBody" },
  { icon: ShieldCheck, title: "home.stepCheckout", body: "home.stepCheckoutBody" },
];

function ContentField({ row, name, fallback }) {
  const { field } = useSiteLanguage();
  return field(row, name, fallback);
}

export default function HomePage() {
  const { locale, t, dir, field } = useSiteLanguage();
  const contentQuery = useEntityList("site_content", { sort: "sortOrder", limit: 40 });
  const translationsQuery = useEntityList("product_copy", { limit: 100 });
  const productsQuery = useProductSearch({ limit: 4, skip: 0 });
  const categoriesQuery = useCategories({}, { enabled: true });
  const content = asRows(contentQuery.data);
  const translations = asRows(translationsQuery.data);
  const products = asRows(productsQuery.data);
  const categories = asRows(categoriesQuery.data);
  const hero = content.find((row) => row.kind === "hero" && row.key === "home-hero");
  const heroImage = imageSource(hero?.image) || image("hero_fresh_market", { width: 1800, format: "webp" });
  const heroEyebrow = <ContentField row={hero} name="eyebrow" fallback={t("hero.eyebrow")} />;
  const heroTitle = <ContentField row={hero} name="title" fallback={`${t("hero.titleFirst")} ${t("hero.titleSecond")}`} />;
  const heroBody = <ContentField row={hero} name="body" fallback={t("hero.body")} />;
  const heroAlt = field(hero, "imageAlt", t("hero.imageAlt"));
  const actionLabel = <ContentField row={hero} name="actionLabel" fallback={t("hero.shop")} />;
  const actionPath = safeInternalPath(hero?.actionHref, "/products");
  const homeSections = content.filter((row) => row.kind === "section");
  const announcement = homeSections[0];

  return (
    <div className="home-page" dir={dir}>
      <SeoHead
        title={locale === "fa" ? "لوتکا | پیشخوان تازهٔ کرانهٔ خزر" : "Lotka | the Caspian fresh-food counter"}
        description={locale === "fa" ? "کاتالوگ زندهٔ محصولات تازهٔ لوتکا؛ قیمت و موجودی از فروشگاه جورچین و سفارش با سبد سمت سرور." : "Browse Lotka’s live fresh-food catalog. Prices, stock and server-priced checkout come from Joorchin Ecommerce."}
        ogImage={heroImage}
      />
      <JsonLd data={organizationJsonLd({ name: "Lotka", url: "/" })} />

      <section className="home-hero">
        <img className="home-hero-image" src={heroImage} alt={heroAlt} width="1800" height="1200" fetchPriority="high" />
        <div className="home-hero-vignette" />
        <div className="home-hero-grain" />
        <div className="site-shell home-hero-inner">
          <div className="home-hero-copy">
            <p className="hero-kicker"><span className="kicker-line" />{heroEyebrow}</p>
            <h1 className="hero-title">{heroTitle}</h1>
            <p className="hero-description">{heroBody}</p>
            <div className="hero-actions">
              <Link to={actionPath} className="button button-fire button-large">{actionLabel}<ArrowLeft size={18} /></Link>
              <Link to="/services" className="button button-ghost button-large">{t("hero.discover")}<ArrowUpLeft size={17} /></Link>
            </div>
            <div className="hero-trust-row">
              <span><Snowflake size={16} />{locale === "fa" ? "کاتالوگ و موجودی زنده" : "Live catalog and availability"}</span>
              <span><ShieldCheck size={16} />{locale === "fa" ? "تسویهٔ سمت سرور" : "Server-verified checkout"}</span>
            </div>
          </div>
          <div className="hero-caption"><span>LOTKA · CASPIAN COAST</span><span>{locale === "fa" ? "از پیشخوان تا خانه" : "FROM COUNTER TO TABLE"}</span></div>
        </div>
      </section>

      {contentQuery.error ? <div className="site-shell"><p className="inline-alert" role="status">{t("setup.contentReadError")}</p></div> : null}
      {announcement ? (
        <section className="announcement-band site-shell">
          <div><span className="section-kicker">{announcement.kind === "section" ? (locale === "fa" ? "از لوتکا" : "FROM LOTKA") : "LOTKA"}</span><h2><ContentField row={announcement} name="title" fallback="" /></h2></div>
          <p><ContentField row={announcement} name="body" fallback="" /></p>
          {announcement.actionHref && (announcement.actionLabelEn || announcement.actionLabelFa) ? <Link to={safeInternalPath(announcement.actionHref, "/products")}>{locale === "en" ? announcement.actionLabelEn || announcement.actionLabelFa : announcement.actionLabelFa || announcement.actionLabelEn}<ArrowUpLeft size={16} /></Link> : null}
        </section>
      ) : null}

      <section className="section-block site-shell category-section">
        <div className="section-heading-row">
          <div><p className="section-kicker">{t("home.categoryEyebrow")}</p><h2 className="section-title">{t("home.categoryTitle")}</h2><p className="section-lead">{t("home.categoryBody")}</p></div>
          <Link className="text-link desktop-only" to="/products">{t("home.allCategories")}<ArrowUpLeft size={16} /></Link>
        </div>
        {categoriesQuery.isLoading ? <p className="muted-note">{t("common.loading")}</p> : null}
        {categoriesQuery.error ? <p className="inline-alert" role="alert">{categoriesQuery.error.message}</p> : null}
        {!categoriesQuery.error && categories.length > 0 ? (
          <div className="category-grid">
            {categories.slice(0, 5).map((category, index) => {
              const src = imageSource(category.image);
              const label = locale === "en" ? category.nameEn || category.name : category.nameFa || category.name;
              return (
                <Link className={`category-tile category-tile-${index % 5}`} key={category._id} to={`/products?cat=${encodeURIComponent(category._id)}`}>
                  {src ? <img src={src} alt="" width="480" height="600" loading="lazy" /> : <span className="category-tile-symbol" aria-hidden="true">{index === 0 ? <Fish /> : index === 1 ? <Leaf /> : <Snowflake />}</span>}
                  <span className="category-tile-shade" />
                  <span className="category-tile-copy"><small>{String(index + 1).padStart(2, "0")}</small><strong>{label}</strong><ArrowUpLeft size={18} /></span>
                </Link>
              );
            })}
          </div>
        ) : null}
        {!categoriesQuery.isLoading && !categoriesQuery.error && !categories.length ? <div className="editorial-empty"><p>{t("setup.shopEmpty")}</p></div> : null}
      </section>

      <section className="section-block product-feature-section">
        <div className="site-shell">
          <div className="section-heading-row section-heading-inverse">
            <div><p className="section-kicker">{t("home.productsEyebrow")}</p><h2 className="section-title">{t("home.productsTitle")}</h2></div>
            <Link className="text-link" to="/products">{t("home.viewAll")}<ArrowUpLeft size={16} /></Link>
          </div>
          {productsQuery.isLoading ? <p className="muted-note">{t("products.loading")}</p> : null}
          {productsQuery.error ? <div className="catalog-inline-error" role="alert"><strong>{t("products.errorTitle")}</strong><span>{productsQuery.error.message}</span><button className="button button-outline" type="button" onClick={() => productsQuery.refetch()}>{t("common.retry")}</button></div> : null}
          {!productsQuery.isLoading && !productsQuery.error && products.length ? <div className="product-grid home-product-grid">{products.slice(0, 4).map((product, index) => <ProductCard key={product._id} product={product} translations={translations} index={index} />)}</div> : null}
          {!productsQuery.isLoading && !productsQuery.error && !products.length ? <div className="editorial-empty editorial-empty-dark"><h3>{t("home.emptyProducts")}</h3><p>{t("home.emptyProductsHint")}</p></div> : null}
          {translationsQuery.error ? <p className="muted-note">{t("products.translationFallback")}</p> : null}
        </div>
      </section>

      <section className="section-block site-shell steps-section">
        <div className="section-heading-row">
          <div><p className="section-kicker">{t("home.stepsEyebrow")}</p><h2 className="section-title">{t("home.stepsTitle")}</h2></div>
          <span className="steps-watermark" aria-hidden="true">LOTKA</span>
        </div>
        <div className="steps-grid">
          {STEPS.map(({ icon: Icon, title, body }, index) => <article className="step-card" key={title}><span className="step-number">0{index + 1}</span><span className="step-icon">{createElement(Icon, { size: 21 })}</span><h3>{t(title)}</h3><p>{t(body)}</p></article>)}
        </div>
        <div className="home-bottom-cta"><div><span className="section-kicker">{t("brand.name")}</span><h2>{locale === "fa" ? "از پیشخوان شروع کنید" : "Start at the counter"}</h2></div><Link to="/products" className="button button-pine">{t("home.viewAll")}<ArrowLeft size={17} /></Link></div>
      </section>
    </div>
  );
}
