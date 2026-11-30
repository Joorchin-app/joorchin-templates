"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Check, ChevronDown } from "lucide-react";
import { useCart } from "@/components/cart";
import { money, type Product } from "@/lib/catalog";

export function Machines({ products }: { products: Product[] }) {
  const { add, lines } = useCart();
  const [open, setOpen] = useState<string | null>(products[0]?.slug ?? null);

  return (
    <section id="machines" className="scroll-mt-20 bg-roast text-paper">
      {/* band */}
      <div className="relative h-[42vh] min-h-[300px] overflow-hidden">
        <img
          src="images/machines.jpg"
          alt="دستگاه‌های اسپرسوی چیده‌شده روی میز کارگاه"
          className="absolute inset-0 h-full w-full object-cover object-[50%_62%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-roast via-roast/45 to-roast/25" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-5 pb-8 md:px-8 xl:ps-14">
          <p className="eyebrow text-crema-soft">۰۲ — سالن تجهیزات</p>
          <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.25] font-black">
            دستگاه‌هایی که از قرارداد اجاره دوام می‌آورند.
          </h2>
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-5 py-12 md:px-8 md:py-16 xl:ps-14">
        <div className="flex flex-col gap-6 border-b border-paper/25 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[54ch] text-[15px] leading-[1.9] text-paper/70">
            هر دستگاه را تکنسین‌های خودمان تأمین، نصب، تنظیم فشار و گارانتی
            می‌کنند. قیمت‌ها بدون ارزش افزوده و شامل راه‌اندازی در محل تا شعاع
            شهر است.
          </p>
          <div className="flex gap-8 text-[12px] text-paper/55">
            <span>
              زمان تحویل <span className="text-crema-soft">۳ تا ۲۱ روز</span>
            </span>
            <span>
              گارانتی <span className="text-crema-soft">تا ۳ سال</span>
            </span>
          </div>
        </div>

        {/* spec sheet header */}
        <div className="hidden grid-cols-[1.6fr_1fr_1.1fr_0.6fr_0.9fr_0.7fr_auto] gap-4 border-b border-paper/25 py-3 text-[11px] font-medium text-paper/50 lg:grid">
          <span>مدل</span>
          <span>خاستگاه / کلاس</span>
          <span>دیگ بخار</span>
          <span>عرض</span>
          <span>توان</span>
          <span className="text-end">قیمت از</span>
          <span className="w-[104px]" />
        </div>

        <ul>
          {products.map((m, i) => {
            const spec = Object.fromEntries(m.specs ?? []);
            const inCart = lines.some((l) => l.slug === m.slug);
            const isOpen = open === m.slug;
            return (
              <motion.li
                key={m.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}
                className="group border-b border-paper/15"
              >
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 lg:grid-cols-[1.6fr_1fr_1.1fr_0.6fr_0.9fr_0.7fr_auto] lg:items-center lg:gap-4">
                  <div className="col-span-2 lg:col-span-1">
                    <button
                      onClick={() => setOpen(isOpen ? null : m.slug)}
                      className="flex items-center gap-2 text-start"
                      aria-expanded={isOpen}
                    >
                      <ChevronDown
                        size={14}
                        className={`shrink-0 text-crema-soft transition-transform duration-300 ${
                          isOpen ? "-rotate-180" : ""
                        }`}
                      />
                      <span
                        dir="ltr"
                        className="font-display text-[22px] leading-tight font-bold transition-colors group-hover:text-crema-soft lg:text-[24px]"
                      >
                        {m.name}
                      </span>
                    </button>
                    <span className="mt-1 block ps-6 text-[11.5px] text-paper/50 lg:hidden">
                      {m.notes}
                    </span>
                  </div>

                  <div className="hidden lg:block">
                    <p className="text-[13.5px] text-paper/85">{m.origin}</p>
                    <p className="mt-0.5 text-[11px] font-medium text-crema-soft">
                      {m.roast}
                    </p>
                  </div>

                  <p className="hidden text-[13.5px] text-paper/75 lg:block">
                    {spec["دیگ بخار"] ?? "—"}
                  </p>
                  <p className="num hidden text-[12.5px] text-paper/75 lg:block">
                    {spec["عرض"] ?? "—"}
                  </p>
                  <p className="num hidden text-[12.5px] text-paper/75 lg:block">
                    {spec["توان"]?.split("·")[0] ?? "—"}
                  </p>

                  <p className="num text-end font-display text-[22px] font-bold lg:text-[24px]">
                    {money(m.price)}
                  </p>

                  <div className="col-span-2 flex justify-start lg:col-span-1 lg:w-[104px]">
                    <button
                      onClick={() =>
                        add({
                          slug: m.slug,
                          name: m.name,
                          price: m.price,
                          unit: "دستگاه · شامل نصب",
                        })
                      }
                      className={`flex items-center gap-1.5 px-4 py-2.5 text-[12px] font-medium transition ${
                        inCart
                          ? "bg-olive text-paper"
                          : "bg-paper text-ink hover:bg-crema hover:text-paper"
                      }`}
                    >
                      {inCart ? <Check size={13} /> : <Plus size={13} />}
                      {inCart ? "در سبد" : "افزودن"}
                    </button>
                  </div>

                  {/* mobile meta */}
                  <div className="col-span-2 grid grid-cols-3 gap-3 border-t border-paper/12 pt-3 lg:hidden">
                    {(
                      [
                        ["کلاس", m.roast],
                        ["دیگ", spec["دیگ بخار"]],
                        ["توان", spec["توان"]?.split("·")[0]],
                      ] as Array<[string, string | undefined]>
                    ).map(([k, v]) => (
                      <div key={k}>
                        <p className="text-[10px] font-medium text-paper/45">{k}</p>
                        <p className="mt-1 text-[12.5px] text-paper/80">{v}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-6 border-t border-dashed border-paper/20 bg-roast-2/60 px-4 py-5 md:grid-cols-[1.4fr_1fr] lg:px-8">
                    <div>
                      <p className="text-[14.5px] leading-[1.9] text-paper/80">
                        {m.blurb}
                      </p>
                      <p className="mt-3 text-[11.5px] font-medium text-paper/50">
                        {m.notes}
                      </p>
                    </div>
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                      {(m.specs ?? []).map(([k, v]) => (
                        <div
                          key={k}
                          className="flex items-baseline justify-between gap-3 border-b border-paper/12 pb-1.5"
                        >
                          <dt className="text-[10.5px] font-medium text-paper/50">
                            {k}
                          </dt>
                          <dd className="num text-end text-[13px] text-paper/90">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[11px] font-medium text-paper/45">
            برگه مشخصات ۰۲٫۲ · قیمت‌های راهنما، بدون مالیات · فیلتر آب بر اساس
            سایت
          </p>
          <a
            href="#studio"
            className="border border-paper/40 px-5 py-3 text-[12px] font-medium transition hover:bg-paper hover:text-ink"
          >
            بار من را مشخص کنید ←
          </a>
        </div>
      </div>
    </section>
  );
}
