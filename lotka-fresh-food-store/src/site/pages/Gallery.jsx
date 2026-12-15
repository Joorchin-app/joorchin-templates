import { useEntityList } from "@/api/hooks";
import { SeoHead } from "@/seo/SeoHead";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows, imageSource } from "@/site/lib/commerce";

export default function GalleryPage() {
  const { locale, t, field, dir } = useSiteLanguage();
  const query = useEntityList("site_content", { filter: { kind: "gallery" }, sort: "sortOrder", limit: 60 });
  const rows = asRows(query.data);
  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "گالری لوتکا" : "Lotka store gallery"} description={locale === "fa" ? "تصاویر منتشرشدهٔ فروشگاه لوتکا که توسط کارکنان مجاز مدیریت می‌شوند." : "Images published and managed by Lotka store staff."} />
      <PageHeader eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} body={t("gallery.lead")} />
      <section className="site-shell page-content gallery-page-content">
        {query.isLoading ? <p className="muted-note">{t("common.loading")}</p> : null}
        {query.error ? <div className="inline-alert" role="alert"><p>{t("setup.contentReadError")}</p><p>{query.error.message}</p><button className="button button-outline" type="button" onClick={() => query.refetch()}>{t("common.retry")}</button></div> : null}
        {!query.isLoading && !query.error && !rows.length ? <div className="gallery-empty"><span className="gallery-empty-mark">LTK</span><h2>{t("gallery.empty")}</h2><p>{t("gallery.emptyHint")}</p></div> : null}
        {!query.error && rows.length ? <div className="gallery-grid">{rows.filter((row) => row.image).map((row, index) => {
          const src = imageSource(row.image);
          const alt = field(row, "imageAlt", field(row, "title", t("gallery.title")));
          return <figure className={`gallery-card gallery-card-${index % 4}`} key={row._id}><img src={src} alt={alt} width="900" height="1100" loading="lazy" /><figcaption><span>{String(index + 1).padStart(2, "0")}</span><strong>{field(row, "title", t("gallery.title"))}</strong>{field(row, "body") ? <p>{field(row, "body")}</p> : null}</figcaption></figure>;
        })}</div> : null}
      </section>
    </main>
  );
}
