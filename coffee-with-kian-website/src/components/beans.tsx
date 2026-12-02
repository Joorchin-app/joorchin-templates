"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useCart } from "@/components/cart";
import { money, type Product } from "@/lib/catalog";

const ROASTS = ["همه", "روشن", "متوسط", "تیره", "بدون کافئین"] as const;

function roastBand(roast?: string | null) {
  const r = roast || "";
  if (r.includes("بدون کافئین")) return 3;
  if (r.includes("متوسط روشن")) return 2;
  if (r.includes("متوسط تیره")) return 4;
  if (r.includes("متوسط")) return 3;
  if (r.includes("تیره")) return 5;
  return 1;
}

function group(roast?: string | null) {
  const r = roast || "";
  if (r.includes("بدون کافئین")) return "بدون کافئین";
  if (r.includes("متوسط")) return "متوسط";
  if (r.includes("تیره")) return "تیره";
  return "روشن";
}

export function Beans({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<(typeof ROASTS)[number]>("همه");
  const { add, lines } = useCart();

  const list = useMemo(
    () =>
      filter === "همه" ? products : products.filter((p) => group(p.roast) === filter),
    [products, filter],
  );

  return (
    <section id="beans" className="scroll-mt-20 border-b border-ink/20">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 md:px-8 md:pt-24 xl:ps-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-crema">۰۱ — برشته این هفته</p>
            <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.25] font-black">
              شش قهوه، برشته‌شده در همین هفته.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15.5px] leading-[1.9] text-ink/70">
            تک‌خاستگاه برای فیلتر و ترکیب‌هایی ساخته‌شده برای شیر. روی هر بسته
            تاریخ برشته حک شده — نه تاریخ انقضا — و حداکثر ۴۸ ساعت بعد از خروج
            از دستگاه ارسال می‌شود.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-ink/20 py-3">
          <div className="flex flex-wrap gap-1.5">
            {ROASTS.map((r) => (
              <button
                key={r}
                onClick={() => setFilter(r)}
                className={`px-3.5 py-1.5 text-[12px] font-medium transition ${
                  filter === r
                    ? "bg-ink text-paper"
                    : "border border-ink/25 text-ink/70 hover:border-ink hover:text-ink"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <p className="num text-[11.5px] font-medium text-ink/50">
            {list.length} از {products.length} نمونه · بسته ۳۴۰ گرمی
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-px bg-ink/20 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((p, i) => {
            const inCart = lines.some((l) => l.slug === p.slug);
            const band = roastBand(p.roast);
            return (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className="group relative flex flex-col bg-paper p-6 transition-colors duration-300 hover:bg-paper-warm md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11.5px] leading-relaxed font-medium text-ink/55">
                    {p.origin}
                  </p>
                  <p className="num shrink-0 bg-ink px-2 py-1 font-mono text-[10px] text-paper">
                    {p.score ? p.score.toFixed(2) : "—"}
                  </p>
                </div>

                <h3 className="mt-5 font-display text-[29px] leading-[1.35] font-bold">
                  {p.name}
                </h3>
                <p className="mt-1 text-[12px] font-medium text-crema">
                  {p.process}
                </p>

                <p className="mt-4 flex-1 text-[14.5px] leading-[1.85] text-ink/75">
                  {p.notes}
                </p>

                {/* roast scale */}
                <div className="mt-5">
                  <div className="flex justify-between text-[11px] font-medium text-ink/45">
                    <span>درجه برشته</span>
                    <span>{p.roast}</span>
                  </div>
                  <div className="mt-1.5 flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`h-1.5 flex-1 transition-colors ${
                          n <= band ? "bg-crema" : "bg-ink/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-ink/20 pt-4">
                  <div>
                    <p className="num font-display text-[26px] leading-none font-bold">
                      {money(p.price)}
                      <span className="ms-1.5 text-[11px] font-medium text-ink/50">
                        / {p.unit}
                      </span>
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-ink/45">
                      {p.stock && p.stock < 35
                        ? `فقط ${p.stock} بسته مانده`
                        : "موجود · ارسال سه‌شنبه"}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      add({
                        slug: p.slug,
                        name: p.name,
                        price: p.price,
                        unit: `بسته ${p.unit}`,
                      })
                    }
                    className={`flex items-center gap-1.5 px-4 py-2.5 text-[12px] font-medium transition ${
                      inCart ? "bg-olive text-paper" : "bg-ink text-paper hover:bg-crema"
                    }`}
                  >
                    {inCart ? <Check size={13} /> : <Plus size={13} />}
                    {inCart ? "در سبد" : "افزودن"}
                  </button>
                </div>

                {p.blurb && (
                  <p className="mt-4 border-s-2 border-crema/50 ps-3 text-[13px] leading-[1.8] text-ink/55">
                    {p.blurb}
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>

        {list.length === 0 && (
          <p className="py-16 text-center font-display text-2xl text-ink/50">
            این هفته در این درجه برشته چیزی نداریم — جمعه دوباره سر بزنید.
          </p>
        )}
      </div>

      {/* image band */}
      <div className="mt-14 grid grid-cols-1 gap-px bg-ink/20 md:grid-cols-3">
        <div className="relative h-56 overflow-hidden md:h-72">
          <img
            src="images/beans.jpg"
            alt="دانه‌های برشته‌شده که از بسته کرافت بیرون ریخته‌اند"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center bg-roast px-7 py-10 text-paper md:px-8">
          <p className="eyebrow text-crema-soft">اشتراک</p>
          <h3 className="mt-3 font-display text-[30px] leading-snug font-bold">
            سفارش ثابت
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.9] text-paper/75">
            هر دو هفته یک، دو یا چهار بسته — به انتخاب ما یا شما. هر زمان
            بخواهید متوقف یا جابه‌جا کنید؛ ۱۵ درصد تخفیف و ارسال همیشه رایگان.
          </p>
          <a
            href="#contact"
            className="mt-6 w-fit border border-paper/40 px-5 py-3 text-[12px] font-medium transition hover:bg-paper hover:text-ink"
          >
            شروع اشتراک
          </a>
        </div>
        <div className="relative h-56 overflow-hidden md:h-72">
          <img
            src="images/beans-grid.jpg"
            alt="سینی دانه‌هایی با درجات برشته متفاوت از بالا"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
