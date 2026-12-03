import { Link, useSearchParams } from "@/site/lib/router";
import PartCard from "@/site/components/part-card";
import VehicleFinder from "@/site/components/vehicle-finder";
import { useAsync } from "@/site/lib/use-async";
import {
  findVehicle,
  getCategories,
  getVehicleCatalog,
  getVehicleCategoryCounts,
  listParts
} from "@/site/lib/data";
import { formatNumber } from "@/site/lib/format";
function single(value) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}
function GaragePage() {
  const params = useSearchParams();
  const make = single(params.get("make") ?? void 0);
  const model = single(params.get("model") ?? void 0);
  const year = Number(single(params.get("year") ?? void 0)) || 0;
  const category = single(params.get("category") ?? void 0) || void 0;
  const page = Math.max(1, Number(single(params.get("page") ?? void 0)) || 1);
  const { data } = useAsync(async () => {
    const [vehicleCatalog2, categories2] = await Promise.all([getVehicleCatalog(), getCategories()]);
    const vehicleOptions2 = Array.from(vehicleCatalog2.makes.values()).flat();
    const vehicle2 = make && model ? await findVehicle(make, model, year || (/* @__PURE__ */ new Date()).getFullYear()) : null;
    const wantsVehicle2 = Boolean(make && model);
    const [result2, categoryCounts2] = vehicle2 ? await Promise.all([
      listParts({ vehicleId: vehicle2.id, category, sort: "rating", page, perPage: 12 }),
      getVehicleCategoryCounts(vehicle2.id)
    ]) : [
      { items: [], total: 0, page: 1, perPage: 12, pages: 1 },
      []
    ];
    return { vehicleCatalog: vehicleCatalog2, categories: categories2, vehicleOptions: vehicleOptions2, vehicle: vehicle2, wantsVehicle: wantsVehicle2, result: result2, categoryCounts: categoryCounts2 };
  }, [params.toString()]);
  if (!data) return null;
  const { vehicleCatalog, categories, vehicleOptions, vehicle, wantsVehicle, result, categoryCounts } = data;
  const query = (patch) => {
    const qp = new URLSearchParams();
    if (make) qp.set("make", make);
    if (model) qp.set("model", model);
    if (year) qp.set("year", String(year));
    for (const [key, value] of Object.entries(patch)) {
      if (value === null) qp.delete(key);
      else qp.set(key, value);
    }
    return `/garage?${qp.toString()}`;
  };
  return <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10 bg-surface/30">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="shell relative py-12 lg:py-16">
          <p className="eyebrow">گاراژ من</p>
          <h1 className="display mt-2 text-3xl text-white sm:text-5xl">
            فقط قطعاتی که واقعاً جا می‌شوند
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-loose text-zinc-400">
            پایگاه‌داده‌ی تطبیق ما هر کد کالا را به کاربردهای تأییدشده پیوند می‌زند — ابتدا با نقشه‌ی
            کارخانه‌ای مقایسه و بعد توسط تکنسین بازبینی می‌شود. خودرو را انتخاب کنید و کاتالوگ به{" "}
            {formatNumber(vehicleCatalog.total)} پلتفرم محدود می‌شود.
          </p>

          <div className="panel mt-8 p-5 lg:p-7">
            <VehicleFinder vehicles={vehicleOptions} />
          </div>

          {wantsVehicle && !vehicle ? <div className="mt-6 rounded-2xl bg-accent/10 px-5 py-4 text-sm leading-loose text-accent-soft ring-1 ring-accent/30">
              تأیید نکردیم که <strong>{year || "\u0627\u06CC\u0646 \u0633\u0627\u0644"} {make} {model}</strong> در فهرست کاربردهای
              ما هست. سال دیگری از همان بازه را امتحان کنید یا مستقیماً کاتالوگ را جست‌وجو کنید —
              تیم ما در کمتر از یک ساعت تطبیق را تأیید می‌کند.
            </div> : null}
        </div>
      </section>

      {vehicle ? <section className="shell py-10">
          <div className="card flex flex-wrap items-center justify-between gap-6 p-6">
            <div>
              <p className="kicker">پلتفرم {vehicle.platform}</p>
              <h2 className="display mt-1 text-2xl text-white sm:text-3xl">
                {make} {vehicle.model} مدل {year}
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                <span dir="ltr">{vehicle.engine}</span> · تولید {formatNumber(vehicle.yearFrom)} تا{" "}
                {formatNumber(vehicle.yearTo)}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="rounded-xl bg-surface-2/70 px-5 py-3 text-center">
                <p className="mono text-2xl font-bold text-white">{formatNumber(result.total)}</p>
                <p className="kicker">قطعه برای خودروی شما</p>
              </div>
              <div className="rounded-xl bg-surface-2/70 px-5 py-3 text-center">
                <p className="mono text-2xl font-bold text-white">
                  {formatNumber(categoryCounts.reduce((total, item) => total + item.value, 0))}
                </p>
                <p className="kicker">رکورد تطبیق</p>
              </div>
              <div className="rounded-xl bg-surface-2/70 px-5 py-3 text-center">
                <p className="mono text-2xl font-bold text-mint">{formatNumber(categories.length)}</p>
                <p className="kicker">گروه محصول</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            <Link
    href={query({ category: null, page: null })}
    className={`chip whitespace-nowrap ring-1 transition ${!category ? "bg-accent text-white ring-accent" : "bg-surface-2 text-zinc-300 ring-white/10"}`}
  >
              همه‌ی سیستم‌ها
            </Link>
            {categoryCounts.map((item) => <Link
    key={item.slug}
    href={query({ category: item.slug, page: null })}
    className={`chip whitespace-nowrap ring-1 transition ${category === item.slug ? "bg-accent text-white ring-accent" : "bg-surface-2 text-zinc-300 ring-white/10 hover:text-white"}`}
  >
                {item.icon} {item.name}
                <span className="mono text-[10px] opacity-70">{formatNumber(item.value)}</span>
              </Link>)}
          </div>

          {result.items.length === 0 ? <div className="card mt-6 p-12 text-center">
              <p className="display text-lg text-white">هنوز قطعه‌ای برای این سیستم ثبت نشده است</p>
              <p className="mt-2 text-sm text-zinc-500">
                تیم خرید ما هر هفته کاربردها را اضافه می‌کند. مستقیماً از ما بخواهید و تأمین می‌کنیم.
              </p>
              <Link href="/support#contact" className="btn-primary mt-6">
                درخواست این قطعه
              </Link>
            </div> : <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((part) => <PartCard key={part.id} part={part} />)}
            </div>}

          {result.pages > 1 ? <nav className="mt-10 flex items-center justify-center gap-2">
              {result.page > 1 ? <Link href={query({ page: String(result.page - 1) })} className="btn-dark h-10 px-4 text-xs">
                  ← قبلی
                </Link> : null}
              <span className="kicker">
                صفحه {formatNumber(result.page)} از {formatNumber(result.pages)}
              </span>
              {result.page < result.pages ? <Link href={query({ page: String(result.page + 1) })} className="btn-dark h-10 px-4 text-xs">
                  بعدی →
                </Link> : null}
            </nav> : null}
        </section> : <section className="shell py-12">
          <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="display text-2xl text-white">پلتفرم‌های پرتقاضا</h2>
              <p className="mt-3 text-sm text-zinc-400">
                خودروهایی که تعمیرگاه‌ها در این فصل بیشترین سفارش را برایشان ثبت می‌کنند.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {Array.from(vehicleCatalog.makes.entries()).slice(0, 10).map(([makeName, models]) => <div key={makeName} className="card p-4">
                      <p className="display text-sm text-white">{makeName}</p>
                      <ul className="mt-2 space-y-1.5">
                        {models.slice(0, 3).map((item) => <li key={item.id}>
                            <Link
    href={`/garage?make=${encodeURIComponent(makeName)}&model=${encodeURIComponent(
      item.model
    )}&year=${item.yearTo}`}
    className="link-quiet text-sm"
  >
                              {item.model}{" "}
                              <span className="mono text-[10px] text-zinc-600">
                                {formatNumber(item.yearFrom)} تا {formatNumber(item.yearTo)}
                              </span>
                            </Link>
                          </li>)}
                      </ul>
                    </div>)}
              </div>
            </div>
            <div className="space-y-4">
              <div className="card p-6">
                <p className="eyebrow">تطبیق چطور انجام می‌شود</p>
                <ul className="mt-4 space-y-4 text-sm leading-loose text-zinc-400">
                  {[
    {
      title: "\u0645\u0637\u0627\u0628\u0642\u062A \u0628\u0627 \u0646\u0642\u0634\u0647\u200C\u06CC \u06A9\u0627\u0631\u062E\u0627\u0646\u0647",
      body: "\u0647\u0631 \u06A9\u0627\u0631\u0628\u0631\u062F \u0628\u0627 \u0646\u0642\u0634\u0647\u200C\u06CC \u0642\u0637\u0639\u0647\u200C\u06CC \u0633\u0627\u0632\u0646\u062F\u0647 \u0648 \u0632\u0646\u062C\u06CC\u0631\u0647\u200C\u06CC \u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646\u06CC \u0622\u0646 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."
    },
    {
      title: "\u062A\u0623\u06CC\u06CC\u062F \u062A\u06A9\u0646\u0633\u06CC\u0646",
      body: "\u0628\u0627\u0632\u0628\u06CC\u0646\u06CC \u062F\u0648\u0645 \u062A\u0648\u0633\u0637 \u062A\u06A9\u0646\u0633\u06CC\u0646\u06CC \u06A9\u0647 \u0647\u0645\u0627\u0646 \u0642\u0637\u0639\u0647 \u0631\u0627 \u0631\u0648\u06CC \u0647\u0645\u0627\u0646 \u067E\u0644\u062A\u0641\u0631\u0645 \u0646\u0635\u0628 \u06A9\u0631\u062F\u0647 \u0627\u0633\u062A."
    },
    {
      title: "\u0628\u0631\u0631\u0633\u06CC \u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u0645\u0634\u062A\u0631\u06CC",
      body: "\u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u062A\u0637\u0628\u06CC\u0642 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646 \u062F\u0631 \u06CC\u06A9 \u0631\u0648\u0632 \u06A9\u0627\u0631\u06CC \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u0634\u0648\u062F \u0648 \u0627\u06AF\u0631 \u0627\u0634\u062A\u0628\u0627\u0647 \u0628\u0627\u0634\u062F\u060C \u0641\u0647\u0631\u0633\u062A \u0628\u0631\u062F\u0627\u0634\u062A\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F."
    }
  ].map((item) => <li key={item.title}>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <p className="mt-1 leading-loose">{item.body}</p>
                    </li>)}
                </ul>
              </div>
              <div className="card p-6">
                <p className="eyebrow">خودروی شما در فهرست نیست؟</p>
                <p className="mt-3 text-sm leading-loose text-zinc-400">
                  شماره شاسی (VIN) را بفرستید و فهرست قطعات تأییدشده را در یک ساعت کاری رایگان و بدون
                  تعهد دریافت کنید.
                </p>
                <Link href="/support#contact" className="btn-primary mt-5">
                  ارسال شماره شاسی
                </Link>
              </div>
            </div>
          </div>
        </section>}
    </div>;
}
export {
  GaragePage as default
};
