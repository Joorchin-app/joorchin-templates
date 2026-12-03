import { useMemo, useState } from "react";
import { useRouter } from "@/site/lib/router";
import { formatNumber } from "@/site/lib/format";
function VehicleFinder({
  vehicles,
  variant = "full"
}) {
  const router = useRouter();
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");
  const makes = useMemo(
    () => Array.from(new Set(vehicles.map((vehicle) => vehicle.make))).sort(),
    [vehicles]
  );
  const models = useMemo(
    () => make ? vehicles.filter((vehicle) => vehicle.make === make) : [],
    [make, vehicles]
  );
  const years = useMemo(() => {
    const selected = models.find((vehicle) => vehicle.model === model);
    if (!selected) return [];
    const list = [];
    for (let y = selected.yearTo; y >= selected.yearFrom; y -= 1) list.push(y);
    return list;
  }, [models, model]);
  const engines = useMemo(() => {
    const selected = models.find((vehicle) => vehicle.model === model);
    return selected ? [selected.engine] : [];
  }, [models, model]);
  function submit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (make) params.set("make", make);
    if (model) params.set("model", model);
    if (year) params.set("year", year);
    if (engine) params.set("engine", engine);
    router.push(`/garage?${params.toString()}`);
  }
  const compact = variant === "compact";
  return <form
    onSubmit={submit}
    className={compact ? "grid gap-2 sm:grid-cols-[1.1fr_1.1fr_0.7fr_auto]" : "grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_0.8fr_1.4fr_auto]"}
  >
      <div>
        {compact ? null : <label className="label">سازنده</label>}
        <select
    value={make}
    onChange={(event) => {
      setMake(event.target.value);
      setModel("");
      setYear("");
      setEngine("");
    }}
    aria-label="سازنده‌ی خودرو"
    className="field h-12 appearance-none"
  >
          <option value="">انتخاب سازنده</option>
          {makes.map((item) => <option key={item} value={item}>
              {item}
            </option>)}
        </select>
      </div>

      <div>
        {compact ? null : <label className="label">مدل</label>}
        <select
    value={model}
    onChange={(event) => {
      setModel(event.target.value);
      setYear("");
      setEngine("");
    }}
    disabled={!make}
    aria-label="مدل خودرو"
    className="field h-12 appearance-none disabled:opacity-50"
  >
          <option value="">{make ? "\u0627\u0646\u062A\u062E\u0627\u0628 \u0645\u062F\u0644" : "\u0627\u0628\u062A\u062F\u0627 \u0633\u0627\u0632\u0646\u062F\u0647 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F"}</option>
          {models.map((item) => <option key={item.id} value={item.model}>
              {item.model}
            </option>)}
        </select>
      </div>

      <div>
        {compact ? null : <label className="label">سال ساخت</label>}
        <select
    value={year}
    onChange={(event) => setYear(event.target.value)}
    disabled={!model}
    aria-label="سال ساخت"
    className="field h-12 appearance-none disabled:opacity-50"
  >
          <option value="">{model ? "\u0633\u0627\u0644" : "\u2014"}</option>
          {years.map((item) => <option key={item} value={item}>
              {formatNumber(item)}
            </option>)}
        </select>
      </div>

      {compact ? null : <div>
          <label className="label">موتور</label>
          <select
    value={engine}
    onChange={(event) => setEngine(event.target.value)}
    disabled={!model}
    aria-label="موتور"
    className="field h-12 appearance-none disabled:opacity-50"
  >
            <option value="">{model ? "\u0647\u0631 \u0645\u0648\u062A\u0648\u0631" : "\u2014"}</option>
            {engines.map((item) => <option key={item} value={item}>
                {item}
              </option>)}
          </select>
        </div>}

      <div className={compact ? "flex items-center" : "flex items-end"}>
        <button
    type="submit"
    disabled={!make || !model || !year}
    className="btn-primary h-12 w-full whitespace-nowrap px-6"
  >
          نمایش قطعات
        </button>
      </div>
    </form>;
}
export {
  VehicleFinder as default
};
