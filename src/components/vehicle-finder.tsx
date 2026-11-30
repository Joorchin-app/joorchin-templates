"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { formatNumber } from "@/lib/format";

export type VehicleOption = {
  id: number;
  make: string;
  model: string;
  yearFrom: number;
  yearTo: number;
  engine: string;
};

export default function VehicleFinder({
  vehicles,
  variant = "full",
}: {
  vehicles: VehicleOption[];
  variant?: "full" | "compact";
}) {
  const router = useRouter();
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");

  const makes = useMemo(
    () => Array.from(new Set(vehicles.map((vehicle) => vehicle.make))).sort(),
    [vehicles],
  );

  const models = useMemo(
    () => (make ? vehicles.filter((vehicle) => vehicle.make === make) : []),
    [make, vehicles],
  );

  const years = useMemo(() => {
    const selected = models.find((vehicle) => vehicle.model === model);
    if (!selected) return [];
    const list: number[] = [];
    for (let y = selected.yearTo; y >= selected.yearFrom; y -= 1) list.push(y);
    return list;
  }, [models, model]);

  const engines = useMemo(() => {
    const selected = models.find((vehicle) => vehicle.model === model);
    return selected ? [selected.engine] : [];
  }, [models, model]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (make) params.set("make", make);
    if (model) params.set("model", model);
    if (year) params.set("year", year);
    if (engine) params.set("engine", engine);
    router.push(`/garage?${params.toString()}`);
  }

  const compact = variant === "compact";

  return (
    <form
      onSubmit={submit}
      className={
        compact
          ? "grid gap-2 sm:grid-cols-[1.1fr_1.1fr_0.7fr_auto]"
          : "grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_0.8fr_1.4fr_auto]"
      }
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
          {makes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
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
          <option value="">{make ? "انتخاب مدل" : "ابتدا سازنده را انتخاب کنید"}</option>
          {models.map((item) => (
            <option key={item.id} value={item.model}>
              {item.model}
            </option>
          ))}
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
          <option value="">{model ? "سال" : "—"}</option>
          {years.map((item) => (
            <option key={item} value={item}>
              {formatNumber(item)}
            </option>
          ))}
        </select>
      </div>

      {compact ? null : (
        <div>
          <label className="label">موتور</label>
          <select
            value={engine}
            onChange={(event) => setEngine(event.target.value)}
            disabled={!model}
            aria-label="موتور"
            className="field h-12 appearance-none disabled:opacity-50"
          >
            <option value="">{model ? "هر موتور" : "—"}</option>
            {engines.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className={compact ? "flex items-center" : "flex items-end"}>
        <button
          type="submit"
          disabled={!make || !model || !year}
          className="btn-primary h-12 w-full whitespace-nowrap px-6"
        >
          نمایش قطعات
        </button>
      </div>
    </form>
  );
}
