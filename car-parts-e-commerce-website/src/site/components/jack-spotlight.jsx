import { image as managedImage } from "@/lib/images";
import { Link } from "@/site/lib/router";
import PartCard from "@/site/components/part-card";
import { formatNumber } from "@/site/lib/format";
const CAPACITIES = ["\u06F3 \u062A\u0646", "\u06F5 \u062A\u0646", "\u06F1\u06F0 \u062A\u0646", "\u06F2\u06F0 \u062A\u0646", "\u06F3\u06F0 \u062A\u0646", "\u06F5\u06F0 \u062A\u0646"];
const STATS = [
  { label: "\u0628\u0627\u0632\u0647\u200C\u06CC \u0638\u0631\u0641\u06CC\u062A", value: "\u06F3 \u062A\u0627 \u06F5\u06F0 \u062A\u0646" },
  { label: "\u0628\u0627\u0631 \u062A\u0633\u062A", value: "\u06F1\u06F2\u06F5\u066A" },
  { label: "\u0641\u0634\u0627\u0631 \u06A9\u0627\u0631\u06CC", value: "\u06F7\u06F0\u06F0 \u0628\u0627\u0631" },
  { label: "\u0636\u0645\u0627\u0646\u062A \u0633\u0627\u0632\u0647", value: "\u06F3\u06F6 \u0645\u0627\u0647" }
];
function JackSpotlight({ parts, total }) {
  return <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <img
    src={managedImage("images_jacks_shop_jpg")}
    alt="تجهیزات سنگین بالابر در کارگاه تعمیر کامیون"
    className="absolute inset-0 h-full w-full object-cover opacity-45"
  />
        <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div className="grid-lines absolute inset-0 opacity-30" />
      </div>

      <div className="shell relative py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <span className="chip bg-accent/15 text-accent ring-1 ring-accent/30">
              خط ApexForge Lift · ساخته‌شده برای تعمیرگاه‌ها
            </span>
            <h2 className="display mt-5 text-4xl text-white sm:text-6xl">
              جک‌های سنگین.
              <br />
              <span className="text-accent">برای کف تعمیرگاه.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-loose text-zinc-300">
              جک‌های شاسی‌بلند، بادی-هیدرولیک، بطری و پل با ظرفیت ۳ تا ۵۰ تن — تست‌شده با بار ۱۲۵٪،
              قابل بازسازی تا آخرین پین، و همراه با کیت بازسازی کامل تا بالای شما هرگز طولانی
              از دسترس خارج نشود.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {CAPACITIES.map((capacity) => <Link
    key={capacity}
    href={`/catalog?category=jacks&q=${encodeURIComponent(capacity)}`}
    className="chip bg-surface-2/80 text-zinc-200 ring-1 ring-white/10 transition hover:bg-accent hover:text-white hover:ring-accent"
  >
                  {capacity}
                </Link>)}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/jacks" className="btn-primary px-7 py-4">
                خرید {formatNumber(total)} جک تعمیرگاهی
              </Link>
              <Link href="/jacks/anatomy" className="btn-dark px-7 py-4">
                ◈ یک جک را در سه‌بعدی باز کنید
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            {STATS.map((stat) => <div key={stat.label} className="card bg-surface/80 p-5 backdrop-blur">
                <dt className="kicker">{stat.label}</dt>
                <dd className="display mt-1.5 text-2xl text-white">{stat.value}</dd>
              </div>)}
          </dl>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((part) => <PartCard key={part.id} part={part} />)}
        </div>

        <Link
    href="/jacks/anatomy"
    className="group card mt-6 flex flex-wrap items-center justify-between gap-4 bg-surface/80 p-5 backdrop-blur transition hover:ring-white/20"
  >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-xl text-accent ring-1 ring-accent/30">
              ◈
            </span>
            <div>
              <p className="display text-base text-white">ببینید یک جک ۲۰ تن چطور ساخته می‌شود</p>
              <p className="text-sm text-zinc-400">
                جداسازی سه‌بعدی تعاملی — اسکرول کنید تا قطعه‌به‌قطعه باز شود.
              </p>
            </div>
          </div>
          <span className="mono text-xs font-semibold text-accent transition group-hover:-translate-x-1">
            باز کردن جداسازی ←
          </span>
        </Link>
      </div>
    </section>;
}
export {
  JackSpotlight as default
};
