import { Compass } from "lucide-react";
import { useT } from "@/site/lib/i18n";
import { Button, Container } from "@/site/components/ui";
function NotFoundPage() {
  const { t } = useT();
  return <Container className="py-24 text-center">
      <div className="mx-auto max-w-lg">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-sun-200 text-ink-900 shadow-[0_6px_0_0_var(--color-sun-500)]">
          <Compass size={44} />
        </div>
        <p className="mt-8 text-sm font-extrabold text-brand-700">{t("notFound.eyebrow")}</p>
        <h1 className="mt-2 text-4xl font-extrabold text-ink-900">{t("notFound.title")}</h1>
        <p className="mt-3 leading-relaxed text-ink-500">{t("notFound.text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/">{t("notFound.home")}</Button>
          <Button variant="secondary" to="/courses">
            {t("notFound.browse")}
          </Button>
        </div>
      </div>
    </Container>;
}
export {
  NotFoundPage
};
