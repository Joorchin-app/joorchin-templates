import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sprout } from "lucide-react";
import { SHOP_ROUTES } from "@/api/plugins/ecommerce";
import { Button } from "@/components/ui/button";
import { image } from "@/lib/images";
import { faNum, pluginPath } from "@/lib/nursery-ui";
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

function recommend(answers) {
  const { light, space, care, household } = answers;

  if (space === "garden") {
    return {
      title: "نهال میوه یا زیتون جوان",
      imageKey: "sapling-rows",
      alt: "ردیف نهال‌های جوان در نهالستان فضای باز",
      why: "فضای باز نور و جریان هوای کافی برای نهال‌های چوبی دارد؛ مهم‌ترین انتخاب در این حالت، سازگاری نهال با اقلیم و خاک محل است.",
      care: ["آبیاری عمیق و منظم در سال اول، تا ریشه در خاک جا بیفتد.", "در زمان کاشت، خاک محل را با خاک برگ یا کمپوست سبک کنید.", "نهال را در برابر باد شدید با قیم ملایم نگه دارید."],
      guide: "balcony-garden-basics",
      guideLabel: "راهنمای باغچه کوچک و بالکن",
    };
  }
  if (light === "sunny" || (space === "balcony" && light === "bright")) {
    return {
      title: "سبزی و گل‌های بالکن آفتابی",
      imageKey: "balcony-garden",
      alt: "گلدان‌های سبزی و گل در بالکن آفتابی",
      why: "آفتاب مستقیم برای سبزی‌ها و گل‌های فصل یک امتیاز است، به شرط گلدان بزرگ و آبیاری منظم؛ خاک گلدان کوچک در آفتاب زود خشک می‌شود.",
      care: ["گلدان عمیق با سوراخ زهکش انتخاب کنید؛ برای بالکن گرم حیاتی است.", "بعدازظهرهای داغ، آبیاری عصرگاهی تنش گیاه را کمتر می‌کند.", "ریحان و سبزی‌ها را از بالا بچینید تا بوته پرپشت بماند."],
      guide: "balcony-garden-basics",
      guideLabel: "راهنمای باغچه کوچک بالکن",
    };
  }
  if (light === "low" && care === "minimal") {
    return {
      title: "سانسوریا؛ مقاوم و کم‌توقع",
      imageKey: "monstera-corner",
      alt: "گیاه آپارتمانی سبز در گوشه روشن خانه کنار پنجره",
      why: "سانسوریا با نور کم و آبیاری کم هم کنار می‌آید و برای شروع یا اتاق‌های کم‌نور انتخاب مطمئنی است. در خانه با حیوان خانگی، پیش از خرید بخش ایمنی محصول را بررسی کنید.",
      care: ["فقط وقتی خاک کاملاً خشک شد آبیاری کنید؛ آب زیاد دشمن اصلی آن است.", "هر چند هفته یک بار برگ‌ها را از گرد و غبار پاک کنید.", "گلدان با زهکش و خاک سبک، رشدش را بهتر می‌کند."],
      guide: "watering-basics",
      guideLabel: "راهنمای آبیاری درست",
    };
  }
  if (household === "yes" && light !== "sunny") {
    return {
      title: "گیاه کم‌خطر برای خانه؛ با بررسی محصول",
      imageKey: "monstera-corner",
      alt: "گیاه سبز آپارتمانی در فضای خانه با نور ملایم",
      why: "برای خانه‌های دارای کودک یا حیوان خانگی، انتخاب اول باید گیاهی باشد که در صفحه محصولش ایمنی آن روشن نوشته شده باشد. گیاه‌یاب یک خانواده مناسب پیشنهاد می‌دهد، اما تصمیم نهایی را روی مشخصات همان محصول بگیرید.",
      care: ["گیاه را دور از دسترس مستقیم کودکان و حیوانات بگذارید.", "برگ افتاده روی زمین را سریع جمع کنید.", "هنگام خرید، راهنمای ایمنی درج‌شده در صفحه محصول را بخوانید."],
      guide: "light-for-indoor-plants",
      guideLabel: "راهنمای شناخت نور و جای گیاه",
    };
  }
  if (space === "desk") {
    return {
      title: "گیاه کوچک میز کار و قفسه",
      imageKey: "pots-shelf",
      alt: "گلدان‌های کوچک سرامیکی و سفالی روی قفسه چوبی",
      why: "گلدان کوچک برای میز یعنی نور متوسط رو به زیاد و آبیاری دقیق‌تر؛ خاک کم‌حجم سریع‌تر خشک می‌شود، پس عادت لمس خاک مهم می‌شود.",
      care: ["هر دو تا سه روز خاک را لمس کنید؛ حجم کم خاک یعنی خشکی سریع‌تر.", "هفته‌ای یک بار گلدان را نیم‌چرخ بچرخانید تا یک‌طرفه رشد نکند.", "زیره‌ای کوچک زیر گلدان، خیال میز را از آب اضافه راحت می‌کند."],
      guide: "watering-basics",
      guideLabel: "راهنمای آبیاری بدون غرق کردن گیاه",
    };
  }
  if (care === "often") {
    return {
      title: "مونسترا یا گیاه برگ‌دارِ گوشه روشن",
      imageKey: "monstera-corner",
      alt: "مونسترا بزرگ در گلدان سفالی کنار صندلی در نور روز",
      why: "با نور روشن غیرمستقیم و رسیدگی منظم، گیاه برگ‌دار بزرگ به نقطه کانونی اتاق تبدیل می‌شود و برگ‌های تازه هر سال چشمگیرترند.",
      care: ["نور زیاد غیرمستقیم؛ آفتاب مستقیم برگ‌ها را می‌سوزاند.", "خاک را بین دو آبیاری کمی خشک بگذارید، نه کاملاً خیس.", "برگ‌ها را ماهانه از گرد و غبار پاک کنید تا نفس بکشند."],
      guide: "light-for-indoor-plants",
      guideLabel: "راهنمای نور مناسب گیاهان آپارتمانی",
    };
  }
  return {
    title: "زامیوفولیا؛ انتخاب متعادل برای نور متوسط",
    imageKey: "greenhouse-hero",
    alt: "گیاهان سبز سالم در گلخانه با نور گرم",
    why: "زامیوفولیا برای بیشتر خانه‌ها تعادل خوبی بین نور متوسط، آبیاری کم و ظاهر مرتب است؛ اگر هفته‌ای یک بار وقت دارید، انتخاب آرامی است.",
    care: ["آبیاری کم و با فاصله؛ ذخیره آب در ریشه دارد و پرآبی را دوست ندارد.", "نور متوسط تا روشن غیرمستقیم، رشدش را یکنواخت می‌کند.", "تعویض گلدان را به بهار موکول کنید و فقط یک اندازه بزرگ‌تر بروید."],
    guide: "repotting-step-by-step",
    guideLabel: "راهنمای تعویض گلدان قدم‌به‌قدم",
  };
}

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
                    <a href={pluginPath(SHOP_ROUTES.shopIndex)} className="inline-flex h-control items-center rounded-pill bg-primary px-5 font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      دیدن موجودی و قیمت در فروشگاه
                    </a>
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
