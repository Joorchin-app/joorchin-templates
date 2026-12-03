import { ArrowRight } from "lucide-react";
import { Link } from "@/lib/router";
import { infoPages } from "@/lib/info-pages";
import { useLanguage, usePageTitle } from "@/components/language-provider";

export function InfoContent({ info }: { info: string }) {
  const { t } = useLanguage();
  const page = infoPages[info];
  usePageTitle(page ? t(page.title) : t("notFound"));
  if (!page) return null;
  return (
    <main className="info-page">
      <div className="container-wide">
        <div className="breadcrumbs">
          <Link href="/">{t("home")}</Link>
          <span>/</span>
          <span>{t(page.title)}</span>
        </div>
        <div className="info-header">
          <p className="eyebrow">{t(page.eyebrow)}</p>
          <h1>
            {t(page.title)}
            <span className="period">.</span>
          </h1>
          <p>{t(page.intro)}</p>
        </div>
        <div className="info-sections">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2>{t(section.heading)}</h2>
              <p>{t(section.body)}</p>
            </section>
          ))}
        </div>
        <Link href="/shop" className="button button-dark">
          {t("exploreShop")} <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
