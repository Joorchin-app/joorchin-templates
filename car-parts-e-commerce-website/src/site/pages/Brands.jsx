import { Link } from "@/site/lib/router";
import { useAsync } from "@/site/lib/use-async";
import { getBrandCounts, getBrands, getSiteStats } from "@/site/lib/data";
import { formatNumber } from "@/site/lib/format";
const TIER_STYLES = {
  performance: "bg-accent/15 text-accent-soft ring-accent/30",
  premium: "bg-violet-500/15 text-violet-300 ring-violet-500/30",
  oem: "bg-mint/15 text-mint ring-mint/30",
  value: "bg-amber-glow/15 text-amber-glow ring-amber-glow/30"
};
const TIER_LABELS = {
  performance: "\u0639\u0645\u0644\u06A9\u0631\u062F\u06CC",
  premium: "\u067E\u0631\u0645\u06CC\u0648\u0645",
  oem: "\u0627\u0635\u0644 \u06A9\u0627\u0631\u062E\u0627\u0646\u0647",
  value: "\u0627\u0642\u062A\u0635\u0627\u062F\u06CC"
};
function BrandsPage() {
  const { data } = useAsync(async () => {
    const [brandList2, counts2, stats2] = await Promise.all([getBrands(), getBrandCounts(), getSiteStats()]);
    return { brandList: brandList2, counts: counts2, stats: stats2 };
  }, []);
  if (!data) return null;
  const { brandList, counts, stats } = data;
  return <div className="shell py-12 lg:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">شبکه‌ی تأمین</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-5xl">
          {stats.brands} خط تولیدی، {formatNumber(stats.parts)} کد کالا
        </h1>
        <p className="mt-4 text-sm leading-loose text-zinc-400">
          از هر خط زیر مستقیم و کارخانه‌ای خرید می‌کنیم — بدون واسطه و بدون ریسک واردات غیررسمی.
          نتیجه‌اش ردپایی کامل روی شماره‌ی بچ، تسویه‌ی ضمانت توسط خود ما به‌جای ارجاع به تأمین‌کننده،
          و قیمتی که ثابت می‌ماند.
        </p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {brandList.map((brand) => <article key={brand.id} className="card p-6 transition hover:ring-white/15">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="display text-xl text-white">
                  <span dir="ltr">{brand.name}</span>
                </p>
                <p className="kicker mt-1">
                  {brand.country} · تأسیس {formatNumber(brand.foundedYear)}
                </p>
              </div>
              <span className={`chip ring-1 ${TIER_STYLES[brand.tier] ?? TIER_STYLES.value}`}>
                {TIER_LABELS[brand.tier] ?? brand.tier}
              </span>
            </div>
            <p className="mt-4 text-sm leading-loose text-zinc-400">{brand.description}</p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="mono text-xs text-zinc-500">
                {formatNumber(counts.get(brand.slug) ?? 0)} کد کالا در انبار
              </span>
              <Link href={`/catalog?brand=${brand.slug}`} className="btn-dark h-10 text-xs">
                خرید {brand.name} ←
              </Link>
            </div>
          </article>)}
      </div>

      <section className="panel mt-12 grid gap-6 p-8 lg:grid-cols-3 lg:p-10">
        {[
    {
      title: "\u062E\u0631\u06CC\u062F \u0645\u0633\u062A\u0642\u06CC\u0645 \u0627\u0632 \u06A9\u0627\u0631\u062E\u0627\u0646\u0647",
      body: "\u06F9\u06F4\u066A \u0645\u0648\u062C\u0648\u062F\u06CC \u0645\u0633\u062A\u0642\u06CC\u0645 \u0627\u0632 \u0633\u0627\u0632\u0646\u062F\u0647 \u0645\u06CC\u200C\u0631\u0633\u062F \u0648 \u0634\u0645\u0627\u0631\u0647\u200C\u06CC \u0628\u0686 \u062F\u0631 \u0644\u062D\u0638\u0647\u200C\u06CC \u0648\u0631\u0648\u062F \u062B\u0628\u062A \u0645\u06CC\u200C\u0634\u0648\u062F."
    },
    {
      title: "\u0636\u0645\u0627\u0646\u062A \u0631\u0627 \u062E\u0648\u062F\u0645\u0627\u0646 \u062A\u0633\u0648\u06CC\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645",
      body: "\u0645\u0637\u0627\u0644\u0628\u0647\u200C\u0647\u0627\u06CC \u0636\u0645\u0627\u0646\u062A \u062F\u0631 \u06F4\u06F8 \u0633\u0627\u0639\u062A \u062A\u0648\u0633\u0637 \u0622\u067E\u06A9\u0633\u200C\u0641\u0648\u0631\u062C \u062A\u0633\u0648\u06CC\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0627\u0632 \u062A\u0623\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647 \u06A9\u0627\u0631 \u0645\u0627 \u0627\u0633\u062A\u060C \u0646\u0647 \u0634\u0645\u0627."
    },
    {
      title: "\u0628\u0627\u0632\u0631\u0633\u06CC \u062C\u0646\u0633 \u062A\u0642\u0644\u0628\u06CC",
      body: "\u0647\u0631 \u06A9\u0627\u0631\u062A\u0646 \u0648\u0631\u0648\u062F\u06CC \u0628\u0627 \u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC\u060C \u0648\u0632\u0646 \u0648 \u06A9\u06CC\u0641\u06CC\u062A \u0628\u0631\u0686\u0633\u0628 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u0633\u0627\u0644 \u06AF\u0630\u0634\u062A\u0647 \u062F\u0648 \u062E\u0637 \u06A9\u0627\u0645\u0644 \u0631\u0627 \u0631\u062F \u06A9\u0631\u062F\u06CC\u0645."
    }
  ].map((item) => <div key={item.title}>
            <h2 className="display text-sm text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-loose text-zinc-400">{item.body}</p>
          </div>)}
      </section>
    </div>;
}
export {
  BrandsPage as default
};
