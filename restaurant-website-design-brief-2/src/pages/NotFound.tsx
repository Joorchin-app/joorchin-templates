import { Link } from "@/lib/router";
import type { Locale } from "@/i18n/config";

export function NotFoundPage({ locale }: { locale: Locale }) {
  return (
    <section className="grid min-h-[70svh] place-items-center bg-espresso px-4 pb-16 pt-32 text-center text-cream">
      <div>
        <p className="eyebrow text-brass">404</p>
        <h1 className="mt-4 font-display text-4xl font-light">
          This table isn&rsquo;t set. / این میز چیده نشده است.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/65">
          The page you were looking for has gone cold. Try the menu, or head back to the fire.
          <br />
          صفحه‌ای که می‌خواستید پیدا نشد. منو را ببینید یا به صفحه اصلی برگردید.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/en" className="btn-primary">
            English home
          </Link>
          <Link href="/fa" className="btn-ghost !border-cream/30 !text-cream">
            صفحه اصلی فارسی
          </Link>
        </div>
      </div>
    </section>
  );
}
