import { Link } from "react-router-dom";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";

export default function Privacy() {
  const { lang } = useSite();
  const t = useCopy(lang);

  return (
    <main className="py-16 sm:py-24">
      <SeoHead
        title={t.legal.privacySeoTitle}
        description={t.legal.privacySeoDesc}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="border-b border-border pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {t.footer.legal}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">
            {t.legal.privacyTitle}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t.legal.privacyUpdated}
          </p>
        </header>

        <div className="divide-y divide-border">
          {t.legal.privacySections.map((sec) => (
            <section key={sec.heading} className="py-8">
              <h2 className="text-xl font-semibold text-foreground">
                {sec.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-6 border-t border-border pt-8">
          <Link
            to="/contact"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            {t.nav.contact}
          </Link>
        </div>
      </div>
    </main>
  );
}
