import { Link } from "react-router-dom";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";

export default function NotFound() {
  const { lang } = useSite();
  const t = useCopy(lang);

  return (
    <main className="py-24 sm:py-32">
      <SeoHead title={t.notFound.seoTitle} description={t.notFound.body} />
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-sm font-semibold text-primary tabular-nums">
          404
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {t.notFound.headline}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {t.notFound.body}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="pressable inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-92"
          >
            {t.notFound.goHome}
          </Link>
          <Link
            to="/search"
            className="pressable inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground hover:bg-subtle"
          >
            {t.notFound.goSearch}
          </Link>
        </div>
      </div>
    </main>
  );
}
