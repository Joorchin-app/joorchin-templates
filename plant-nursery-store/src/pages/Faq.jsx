import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/nursery-content";
import { image } from "@/lib/images";
import { cn } from "@/lib/utils";
import { BreadcrumbSeo, FaqSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <SeoHead
        title="پرسش‌های متداول | ارسال، نگهداری و خرید گیاه"
        description="پاسخ پرسش‌های پرتکرار جوانه‌زار: زردی برگ، نور کم، تعویض گلدان، هزینه ارسال و خرید عمده گیاه برای خانه و کسب‌وکار."
        ogImage={image("greenhouse-hero", { width: 1200, format: "webp" })}
      />
      <FaqSeo entries={FAQS} />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "پرسش‌های متداول" }]} />

      <section className="container-max px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            پرسش‌هایی که هر هفته می‌شنویم
          </h1>
          <p className="pt-4 text-lg leading-9 text-muted-foreground">
            پاسخ‌های کوتاه و عملی، بدون اصطلاحات سخت. اگر سؤال‌تان این‌جا نبود، از صفحه تماس بپرسید؛ سؤال‌های پرتکرار همین‌جا اضافه می‌شوند.
          </p>

          <div className="grid gap-3 pt-10">
            {FAQS.map((faq, i) => {
              const open = openIndex === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;
              return (
                <div key={faq.q} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <h2>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? -1 : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start font-heading text-lg font-bold leading-8 transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {faq.q}
                      <ChevronDown
                        className={cn("size-5 shrink-0 text-primary transition-transform duration-200", open && "-scale-y-100")}
                        aria-hidden
                      />
                    </button>
                  </h2>
                  {open ? (
                    <div id={panelId} role="region" aria-labelledby={buttonId} className="border-t border-border px-6 py-5">
                      <p className="leading-9 text-muted-foreground">{faq.a}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="nur-bandwash mt-10 rounded-surface border border-border bg-card p-7 sm:p-9">
            <h2 className="font-heading text-2xl font-bold">هنوز سؤالی دارید؟</h2>
            <p className="pt-2 leading-9 text-muted-foreground">
              درباره قیمت و موجودی، فروشگاه پاسخ نهایی را می‌دهد؛ درباره نگهداری گیاهتان، راهنماها را هم ببینید تا پاسخ سریع‌تر برسد.
            </p>
            <div className="flex flex-wrap gap-3 pt-5">
              <Link to="/contact" className="rounded-pill bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                تماس با فروشگاه
              </Link>
              <Link to="/guides" className="rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                رفتن به راهنمای نگهداری
              </Link>
              <Link to="/delivery" className="rounded-pill border border-input bg-background px-6 py-3 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                جزئیات ارسال و تحویل
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
