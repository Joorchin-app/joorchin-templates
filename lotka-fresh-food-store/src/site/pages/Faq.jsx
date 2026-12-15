import { useMemo } from "react";
import { useEntityList } from "@/api/hooks";
import { SeoHead } from "@/seo/SeoHead";
import { FaqSeo } from "@/seo/EntitySeo";
import PageHeader from "@/site/components/PageHeader";
import { useSiteLanguage } from "@/site/lib/i18n";
import { asRows } from "@/site/lib/commerce";

const FAQ_KEYS = ["catalog", "delivery", "payment"];

export default function FaqPage() {
  const { locale, t, field, dir } = useSiteLanguage();
  const query = useEntityList("site_content", { filter: { kind: "faq" }, sort: "sortOrder", limit: 40 });
  const rows = asRows(query.data);
  const items = useMemo(() => rows.length ? rows.map((row) => ({
    id: row._id,
    question: field(row, "title"),
    answer: field(row, "body"),
  })).filter((row) => row.question && row.answer) : FAQ_KEYS.map((key) => ({
    id: key,
    question: t(`faq.items.${key}.question`),
    answer: t(`faq.items.${key}.answer`),
  })), [rows, field, t]);

  return (
    <main dir={dir}>
      <SeoHead title={locale === "fa" ? "پرسش‌های متداول — لوتکا" : "Frequently asked questions — Lotka"} description={locale === "fa" ? "پاسخ پرسش‌های متداول دربارهٔ کاتالوگ، ارسال و ثبت سفارش لوتکا." : "Answers about Lotka’s live catalog, delivery setup and real server-backed checkout."} />
      <FaqSeo entries={items.map((item) => ({ question: item.question, answer: item.answer }))} />
      <PageHeader eyebrow={t("faq.eyebrow")} title={t("faq.title")} body={t("faq.lead")} />
      <section className="site-shell page-content faq-page-content">
        {query.isLoading ? <p className="muted-note">{t("common.loading")}</p> : null}
        {query.error ? <div className="inline-alert" role="alert"><p>{t("setup.contentReadError")}</p><p>{query.error.message}</p><button className="button button-outline" type="button" onClick={() => query.refetch()}>{t("common.retry")}</button></div> : null}
        {!query.isLoading && !query.error && !items.length ? <div className="editorial-empty"><p>{t("faq.empty")}</p></div> : null}
        {!query.isLoading && !query.error && items.length ? <div className="faq-list">{items.map((item, index) => <details className="faq-item" key={item.id} open={index === 0}><summary><span className="faq-index">{String(index + 1).padStart(2, "0")}</span><span>{item.question}</span><span className="faq-chevron" aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div> : null}
        <div className="faq-note"><p>{locale === "fa" ? "پاسخ دیگری دارید؟" : "Need another answer?"}</p><a className="text-link" href="/contact">{t("nav.contact")}<span aria-hidden="true">↗</span></a></div>
      </section>
    </main>
  );
}
