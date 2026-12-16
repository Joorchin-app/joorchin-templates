import { useCallback } from "react";
import { ArrowLeft, ArrowUpLeft, MoveUpLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { image } from "@/lib/images";
import { listCategories, listCollections, listProducts, SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { SeoHead } from "@/seo/SeoHead";
import { JsonLd, organizationJsonLd } from "@/seo/EntitySeo";
import EmptyState, { ErrorState, LoadingState } from "@/components/store/ResourceStates";
import ProductCard from "@/components/store/ProductCard";
import Reveal from "@/components/store/Reveal";
import { categoryPath, collectionPath } from "@/lib/store-paths";
import { hasPersianText } from "@/lib/persian-format";
import { persianErrorMessage } from "@/lib/persian-error";
import { useSdkResource } from "@/lib/use-sdk-resource";

const CATEGORY_ART = ["categoryLounge", "categoryDining", "categoryBedroom"];

function categoryArt(category) {
  const label = `${category?.name || ""} ${category?.slug || ""}`.toLowerCase();
  if (/نشیمن|مبلمان|مبل|صندلی|lounge|living/.test(label)) return "categoryLounge";
  if (/ناهارخور|غذاخور|میز|آشپزخانه|dining/.test(label)) return "categoryDining";
  if (/خواب|تخت|اتاق|bedroom|sleep/.test(label)) return "categoryBedroom";
  return null;
}

function CategoriesFeature({ categories, isLoading, error, retry }) {
  const rows = (categories || []).filter((category) => hasPersianText(category?.name));
  return (
    <section className="fh-section fh-category-section" aria-labelledby="fh-categories-title">
      <div className="fh-container">
        <div className="fh-section-heading fh-section-heading--split">
          <h2 id="fh-categories-title">برای هر گوشه‌ی خانه</h2>
          <Link className="fh-text-link" to="/categories">همه‌ی دسته‌ها <ArrowLeft aria-hidden="true" size={17} /></Link>
        </div>
        {isLoading ? <LoadingState compact label="در حال دریافت دسته‌بندی‌ها…" /> : null}
        {!isLoading && error ? <ErrorState compact message={persianErrorMessage(error, "دسته‌بندی‌های فروشگاه دریافت نشد.")} onRetry={retry} /> : null}
        {!isLoading && !error && rows.length ? (
          <div className="fh-category-grid">
            {rows.slice(0, 3).map((category, index) => {
              const key = categoryArt(category) || (rows.length <= 3 ? CATEGORY_ART[index] : null);
              const serverImage = typeof category.image === "string" ? category.image : "";
              const src = serverImage || (key ? image(key, { width: 900, format: "webp" }) : "");
              return (
                <Link className={`fh-category-tile fh-category-tile--${index + 1}`} key={category._id || category.slug} to={categoryPath(category)}>
                  {src ? <img src={src} alt={`فضای الهام‌گرفته از دسته‌ی ${category.name}`} width="900" height="1125" loading="lazy" /> : <span className="fh-category-tile__placeholder" aria-hidden="true" />}
                  <span className="fh-category-tile__shade" aria-hidden="true" />
                  <span className="fh-category-tile__text">
                    <span className="fh-category-tile__name">{category.name}</span>
                    <span className="fh-category-tile__action">دیدن دسته <ArrowLeft aria-hidden="true" size={17} /></span>
                  </span>
                </Link>
              );
            })}
          </div>
        ) : null}
        {!isLoading && !error && !rows.length ? (
          <EmptyState title="دسته‌بندی‌ها هنوز آماده نیستند" body="پس از ثبت دسته‌های فارسی در فروشگاه، این بخش به‌صورت خودکار تکمیل می‌شود." action="دیدن فروشگاه" to={SHOP_ROUTES.shopIndex} />
        ) : null}
      </div>
    </section>
  );
}

function CollectionsFeature({ collections, isLoading, error, retry }) {
  const rows = (collections || []).filter((collection) => hasPersianText(collection?.name));
  const collection = rows[0];
  return (
    <section className="fh-collection-feature" aria-labelledby="fh-collection-title">
      <div className="fh-container fh-collection-feature__grid">
        <div className="fh-collection-feature__copy">
          <h2 id="fh-collection-title">{collection ? collection.name : "چیدمان، از جنس زندگی"}</h2>
          {collection?.description && hasPersianText(collection.description) ? <p>{collection.description}</p> : <p>انتخاب هر وسیله، فرصتی است برای نزدیک‌تر شدن خانه به شیوه‌ی زندگی شما؛ ساده، کاربردی و با توجه به جزئیات.</p>}
          {isLoading ? <LoadingState compact label="در حال دریافت مجموعه‌ها…" /> : null}
          {!isLoading && error ? <ErrorState compact message={persianErrorMessage(error, "مجموعه‌های فروشگاه دریافت نشد.")} onRetry={retry} /> : null}
          {collection ? (
            <Link className="fh-button fh-button--outline" to={collectionPath(collection)}>دیدن مجموعه <ArrowLeft aria-hidden="true" size={17} /></Link>
          ) : (
            <Link className="fh-button fh-button--outline" to="/about">آشنایی با فرم و خانه <ArrowLeft aria-hidden="true" size={17} /></Link>
          )}
        </div>
        <figure className="fh-collection-feature__image">
          <img src={image("categoryDining", { width: 1100, format: "webp" })} alt="میز و صندلی چوبی در فضایی روشن و آرام" width="1122" height="1402" loading="lazy" />
          <figcaption>خانه، مجموعه‌ای از لحظه‌های روزمره</figcaption>
        </figure>
      </div>
    </section>
  );
}

export default function Home() {
  const productsLoader = useCallback(() => listProducts({ sort: "-created_at", limit: 4 }), []);
  const categoriesLoader = useCallback(() => listCategories(), []);
  const collectionsLoader = useCallback(() => listCollections(), []);
  const products = useSdkResource(productsLoader);
  const categories = useSdkResource(categoriesLoader);
  const collections = useSdkResource(collectionsLoader);
  const featured = (products.data || []).filter((product) => hasPersianText(product?.title));

  return (
    <>
      <SeoHead title="فرم و خانه | مبلمان و دکور خانه" description="فرم و خانه؛ فروشگاه فارسی مبلمان و دکور، با طراحی گرم، ساده و الهام‌گرفته از زندگی روزمره." />
      <JsonLd data={organizationJsonLd({ name: "فرم و خانه" })} />
      <main id="main" className="fh-main fh-home">
        <section className="fh-hero" aria-labelledby="fh-home-title">
          <div className="fh-container fh-hero__grid">
            <div className="fh-hero__copy">
              <h1 id="fh-home-title">خانه، روایتِ سادگی و آرامش.</h1>
              <p>مبلمان و جزئیاتی برای ساختن فضایی صمیمی، ماندگار و نزدیک به زندگی شما.</p>
              <div className="fh-hero__actions">
                <Link className="fh-button" to={SHOP_ROUTES.shopIndex}>ورود به فروشگاه <ArrowLeft aria-hidden="true" size={18} /></Link>
                <Link className="fh-text-link" to="/about">داستان فرم و خانه <ArrowUpLeft aria-hidden="true" size={17} /></Link>
              </div>
              <div className="fh-hero__note"><span aria-hidden="true" /> سادگی، در انتخاب‌های کوچک خانه</div>
            </div>
            <figure className="fh-hero__image">
              <img src={image("heroEditorial", { width: 1600, format: "webp" })} alt="اتاق نشیمنی گرم با مبل آجری، میز چوبی و نور عصرگاهی" width="1586" height="992" fetchPriority="high" />
              <figcaption>آرامش، در میان نور و بافت</figcaption>
            </figure>
            <div className="fh-hero__index" aria-hidden="true"><MoveUpLeft size={19} strokeWidth={1.3} /><span>۰۱ — خانه</span></div>
          </div>
        </section>

        <CategoriesFeature categories={categories.data} isLoading={categories.isLoading} error={categories.error} retry={categories.retry} />

        <section className="fh-section fh-products-section" aria-labelledby="fh-products-title">
          <div className="fh-container">
            <div className="fh-section-heading fh-section-heading--split">
              <h2 id="fh-products-title">تازه‌های فروشگاه</h2>
              <Link className="fh-text-link" to={SHOP_ROUTES.shopIndex}>مشاهده‌ی همه‌ی کالاها <ArrowLeft aria-hidden="true" size={17} /></Link>
            </div>
            {products.isLoading ? <LoadingState label="در حال دریافت کالاهای فروشگاه…" /> : null}
            {!products.isLoading && products.error ? <ErrorState message={persianErrorMessage(products.error, "کالاهای فروشگاه دریافت نشد.")} onRetry={products.retry} /> : null}
            {!products.isLoading && !products.error && featured.length ? (
              <div className="fh-product-grid">
                {featured.map((product, index) => <ProductCard key={product._id || product.slug} product={product} index={index} />)}
              </div>
            ) : null}
            {!products.isLoading && !products.error && !featured.length ? (
              <EmptyState title="هنوز کالایی برای نمایش نیست" body="با انتشار کالاهای فارسی در فروشگاه، تازه‌های فرم و خانه در اینجا دیده می‌شوند." action="رفتن به فروشگاه" to={SHOP_ROUTES.shopIndex} />
            ) : null}
            {!products.isLoading && !products.error && (products.data || []).some((product) => !hasPersianText(product?.title)) ? (
              <p className="fh-catalog-note">برای نمایش کالا، عنوان فارسی آن را در تنظیمات فروشگاه ثبت کنید.</p>
            ) : null}
          </div>
        </section>

        <CollectionsFeature collections={collections.data} isLoading={collections.isLoading} error={collections.error} retry={collections.retry} />

        <Reveal className="fh-material-section" aria-labelledby="fh-material-title">
          <div className="fh-container fh-material-section__grid">
            <figure className="fh-material-section__image">
              <img src={image("materialStudy", { width: 1000, format: "webp" })} alt="نمای نزدیک بافت چوب گردو، پارچه‌ی کتانی و سنگ روشن" width="1536" height="1024" loading="lazy" />
            </figure>
            <div className="fh-material-section__copy">
              <h2 id="fh-material-title">زیبایی، در آنچه لمس می‌کنیم.</h2>
              <p>چوب، پارچه و سنگ، هرکدام بافت و حضوری متفاوت دارند. انتخاب آگاهانه‌ی متریال، به فضا شخصیت می‌دهد بی‌آن‌که آرامش آن را برهم بزند.</p>
              <Link className="fh-text-link" to="/about">نگاهی به نگاه ما <ArrowLeft aria-hidden="true" size={17} /></Link>
            </div>
          </div>
        </Reveal>

        <Reveal className="fh-quiet-cta" aria-labelledby="fh-quiet-title">
          <div className="fh-container fh-quiet-cta__inner">
            <div>
              <h2 id="fh-quiet-title">خانه‌ی خودتان را از نو ببینید.</h2>
              <p>از یک گوشه‌ی کوچک شروع کنید؛ انتخابی که با شما زندگی می‌کند.</p>
            </div>
            <Link className="fh-button fh-button--light" to="/categories">پیدا کردن ایده‌ی تازه <ArrowLeft aria-hidden="true" size={17} /></Link>
          </div>
        </Reveal>
      </main>
    </>
  );
}
