import { APP_ID } from "@/api/joorchin";
import { useSiteLanguage } from "@/site/lib/i18n";

export default function SetupNotice() {
  const { t, locale } = useSiteLanguage();
  if (APP_ID) return null;
  return (
    <div className="setup-strip" role="status" dir={locale === "fa" ? "rtl" : "ltr"}>
      <div className="site-shell setup-strip-inner">
        <span className="setup-strip-label">{t("setup.title")}</span>
        <p>{t("setup.standalone")}</p>
        <a href="/admin/login">{t("setup.ownerLogin")}</a>
      </div>
    </div>
  );
}
