import type { Testimonial } from "@/lib/catalog";
import Reveal from "./Reveal";
import Stars from "./Stars";
import { faNum } from "@/lib/format";

const PRESS = [
  "مجلهٔ آشپزی خانه",
  "خبرگزاری ایسنا",
  "روزنامهٔ صبح گیلان",
  "پادکست سفره",
  "مجلهٔ گردشگری خزر",
];

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="paper-grain relative overflow-hidden bg-kraft py-16">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="stamp stamp-dashed -rotate-1 text-persimmon-600">
              نظر مشتری‌ها
            </span>
            <h2 className="mt-4 text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.92] text-pine">
              سفره‌هایی که{" "}
              <span className="outline-fire">اعتماد کرده‌اند</span>
            </h2>
          </div>
          <div className="flex items-end gap-4 border-r-4 border-persimmon pr-4">
            <span className="big-num text-[3.5rem] text-persimmon">۴٫۸</span>
            <span className="pb-1 text-[0.78rem] leading-6 text-ink/70">
              میانگین امتیاز از
              <br />
              <b className="text-pine">{faNum(1240)} سفارش</b> در شش ماه گذشته
            </span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.07} rotate={i % 2 ? 0.5 : -0.5}>
              <figure
                className={`relative flex h-full flex-col p-6 ${
                  i === 0
                    ? "border-2 border-pine bg-pine text-kraft shadow-[8px_8px_0_var(--color-persimmon)]"
                    : "card-counter card-fire"
                }`}
              >
                <span
                  className={`pointer-events-none absolute -top-4 right-4 font-display text-[5rem] leading-none ${
                    i === 0 ? "text-persimmon" : "text-persimmon/35"
                  }`}
                  aria-hidden
                >
                  ”
                </span>
                <blockquote
                  className={`relative mt-6 flex-1 text-[0.9rem] leading-8 ${
                    i === 0 ? "text-kraft/90" : "text-ink/80"
                  }`}
                >
                  {t.quote}
                </blockquote>
                <figcaption
                  className={`mt-5 border-t-2 border-dashed pt-4 ${
                    i === 0 ? "border-kraft/30" : "border-pine/30"
                  }`}
                >
                  <Stars rating={t.rating} />
                  <p
                    className={`mt-2 font-display text-xl ${
                      i === 0 ? "text-white" : "text-pine"
                    }`}
                  >
                    {t.nameFa}
                  </p>
                  <p className={`text-[0.75rem] ${i === 0 ? "text-kraft/70" : "text-ink/55"}`}>
                    {t.role}
                    {t.city ? ` · ${t.city}` : ""}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-y-4 border-pine py-6">
          <span className="stamp bg-pine !text-kraft">دیده‌ایم در</span>
          {PRESS.map((p) => (
            <span
              key={p}
              className="font-display text-xl text-ink/50 transition-colors hover:text-persimmon-600"
            >
              {p}
            </span>
          ))}
          <span className="text-[0.74rem] text-ink/50">
            و {faNum(312)} عکس واقعی از سفارش‌ها، بدون ویرایش
          </span>
        </div>
      </div>
    </section>
  );
}
