import { image as managedImage } from "@/lib/images";
import { Link } from "@/site/lib/router";
import PartCard from "@/site/components/part-card";
import { useAsync } from "@/site/lib/use-async";
import { listParts } from "@/site/lib/data";
import { formatNumber } from "@/site/lib/format";
const TIERS = [
  {
    range: "\u06F3 \u062A\u0627 \u06F5 \u062A\u0646",
    title: "\u062E\u0648\u062F\u0631\u0648\u06CC \u0633\u0648\u0627\u0631\u06CC \u0648 \u06A9\u0627\u0645\u06CC\u0648\u0646\u062A",
    body: "\u062C\u06A9\u200C\u0647\u0627\u06CC \u0634\u0627\u0633\u06CC\u200C\u0628\u0644\u0646\u062F \u06A9\u0648\u062A\u0627\u0647 \u0648 \u062C\u06A9\u200C\u0647\u0627\u06CC \u0628\u0637\u0631\u06CC \u06A9\u0647 \u0632\u06CC\u0631 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0627\u0633\u067E\u0631\u062A\u060C \u0634\u0627\u0633\u06CC\u200C\u0628\u0644\u0646\u062F \u0648 \u0648\u0646 \u0645\u06CC\u200C\u0631\u0648\u0646\u062F.",
    query: "\u06F5 \u062A\u0646"
  },
  {
    range: "\u06F1\u06F0 \u062A\u0627 \u06F2\u06F0 \u062A\u0646",
    title: "\u0648\u0646\u060C \u0627\u062A\u0648\u0628\u0648\u0633 \u0648 \u0646\u06CC\u0645\u0647\u200C\u0633\u0646\u06AF\u06CC\u0646",
    body: "\u062C\u06A9\u200C\u0647\u0627\u06CC \u0634\u0627\u0633\u06CC\u200C\u0628\u0644\u0646\u062F \u0648 \u0628\u0627\u062F\u06CC-\u0647\u06CC\u062F\u0631\u0648\u0644\u06CC\u06A9 \u0645\u062D\u0648\u0631 \u0628\u0627 \u0627\u0631\u062A\u0641\u0627\u0639 \u06A9\u0627\u0641\u06CC \u0628\u0631\u0627\u06CC \u06A9\u0627\u0645\u06CC\u0648\u0646\u200C\u0647\u0627\u06CC \u062A\u0648\u0632\u06CC\u0639 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 \u0648 \u0627\u062A\u0648\u0628\u0648\u0633.",
    query: "\u06F2\u06F0 \u062A\u0646"
  },
  {
    range: "\u06F3\u06F0 \u062A\u0627 \u06F5\u06F0 \u062A\u0646",
    title: "\u06A9\u0627\u0645\u06CC\u0648\u0646 \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062A\u0631\u06CC\u0644\u0631",
    body: "\u062C\u06A9\u200C\u0647\u0627\u06CC \u067E\u0644 \u0648 \u062C\u06A9\u200C\u0647\u0627\u06CC \u0628\u0637\u0631\u06CC \u06F5\u06F0 \u062A\u0646 \u0628\u0631\u0627\u06CC \u062A\u0631\u06CC\u0644\u06CC\u060C \u062A\u0631\u0627\u06A9\u062A\u0648\u0631 \u06A9\u0644\u0627\u0633 \u06F8 \u0648 \u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A.",
    query: "\u06F5\u06F0 \u062A\u0646"
  }
];
const COMPARISON = [
  { type: "\u062C\u06A9 \u0634\u0627\u0633\u06CC\u200C\u0628\u0644\u0646\u062F", capacity: "\u06F3 \u062A\u0627 \u06F1\u06F0 \u062A\u0646", speed: "\u0633\u0631\u06CC\u0639", bestFor: "\u06A9\u0627\u0631 \u0631\u0648\u0632\u0627\u0646\u0647\u060C \u062E\u0648\u062F\u0631\u0648\u06CC \u0633\u0628\u06A9 \u062A\u0627 \u06A9\u0627\u0645\u06CC\u0648\u0646\u062A" },
  { type: "\u062C\u06A9 \u0628\u0627\u062F\u06CC-\u0647\u06CC\u062F\u0631\u0648\u0644\u06CC\u06A9 \u0645\u062D\u0648\u0631", capacity: "\u06F1\u06F0 \u062A\u0627 \u06F3\u06F0 \u062A\u0646", speed: "\u0633\u0631\u06CC\u0639\u200C\u062A\u0631\u06CC\u0646", bestFor: "\u0627\u0646\u0628\u0627\u0631 \u0646\u0627\u0648\u06AF\u0627\u0646\u060C \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u062A\u062C\u0627\u0631\u06CC" },
  { type: "\u062C\u06A9 \u0628\u0637\u0631\u06CC", capacity: "\u06F1\u06F2 \u062A\u0627 \u06F5\u06F0 \u062A\u0646", speed: "\u06A9\u0646\u062F\u062A\u0631", bestFor: "\u0627\u0631\u062A\u0641\u0627\u0639 \u06A9\u0645\u060C \u0633\u0631\u0648\u06CC\u0633 \u062E\u0627\u0631\u062C \u0627\u0632 \u062A\u0639\u0645\u06CC\u0631\u06AF\u0627\u0647" },
  { type: "\u062C\u06A9 \u067E\u0644 \u06A9\u0627\u0645\u06CC\u0648\u0646", capacity: "\u06F2\u06F5 \u062A\u0627 \u06F5\u06F0 \u062A\u0646", speed: "\u0633\u0631\u06CC\u0639", bestFor: "\u06A9\u0627\u0645\u06CC\u0648\u0646 \u06A9\u0644\u0627\u0633 \u06F8\u060C \u062A\u0631\u06CC\u0644\u0631\u060C \u0627\u062A\u0648\u0628\u0648\u0633" },
  { type: "\u062C\u06A9 \u06AF\u06CC\u0631\u0628\u06A9\u0633", capacity: "\u06F0\u066B\u06F7 \u062A\u0627 \u06F3 \u062A\u0646", speed: "\u06A9\u0646\u062A\u0631\u0644\u200C\u0634\u062F\u0647", bestFor: "\u062E\u0627\u0631\u062C\u200C\u06A9\u0631\u062F\u0646 \u06AF\u06CC\u0631\u0628\u06A9\u0633 \u0648 \u0627\u0646\u062A\u0642\u0627\u0644 \u0642\u062F\u0631\u062A" }
];
function JacksPage() {
  const { data: result } = useAsync(() => listParts({ category: "jacks", sort: "price-asc", perPage: 24 }), []);
  if (!result) return null;
  return <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
    src={managedImage("images_jacks_shop_jpg")}
    alt="تجهیزات سنگین بالابر در کارگاه تعمیر کامیون"
    className="absolute inset-0 h-full w-full object-cover opacity-45"
  />
          <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
          <div className="grid-lines absolute inset-0 opacity-30" />
        </div>
        <div className="shell relative py-16 lg:py-24">
          <span className="chip bg-accent/15 text-accent ring-1 ring-accent/30">
            خط ApexForge Lift · برای تعمیرگاه‌ها
          </span>
          <h1 className="display mt-5 max-w-4xl text-4xl text-white sm:text-6xl lg:text-7xl">
            جک برای تعمیرگاه‌هایی که
            <br />
            <span className="text-accent">برای بالا بردن پول می‌گیرند.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-loose text-zinc-300">
            {formatNumber(result.total)} جک، پایه جک و کیت سرویس با ظرفیت ۳ تا ۵۰ تن. هر دستگاه پیش
            از ارسال با بار ۱۲۵٪ تست می‌شود، گواهی تست بار همراهش ارسال می‌شود و از قطعات یدکی قابل
            بازسازی است.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#range" className="btn-primary px-7 py-4">
              مرور رده‌ها
            </Link>
            <Link href="/jacks/anatomy" className="btn-dark px-7 py-4">
              ◈ یک جک را در سه‌بعدی ببینید
            </Link>
          </div>
        </div>
      </section>

      <section className="shell py-14 lg:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => <Link
    key={tier.range}
    href={`/catalog?category=jacks&q=${encodeURIComponent(tier.query)}`}
    className="group card p-6 transition hover:-translate-y-1 hover:ring-white/20"
  >
              <p className="display text-3xl text-accent">{tier.range}</p>
              <h2 className="mt-3 text-base font-semibold text-white">{tier.title}</h2>
              <p className="mt-2 text-sm leading-loose text-zinc-400">{tier.body}</p>
              <p className="mono mt-5 text-[11px] font-semibold text-zinc-500 transition group-hover:text-white">
                خرید این رده ←
              </p>
            </Link>)}
        </div>
      </section>

      <section id="range" className="shell scroll-mt-40">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">رده‌ی محصول</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
              {formatNumber(result.total)} محصول بالابر
            </h2>
          </div>
          <Link href="/catalog?category=jacks" className="btn-dark">
            فیلتر و مرتب‌سازی در کاتالوگ ←
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {result.items.map((part) => <PartCard key={part.id} part={part} />)}
        </div>
      </section>

      <section className="shell mt-20">
        <p className="eyebrow">کدام جک؟</p>
        <h2 className="display mt-2 text-3xl text-white sm:text-4xl">انتخاب نوع درست</h2>
        <div className="card mt-8 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b border-white/5 text-start text-[11px] text-zinc-500">
                <th className="px-5 py-3">نوع</th>
                <th className="px-5 py-3">ظرفیت</th>
                <th className="px-5 py-3">سرعت بالا بردن</th>
                <th className="px-5 py-3">بهترین کاربرد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPARISON.map((row) => <tr key={row.type} className="transition hover:bg-surface-2/40">
                  <td className="px-5 py-3 font-semibold text-white">{row.type}</td>
                  <td className="mono px-5 py-3 text-zinc-300">{row.capacity}</td>
                  <td className="px-5 py-3 text-zinc-400">{row.speed}</td>
                  <td className="px-5 py-3 text-zinc-400">{row.bestFor}</td>
                </tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shell mt-16">
        <div className="panel relative overflow-hidden p-8 lg:p-12">
          <div className="radial-glow absolute inset-0 opacity-60" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">تعاملی</p>
              <h2 className="display mt-3 text-3xl text-white sm:text-4xl">
                خرید پیش از آن که ببینید از داخل چیست
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-loose text-zinc-400">
                با اسکرول، یک جداسازی سه‌بعدی از جک مرجع ۲۰ تن ما را ببینید. پانزده مجموعه یکی‌یکی
                جدا می‌شوند، هر کدام با مشخصات و شماره‌ی قطعه‌ی یدکی خودش.
              </p>
              <Link href="/jacks/anatomy" className="btn-primary mt-6 px-7 py-4">
                باز کردن جداسازی سه‌بعدی
              </Link>
            </div>
            <ul className="space-y-3 text-sm leading-loose text-zinc-300">
              {[
    "\u062A\u0633\u062A \u0628\u0627\u0631 \u0628\u0627 \u06F1\u06F2\u06F5\u066A \u0638\u0631\u0641\u06CC\u062A \u0646\u0627\u0645\u06CC",
    "\u06AF\u0648\u0627\u0647\u06CC \u062A\u0633\u062A \u0628\u0627\u0631 \u062F\u0631 \u0647\u0631 \u062C\u0639\u0628\u0647",
    "\u0647\u0631 \u0645\u062C\u0645\u0648\u0639\u0647 \u0628\u0647\u200C\u0635\u0648\u0631\u062A \u0642\u0637\u0639\u0647\u200C\u06CC \u06CC\u062F\u06A9\u06CC \u0645\u0648\u062C\u0648\u062F \u0627\u0633\u062A",
    "\u06F3\u06F6 \u0645\u0627\u0647 \u0636\u0645\u0627\u0646\u062A \u0633\u0627\u0632\u0647",
    "\u0627\u0631\u0633\u0627\u0644 \u06CC\u06A9\u200C\u0631\u0648\u0632\u0647 \u0627\u0632 \u06F3\u06F8 \u0634\u0639\u0628\u0647"
  ].map((line) => <li key={line} className="flex items-center gap-3">
                  <span className="text-mint">✓</span>
                  {line}
                </li>)}
            </ul>
          </div>
        </div>
      </section>
    </div>;
}
export {
  JacksPage as default
};
