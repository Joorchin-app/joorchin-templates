import { image as managedImage } from "@/lib/images";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";
import { irr, money } from "@/site/lib/catalog";
import { submitLead } from "@/site/lib/api";
const FOOTPRINTS = [
  { id: "kiosk", label: "\u06A9\u06CC\u0648\u0633\u06A9", seats: 4, base: irr(12e3) },
  { id: "cafe", label: "\u06A9\u0627\u0641\u0647 \u06AF\u0648\u0634\u0647\u200C\u0627\u06CC", seats: 16, base: irr(38e3) },
  { id: "house", label: "\u0633\u0627\u0644\u0646 \u06A9\u0627\u0645\u0644", seats: 40, base: irr(75e3) }
];
const TIERS = [
  { id: "entry", label: "\u0648\u0631\u0648\u062F\u06CC \u0645\u0637\u0645\u0626\u0646", add: 0, note: "\u062A\u06A9\u200C\u06AF\u0631\u0648\u0647 + \u0622\u0633\u06CC\u0627\u0628 \u062A\u062E\u062A" },
  {
    id: "signature",
    label: "\u067E\u06CC\u0634\u062E\u0648\u0627\u0646 \u0627\u0645\u0636\u0627\u06CC\u06CC",
    add: irr(6500),
    note: "\u062F\u0648\u06AF\u0631\u0648\u0647 \u062F\u0648\u062F\u06CC\u06AF + \u062F\u0648 \u0622\u0633\u06CC\u0627\u0628"
  },
  {
    id: "pro",
    label: "\u067E\u0631\u062D\u062C\u0645 \u062D\u0631\u0641\u0647\u200C\u0627\u06CC",
    add: irr(15500),
    note: "\u0633\u0647\u200C\u06AF\u0631\u0648\u0647 \u0627\u062A\u0648\u0645\u0627\u0633\u06CC\u0648\u0646 + \u0633\u0647 \u0622\u0633\u06CC\u0627\u0628"
  }
];
const EXTRAS = [
  { id: "brand", label: "\u0647\u0648\u06CC\u062A \u0628\u0635\u0631\u06CC \u0648 \u062A\u0627\u0628\u0644\u0648", price: irr(3500) },
  { id: "training", label: "\u062F\u0648 \u0647\u0641\u062A\u0647 \u0622\u0645\u0648\u0632\u0634 \u0628\u0627\u0631\u06CC\u0633\u062A\u0627", price: irr(2500) },
  { id: "water", label: "\u0641\u06CC\u0644\u062A\u0631 \u0648 \u062A\u0635\u0641\u06CC\u0647 \u0622\u0628", price: irr(1200) },
  { id: "pos", label: "\u0635\u0646\u062F\u0648\u0642\u060C \u0645\u0648\u062C\u0648\u062F\u06CC \u0648 \u0634\u06CC\u0641\u062A", price: irr(1800) },
  { id: "retainer", label: "\u0645\u0634\u0627\u0648\u0631\u0647 \u06F9\u06F0 \u0631\u0648\u0632\u0647", price: irr(6e3) }
];
function Studio() {
  const [footprint, setFootprint] = useState(FOOTPRINTS[1].id);
  const [tier, setTier] = useState(TIERS[1].id);
  const [seats, setSeats] = useState(16);
  const [extras, setExtras] = useState(["training"]);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fp = FOOTPRINTS.find((f) => f.id === footprint);
  const tr = TIERS.find((t) => t.id === tier);
  const estimate = useMemo(() => {
    const seatCost = Math.max(0, seats - fp.seats) * irr(950);
    const extraCost = EXTRAS.filter((e) => extras.includes(e.id)).reduce(
      (s, e) => s + e.price,
      0
    );
    const total = fp.base + seatCost + tr.add + extraCost;
    return {
      low: Math.round(total * 0.92 / irr(500)) * irr(500),
      high: Math.round(total * 1.11 / irr(500)) * irr(500),
      weeks: footprint === "kiosk" ? "\u06F8 \u062A\u0627 \u06F1\u06F0" : footprint === "cafe" ? "\u06F1\u06F0 \u062A\u0627 \u06F1\u06F4" : "\u06F1\u06F4 \u062A\u0627 \u06F2\u06F0"
    };
  }, [fp, tr, seats, extras, footprint]);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      await submitLead({
        name: String(fd.get("name") ?? ""),
        email: String(fd.get("email") ?? ""),
        phone: String(fd.get("phone") ?? ""),
        project: `\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \xB7 ${fp.label} \xB7 ${tr.label}`,
        message: `\u0638\u0631\u0641\u06CC\u062A: ${seats} \u0635\u0646\u062F\u0644\u06CC. \u0627\u0641\u0632\u0648\u0646\u0647\u200C\u0647\u0627: ${extras.length ? EXTRAS.filter((x) => extras.includes(x.id)).map((x) => x.label).join("\u060C ") : "\u0646\u062F\u0627\u0631\u062F"}. ${fd.get("message") || ""}`,
        estimate: Math.round((estimate.low + estimate.high) / 2)
      });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "\u0645\u0634\u06A9\u0644\u06CC \u067E\u06CC\u0634 \u0622\u0645\u062F");
    } finally {
      setBusy(false);
    }
  }
  return <section id="studio" className="scroll-mt-20 border-b border-ink/20">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 md:px-8 md:pt-24 xl:ps-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-crema">۰۴ — استودیو</p>
            <h2 className="mt-4 max-w-[17ch] font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.25] font-black">
              هزینه افتتاحتان را در{" "}
              <span className="nastaliq inline-block text-crema">نود ثانیه</span>{" "}
              بسنجید.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[15.5px] leading-[1.9] text-ink/70">
            دامنه کار را بسازید؛ ما ظرف یک روز کاری پیشنهاد قیمت ردیف به ردیف،
            برنامه زمانی و یک نظر صادقانه درباره سایت برمی‌گردانیم.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-[1600px] grid-cols-1 gap-px bg-ink/20 lg:grid-cols-[0.85fr_1.15fr]">
        {
    /* context panel */
  }
        <div className="relative min-h-[340px] overflow-hidden bg-roast">
          <img
    src={managedImage("images_design_jpg")}
    alt="میز معمار با پلان کافه و نمونه متریال"
    className="absolute inset-0 h-full w-full object-cover"
  />
          <div className="absolute inset-0 bg-gradient-to-t from-roast via-roast/50 to-roast/10" />
          <div className="relative flex h-full flex-col justify-end p-7 text-paper md:p-9">
            <p className="eyebrow text-crema-soft">چه چیزی دریافت می‌کنید</p>
            <ul className="mt-4 space-y-3">
              {[
    "\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u0642\u06CC\u0645\u062A \u0631\u062F\u06CC\u0641 \u0628\u0647 \u0631\u062F\u06CC\u0641\u060C \u0628\u062F\u0648\u0646 \u062D\u0627\u0634\u06CC\u0647 \u0633\u0648\u062F \u067E\u0646\u0647\u0627\u0646",
    "\u067E\u0644\u0627\u0646 \u0637\u0628\u0642\u0647 \u0648 \u0646\u0645\u0627\u06CC \u067E\u06CC\u0634\u062E\u0648\u0627\u0646 \u062F\u0631 \u0641\u0627\u06CC\u0644 CAD",
    "\u0628\u0631\u0646\u0627\u0645\u0647 \u0632\u0645\u0627\u0646\u06CC \u0628\u0627 \u0646\u0642\u0627\u0637 \u0639\u0637\u0641 \u0647\u0641\u062A\u06AF\u06CC",
    "\u0642\u0631\u0627\u0631\u062F\u0627\u062F \u0642\u0647\u0648\u0647 \u0648 \u0645\u062F\u0644 \u0628\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0634\u062F\u0647 \u0645\u0646\u0648"
  ].map((t) => <li
    key={t}
    className="flex items-start gap-3 text-[14.5px] text-paper/85"
  >
                  <Check size={14} className="mt-1.5 shrink-0 text-crema-soft" />
                  {t}
                </li>)}
            </ul>
            <p className="mt-7 border-t border-paper/25 pt-4 text-[11.5px] leading-relaxed font-medium text-paper/55">
              میانگین پاسخ: ۶ ساعت کاری · ۱۴۲ پروژه اجراشده
            </p>
          </div>
        </div>

        {
    /* estimator */
  }
        <div className="bg-paper p-6 md:p-9">
          {!sent ? <form onSubmit={submit}>
              <fieldset>
                <legend className="eyebrow text-ink/55">فضا</legend>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {FOOTPRINTS.map((f) => <button
    key={f.id}
    type="button"
    onClick={() => {
      setFootprint(f.id);
      setSeats(f.seats);
    }}
    className={`border px-3 py-3.5 text-start transition ${footprint === f.id ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink"}`}
  >
                      <span className="block text-[14px] font-medium">
                        {f.label}
                      </span>
                      <span
    className={`num mt-0.5 block text-[11px] ${footprint === f.id ? "text-paper/60" : "text-ink/50"}`}
  >
                        تا {f.seats} صندلی
                      </span>
                    </button>)}
                </div>
              </fieldset>

              <div className="mt-7">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="seats" className="eyebrow text-ink/55">
                    ظرفیت نشست
                  </label>
                  <span className="num font-display text-2xl font-bold">
                    {seats}
                  </span>
                </div>
                <input
    id="seats"
    type="range"
    min={2}
    max={80}
    value={seats}
    onChange={(e) => setSeats(Number(e.target.value))}
    className="mt-3 w-full accent-[#b4541e]"
  />
                <div className="num flex justify-between text-[11px] font-medium text-ink/45">
                  <span>۲</span>
                  <span>۸۰</span>
                </div>
              </div>

              <fieldset className="mt-7">
                <legend className="eyebrow text-ink/55">کلاس تجهیزات</legend>
                <div className="mt-3 space-y-2">
                  {TIERS.map((t) => <button
    key={t.id}
    type="button"
    onClick={() => setTier(t.id)}
    className={`flex w-full items-center justify-between gap-4 border px-4 py-3 text-start transition ${tier === t.id ? "border-crema bg-crema/10" : "border-ink/25 hover:border-ink"}`}
  >
                      <span>
                        <span className="block text-[14.5px] font-medium">
                          {t.label}
                        </span>
                        <span className="block text-[11.5px] text-ink/55">
                          {t.note}
                        </span>
                      </span>
                      <span className="num shrink-0 text-[12.5px] font-medium">
                        {t.add === 0 ? "\u0634\u0627\u0645\u0644" : `+${money(t.add)}`}
                      </span>
                    </button>)}
                </div>
              </fieldset>

              <fieldset className="mt-7">
                <legend className="eyebrow text-ink/55">افزونه‌ها</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {EXTRAS.map((x) => {
    const on = extras.includes(x.id);
    return <button
      key={x.id}
      type="button"
      onClick={() => setExtras(
        (prev) => on ? prev.filter((i) => i !== x.id) : [...prev, x.id]
      )}
      className={`flex items-center gap-2 border px-3 py-2 text-[13px] transition ${on ? "border-olive bg-olive text-paper" : "border-ink/25 text-ink/75 hover:border-ink"}`}
    >
                        {on && <Check size={12} />}
                        {x.label}
                        <span className="num text-[11.5px] opacity-70">
                          +{money(x.price)}
                        </span>
                      </button>;
  })}
                </div>
              </fieldset>

              {
    /* live estimate */
  }
              <div className="mt-8 border border-ink bg-paper-deep p-5">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow text-ink/55">برآورد اولیه</p>
                    <p className="num mt-1 font-display text-[clamp(1.8rem,3.6vw,2.7rem)] leading-tight font-black">
                      {money(estimate.low)}
                      <span className="mx-2 text-ink/40">تا</span>
                      {money(estimate.high)}
                    </p>
                  </div>
                  <div className="text-end">
                    <p className="eyebrow text-ink/55">زمان اجرا</p>
                    <p className="num font-display text-2xl font-bold">
                      {estimate.weeks} هفته
                    </p>
                  </div>
                </div>
                <p className="mt-3 border-t border-ink/20 pt-3 text-[11.5px] leading-relaxed font-medium text-ink/55">
                  راهنما · بدون ارزش افزوده · منوط به بازدید از سایت و بررسی
                  تأسیسات
                </p>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <SInput label="نام" name="name" required />
                <SInput label="ایمیل" name="email" type="email" required />
                <SInput label="تلفن" name="phone" />
              </div>
              <div className="mt-5">
                <label htmlFor="msg" className="eyebrow text-ink/55">
                  سایت کجاست؟
                </label>
                <textarea
    id="msg"
    name="message"
    rows={3}
    placeholder="شهر، متراژ، تاریخ افتتاح موردنظر…"
    className="mt-2 w-full border border-ink/25 bg-transparent px-3 py-2.5 text-sm outline-none transition placeholder:text-ink/40 focus:border-crema"
  />
              </div>

              {error && <p className="mt-4 border border-crema/40 bg-crema/10 px-3 py-2 text-sm text-crema">
                  {error}
                </p>}

              <button
    disabled={busy}
    className="mt-5 flex w-full items-center justify-center gap-2 bg-crema px-6 py-4 text-[12.5px] font-medium text-paper transition hover:bg-ink disabled:opacity-50"
  >
                {busy ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644\u2026" : "\u062F\u0631\u06CC\u0627\u0641\u062A \u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u06A9\u0627\u0645\u0644"}
                <ArrowLeft size={14} />
              </button>
            </form> : <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex min-h-[520px] flex-col items-start justify-center"
  >
              <div className="grid h-14 w-14 place-items-center rounded-full bg-olive text-paper">
                <Check size={24} />
              </div>
              <h3 className="mt-6 font-display text-[36px] leading-tight font-black">
                درخواست ثبت شد.
              </h3>
              <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.9] text-ink/70">
                سفارش کار شما به استودیو رسید. ظرف یک روز کاری پیشنهاد قیمت ردیف
                به ردیف، پلان اولیه و یک نظر صادقانه درباره سایت دریافت می‌کنید —
                معمولاً همان بعدازظهر.
              </p>
              <p className="num mt-6 border-t border-ink/20 pt-4 text-[12px] font-medium text-crema">
                برآورد {money(estimate.low)} تا {money(estimate.high)}
              </p>
              <button
    onClick={() => setSent(false)}
    className="mt-6 border border-ink/30 px-5 py-3 text-[12px] font-medium transition hover:bg-ink hover:text-paper"
  >
                ویرایش دامنه کار
              </button>
            </motion.div>}
        </div>
      </div>
    </section>;
}
function SInput({
  label,
  name,
  type = "text",
  required
}) {
  return <div>
      <label htmlFor={name} className="eyebrow text-ink/55">
        {label}
      </label>
      <input
    id={name}
    name={name}
    type={type}
    required={required}
    className="mt-2 w-full border-b border-ink/30 bg-transparent py-2 text-sm outline-none transition focus:border-crema"
  />
    </div>;
}
export {
  Studio
};
