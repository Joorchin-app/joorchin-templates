import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { image } from "@/lib/images";
import { faNum } from "@/lib/nursery-ui";
import { recommend } from "@/lib/plant-finder";
import { cn } from "@/lib/utils";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const STEPS = [
  {
    key: "light",
    question: "نور فضایی که گیاه قرار است آنجا باشد چطور است؟",
    hint: "به جای نور کلی اتاق، دقیقاً محل گلدان را در نظر بگیرید.",
    options: [
      { value: "low", label: "کم است؛ دور از پنجره" },
      { value: "medium", label: "متوسط؛ یک تا دو متر از پنجره" },
      { value: "bright", label: "روشن؛ نزدیک پنجره با نور غیرمستقیم" },
      { value: "sunny", label: "آفتاب مستقیم چند ساعت در روز" },
    ],
  },
  {
    key: "space",
    question: "گیاه کجا قرار می‌گیرد؟",
    options: [
      { value: "desk", label: "روی میز کار یا قفسه کوچک" },
      { value: "corner", label: "گوشه اتاق، با فضای کافی" },
      { value: "balcony", label: "بالکن یا تراس" },
      { value: "garden", label: "باغچه، حیاط یا فضای باز" },
    ],
  },
  {
    key: "care",
    question: "چقدر وقت برای رسیدگی دارید؟",
    options: [
      { value: "minimal", label: "خیلی کم؛ گیاه باید مقاوم باشد" },
      { value: "weekly", label: "هفته‌ای یک بار رسیدگی می‌کنم" },
      { value: "often", label: "دوست دارم مرتب به گیاه سر بزنم" },
    ],
  },
  {
    key: "household",
    question: "کودک یا حیوان خانگی در خانه هست؟",
    hint: "این پاسخ فقط برای پیشنهاددهی دقیق‌تر است؛ پیش از خرید هر گیاهی، بخش ایمنی صفحه محصول را هم بررسی کنید.",
    options: [
      { value: "yes", label: "بله، باید خیالمان از ایمنی راحت باشد" },
      { value: "no", label: "نه، محدودیتی نداریم" },
      { value: "unsure", label: "نمی‌دانم؛ راهنمایی می‌خواهم" },
    ],
  },
];

export default function PlantFinder() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const finished = stepIndex >= STEPS.length;
  const result = useMemo(() => (finished ? recommend(answers) : null), [finished, answers]);
  const step = STEPS[stepIndex];

  function choose(value) {
    setAnswers((prev) => ({ ...prev, [step.key]: value }));
  }

  function next() {
    if (!answers[step.key]) return;
    setStepIndex((value) => value + 1);
  }

  function restart() {
    setAnswers({});
    setStepIndex(0);
  }

  return (
    <>
      <SeoHead
        title="گیاه‌یاب جوانه‌زار | گیاه مناسب نور خانه‌تان"
        description="با چند پرسش درباره نور، فضا و وقت رسیدگی، گیاه مناسب خانه یا بالکن‌تان را پیدا کنید و راهنمای نگهداری‌اش را بخوانید."
        ogImage={image("balcony-garden", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "گیاه‌یاب" }]} />

      <section className="container-max px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h1 className="font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
              گیاه درست، از نور درست خانه شروع می‌شود
            </h1>
            <p className="pt-5 text-lg leading-9 text-muted-foreground">
              انتخاب گیاه شبیه خرید لباس است: اندازه و جنس مهم است، اما بدون دانستن فضا هم اشتباه می‌شود. {faNum(STEPS.length)} پرسش کوتاه پاسخ دهید تا نقطه شروع مشخصی بگیرید؛ بعد موجودی و قیمت همان خانواده را در فروشگاه زنده می‌بینید.
            </p>
            <img
              src={image("balcony-garden", { width: 1000, format: "webp" })}
              alt="بالکن آپارتمان با گلدان‌های سبزی و گیاهان سبز"
              width="1000"
              height="750"
              loading="lazy"
              className="mt-8 aspect-[4/3] w-full rounded-surface border border-border object-cover shadow-sm"
            />
            <p className="pt-4 text-sm leading-7 text-muted-foreground">
              نتیجه گیاه‌یاب راهنماست، نه وعده قطعی؛ سلامت نهایی گیاه به نور و آبیاری واقعی خانه شما هم بستگی دارد. برای همین در هر پیشنهاد، اولین قدم نگهداری را هم نوشته‌ایم.
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-surface border border-border bg-card p-6 shadow-sm sm:p-9" aria-live="polite">
              {!finished ? (
                <>
                  <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
                    <span>گام {faNum(stepIndex + 1)} از {faNum(STEPS.length)}</span>
                    <span>{step.key === "light" ? "نور" : step.key === "space" ? "فضا" : step.key === "care" ? "رسیدگی" : "خانه"}</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuemin={1}
                    aria-valuemax={STEPS.length}
                    aria-valuenow={stepIndex + 1}
                    aria-label="پیشرفت گیاه‌یاب"
                    className="mt-3 h-2 overflow-hidden rounded-pill bg-brand-100"
                  >
                    <div
                      className="h-full rounded-pill bg-primary transition-[width] duration-200 ease-out"
                      style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
                    />
                  </div>

                  <fieldset className="pt-7">
                    <legend className="font-heading text-2xl font-bold leading-snug">{step.question}</legend>
                    {step.hint ? <p className="pt-2 text-sm leading-7 text-muted-foreground">{step.hint}</p> : null}
                    <div className="grid gap-3 pt-6">
                      {step.options.map((option) => {
                        const selected = answers[step.key] === option.value;
                        return (
                          <label
                            key={option.value}
                            className={cn(
                              "flex cursor-pointer items-center gap-3 rounded-2xl border px-5 py-4 leading-7 transition hover:border-primary focus-within:ring-2 focus-within:ring-ring",
                              selected ? "border-primary bg-brand-50 font-bold" : "border-border bg-background",
                            )}
                          >
                            <input
                              type="radio"
                              name={step.key}
                              value={option.value}
                              checked={selected}
                              onChange={() => choose(option.value)}
                              className="size-5 shrink-0"
                            />
                            {option.label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-8">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={stepIndex === 0}
                      onClick={() => setStepIndex((value) => Math.max(0, value - 1))}
                    >
                      <ArrowRight className="size-4" aria-hidden />
                      گام قبل
                    </Button>
                    <Button type="button" disabled={!answers[step.key]} onClick={next}>
                      {stepIndex === STEPS.length - 1 ? "دیدن پیشنهاد من" : "گام بعد"}
                      <ArrowLeft className="size-4" aria-hidden />
                    </Button>
                  </div>
                </>
              ) : result ? (
                <div>
                  <p className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
                    <Sprout className="size-6" aria-hidden />
                    پیشنهاد گیاه‌یاب برای شما
                  </p>
                  <div className="grid gap-6 pt-5 sm:grid-cols-2">
                    <img
                      src={image(result.imageKey, { width: 900, format: "webp" })}
                      alt={result.alt}
                      width="900"
                      height="675"
                      className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
                    />
                    <div>
                      <h2 className="font-heading text-2xl font-bold leading-snug">{result.title}</h2>
                      <p className="pt-2 leading-8 text-muted-foreground">{result.why}</p>
                    </div>
                  </div>
                  <h3 className="pt-7 font-heading text-lg font-bold">اولین قدم‌های نگهداری</h3>
                  <ul className="grid gap-3 pt-3">
                    {result.care.map((item) => (
                      <li key={item} className="flex gap-3 leading-8">
                        <Check className="mt-2 size-5 shrink-0 text-primary" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
                    <Link to="/shop" className="inline-flex h-control items-center rounded-pill bg-primary px-5 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      دیدن موجودی و قیمت در فروشگاه
                    </Link>
                    <Link to={`/guides/${result.guide}`} className="inline-flex h-control items-center rounded-pill border border-input bg-background px-5 font-bold transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      {result.guideLabel}
                    </Link>
                    <Button type="button" variant="ghost" onClick={restart}>
                      <RotateCcw className="size-4" aria-hidden />
                      شروع دوباره
                    </Button>
                  </div>
                  <p className="pt-4 text-sm leading-7 text-muted-foreground">
                    موجودی و قیمت هر بار از سرور فروشگاه خوانده می‌شود؛ اگر موردی ناموجود بود، نزدیک‌ترین خانواده گیاهی را در دسته‌بندی‌ها ببینید.
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
