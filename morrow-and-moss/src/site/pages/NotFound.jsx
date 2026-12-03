import { ArrowRight } from "lucide-react";
import { Link } from "@/site/lib/router";
import { useLanguage, usePageTitle } from "@/site/components/language-provider";
function NotFoundPage() {
  const { t, number } = useLanguage();
  usePageTitle(t("notFound"));
  return <main className="not-found-page">
      <span className="eyebrow">{number(404, { useGrouping: false })}</span>
      <h1>{t("notFound")}</h1>
      <p>{t("notFoundBody")}</p>
      <Link className="button button-dark" href="/">
        {t("backHome")} <ArrowRight size={17} />
      </Link>
    </main>;
}
export {
  NotFoundPage
};
