// Shared bilingual storefront; regenerate with node scripts/sync-joorchin.mjs at the workspace root.
import Link from "@/morrow/navigation";
import { ArrowRight } from "lucide-react";
import { useLanguage, usePageTitle } from "@/morrow/components/language-provider";
export default function NotFound() {
    const { t, number } = useLanguage();
    usePageTitle(t("notFound"));
    return <main className="not-found-page"><span className="eyebrow">{number(404, { useGrouping: false })}</span><h1>{t("notFound")}</h1><p>{t("notFoundBody")}</p><Link className="button button-dark" href="/">{t("backHome")} <ArrowRight size={17}/></Link></main>;
}
