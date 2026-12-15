import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import Reveal from "./Reveal";

export function ConsultationCtaBand({ heading, body, secondaryTo, secondaryLabel }) {
  const { lang, isRtl } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div
            className="rounded-xl border border-border p-8 sm:p-12 lg:p-16"
            style={{ backgroundColor: "var(--surface-tint)" }}
          >
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {heading || t.home.ctaHeading}
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {body || t.home.ctaBody}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  to="/contact"
                  className="pressable inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-92"
                >
                  <span>{t.primaryCta}</span>
                  <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                {secondaryTo && secondaryLabel && (
                  <Link
                    to={secondaryTo}
                    className="pressable inline-flex h-11 items-center justify-center whitespace-nowrap rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground hover:bg-subtle"
                  >
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default ConsultationCtaBand;
