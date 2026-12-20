import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import { useStore } from "@/lib/content";
import { useJsonLd } from "@/lib/meta";

type QA = { q: string; a: string };

export default function FaqPage() {
  const { site, readContent } = useStore();
  const faq = readContent<QA[]>("faq");
  useJsonLd("faq", faq.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  } : null);
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <header className="border-b-4 border-pine pb-8">
        <span className="eyebrow text-persimmon">سوالات متداول</span>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.2] text-pine">
          هر چه پشت پیشخوان پرسیده‌اند
        </h1>
      </header>

      <div className="mt-9 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {faq.length === 0 ? (
            <div className="border border-dashed border-kraft-line bg-kraft/50 px-6 py-14 text-center">
              <p className="font-display text-xl text-pine">هنوز سوالی ثبت نشده</p>
              <p className="mt-2 text-sm text-ink-soft">
                می‌توانید از پنل مدیریت پرسش‌ها را اضافه کنید.
              </p>
            </div>
          ) : (
            <ul className="grid gap-2">
              {faq.map((item, i) => (
                <Reveal as="li" key={item.q} delay={Math.min(i * 0.04, 0.2)} className="border border-kraft-line bg-paper">
                    <details className="group" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[1.02rem] text-pine marker:hidden hover:text-persimmon-deep">
                        <span className="flex items-start gap-3">
                          <span className="num pt-0.5 text-sm text-sage">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.q}
                        </span>
                        <ChevronDown
                          size={18}
                          aria-hidden
                          className="shrink-0 text-persimmon transition-transform duration-200 group-open:rotate-180"
                        />
                      </summary>
                      <div className="border-t border-kraft-line px-5 py-4 text-[0.93rem] leading-8 text-ink-soft">
                        {item.a}
                      </div>
                    </details>
                </Reveal>
              ))}
            </ul>
          )}
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <div className="border border-kraft-line bg-pine p-6 text-kraft">
              <span className="eyebrow text-persimmon-light">جواب را پیدا نکردید؟</span>
              <p className="mt-3 text-[0.9rem] leading-8 text-kraft/80">
                پیشخوان‌دار هر روز پاسخگوی تماس‌هاست؛ یا پیام بگذارید تا همان روز
                برگردیم.
              </p>
              <a
                href={`tel:${site.phoneHref}`}
                className="mt-4 flex min-h-11 items-center font-display text-xl text-white hover:text-persimmon-light"
                dir="ltr"
              >
                {site.phone}
              </a>
              <Link to="/contact" className="btn-solid mt-5 w-full">
                فرم تماس
              </Link>
            </div>
            <div className="mt-4 border border-kraft-line bg-kraft/60 p-6">
              <span className="eyebrow text-ink-faint">ساعت کاری</span>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{site.hours}</p>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{site.address}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
