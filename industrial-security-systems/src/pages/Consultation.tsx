import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BadgeCheck, Building2, CalendarClock, CheckCircle2, Clock, Mail, MapPin, MessageSquare, Phone, ShieldCheck, Truck } from "lucide-react";
import { cn } from "@/utils/cn";
import { isPersianPhone, toFa } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { IMG, STATS } from "@/data/catalog";
import { FAQS } from "@/data/editorial";
import { FaqItem } from "./Packages";
import { CounterStat, Img, MaskedHeading, PageHero, Reveal, SectionKicker } from "@/components/ui";
import UkSelect from "@/components/UkSelect";
import { useShop } from "@/store/shop";

const PROJECT_TYPES = ["مسکونی / ویلا", "مغازه / تجاری", "شرکت / اداری", "کارخانه / سوله", "مدرسه / دانشگاه", "پارکینگ و مجتمع"];
const TIMES = ["صبح (۹ تا ۱۲)", "ظهر (۱۲ تا ۱۵)", "عصر (۱۵ تا ۱۸)", "هر زمان"];
const CITIES = ["تهران", "کرج", "اصفهان", "شیراز", "مشهد", "تبریز", "اهواز", "قم", "رشت", "یزد", "کرمان", "بندرعباس"];
const CITY_OPTIONS = CITIES.map((c) => ({ value: c, label: c }));
const PROJECT_TYPE_OPTIONS = PROJECT_TYPES.map((t) => ({ value: t, label: t }));

export default function Consultation() {
  const navigate = useNavigate();
  const { pushToast } = useShop();
  const [form, setForm] = useState({ name: "", phone: "", email: "", type: PROJECT_TYPES[0], city: "تهران", area: "", time: TIMES[0], msg: "", agree: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [reference, setReference] = useState("");

  const set = (k: keyof typeof form, v: string | boolean) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next.name = "نام را کامل وارد کنید.";
    if (!isPersianPhone(form.phone)) next.phone = "شماره تماس باید ۱۱ رقم و با ۰۹ شروع شود.";
    if (form.email && !form.email.includes("@")) next.email = "ایمیل معتبر نیست.";
    if (!form.agree) next.agree = "برای تماس با شما به تایید نیاز است.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      pushToast("لطفاً خطاهای فرم را برطرف کنید.", "warn");
      return;
    }
    setState("sending");
    window.setTimeout(() => {
      setReference(`IS-${new Date().getFullYear()}-${toFa(Math.floor(1000 + Math.random() * 8999))}`);
      setState("done");
      pushToast(`درخواست «${form.name}» ثبت شد. کارشناس بازدید در بازه ${form.time} تماس می‌گیرد.`, "success");
    }, 1100);
  }

  return (
    <>
      <PageHero
        index="08"
        kicker="Free expert consultation"
        title={["مشاوره تخصصی و", <span key="y" className="text-brand-yellow">بازدید رایگان از محل</span>]}
        lead="یک تماس ۱۵ دقیقه‌ای می‌تواند میلیون‌ها تومان هزینه اضافی را از پروژه شما حذف کند. مشخصات فضا را بگویید تا ترکیب تجهیزات، تعداد دوربین و برآورد دقیق را دریافت کنید."
        bullets={[
          { k: "CALLBACK", v: "< ۱۵ دقیقه" },
          { k: "SURVEY", v: "رایگان" },
          { k: "COVERAGE", v: "۳۱ شهر" },
          { k: "QUOTE", v: "مکتوب" },
        ]}
        image={IMG.controlTeam}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* ---------------------------- form ---------------------------- */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-industrial sm:p-8">
              <SectionKicker>فرم درخواست مشاوره</SectionKicker>
              <MaskedHeading lines={["پروژه خود را تعریف کنید"]} className="mt-2 text-2xl font-black text-brand-graphite" />

              {state === "done" ? (
                <div className="mt-8 rounded-2xl border border-brand-yellow bg-brand-yellow/10 p-8 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-graphite text-brand-yellow">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 text-lg font-black text-brand-graphite">درخواست شما ثبت شد</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-brand-steel">
                    کد پیگیری <strong className="font-mono text-brand-graphite" dir="ltr">{reference}</strong> — کارشناس بازدید
                    در بازه «{form.time}» با {form.phone} تماس می‌گیرد و پس از بررسی، برآورد مکتوب ارسال می‌شود.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button onClick={() => navigate(ROUTES.packages)} className="rounded-xl bg-brand-graphite px-5 py-3 text-sm font-bold text-brand-yellow transition hover:bg-brand-surface">
                      مرور پکیج‌ها حین انتظار
                    </button>
                    <button onClick={() => setState("idle")} className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-brand-graphite transition hover:border-brand-yellow">
                      ثبت درخواست جدید
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="نام و نام خانوادگی" error={errors.name}>
                    <input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="مثلاً مریم احمدی" className={inputCls} />
                  </Field>
                  <Field label="شماره تماس" error={errors.phone}>
                    <input value={form.phone} onChange={(e) => set("phone", e.target.value)} dir="ltr" placeholder="0912 345 6789" className={inputCls} />
                  </Field>
                  <Field label="ایمیل (اختیاری)" error={errors.email}>
                    <input value={form.email} onChange={(e) => set("email", e.target.value)} dir="ltr" placeholder="you@company.ir" className={inputCls} />
                  </Field>
                  <Field label="شهر پروژه" as="div">
                    <UkSelect
                      tone="light"
                      value={form.city}
                      onChange={(v) => set("city", v)}
                      options={CITY_OPTIONS}
                      ariaLabel="شهر پروژه"
                      icon={<MapPin className="h-4 w-4" />}
                      triggerClassName="min-h-[46px] px-4 py-3 sm:min-h-[46px]"
                    />
                  </Field>
                  <Field label="نوع پروژه" as="div">
                    <UkSelect
                      tone="light"
                      value={form.type}
                      onChange={(v) => set("type", v)}
                      options={PROJECT_TYPE_OPTIONS}
                      ariaLabel="نوع پروژه"
                      icon={<Building2 className="h-4 w-4" />}
                      triggerClassName="min-h-[46px] px-4 py-3 sm:min-h-[46px]"
                    />
                  </Field>
                  <Field label="متراژ تقریبی (مترمربع)">
                    <input type="number" min={10} value={form.area} onChange={(e) => set("area", e.target.value)} placeholder="۲۵۰" className={inputCls} />
                  </Field>
                  <Field label="زمان مناسب برای تماس" as="div" className="sm:col-span-2">
                    <div className="flex flex-wrap gap-2">
                      {TIMES.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => set("time", t)}
                          className={cn(
                            "rounded-xl border px-3.5 py-2 text-xs font-bold transition",
                            form.time === t ? "border-brand-yellow bg-brand-yellow/15 text-brand-graphite" : "border-gray-200 text-brand-steel hover:border-brand-steel/60",
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label="توضیح کوتاه محیط و نیاز شما" className="sm:col-span-2">
                    <textarea
                      value={form.msg}
                      onChange={(e) => set("msg", e.target.value)}
                      rows={4}
                      placeholder="مثلاً: مغازه ۸۰ متری با دو درب ورودی؛ نیاز به تصویر صندوق و دید در شب رنگی."
                      className={cn(inputCls, "resize-none")}
                    />
                  </Field>

                  <label className="flex items-start gap-2.5 text-xs text-brand-steel sm:col-span-2">
                    <input type="checkbox" checked={form.agree} onChange={(e) => set("agree", e.target.checked)} className="mt-0.5 h-4 w-4 accent-brand-yellow" />
                    موافقم کارشناسان ایمن صنعت با من تماس بگیرند و اطلاعات پروژه را برای برآورد استفاده کنند.
                    {errors.agree && <span className="text-red-500">{errors.agree}</span>}
                  </label>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow py-3.5 text-sm font-extrabold text-brand-graphite shadow-yellow-glow transition hover:bg-brand-yellow-hover disabled:opacity-70"
                    >
                      {state === "sending" ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-graphite/40 border-t-brand-graphite" /> در حال ثبت…
                        </>
                      ) : (
                        <>
                          <Phone className="h-4 w-4" /> ثبت درخواست تماس کارشناس
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-[11px] text-brand-steel">بدون هزینه و بدون تعهد خرید — پاسخگویی ۲۴/۷</p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* ---------------------------- info ---------------------------- */}
          <Reveal delay={120} className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-brand-graphite p-6 text-white">
              <h3 className="text-sm font-black text-brand-yellow">تماس مستقیم با میز فنی</h3>
              <ul className="mt-4 space-y-3.5 text-sm">
                {[
                  { icon: Phone, k: "تلفن ثابت", v: "۰۲۱-۸۸۸۸۸۸۸۸", href: "tel:02188888888" },
                  { icon: MessageSquare, k: "واتساپ فنی", v: "۰۹۱۲-۰۰۰-۴۴۵۵", href: "https://wa.me/989120004455" },
                  { icon: Mail, k: "ایمیل سفارشات", v: "sales@imensanat.ir", href: "mailto:sales@imensanat.ir" },
                  { icon: MapPin, k: "نشانی", v: "تهران، خیابان جمهوری، مجتمع تجهیزات امنیتی، واحد ۴۰۲" },
                ].map(({ icon: Icon, k, v, href }) => (
                  <li key={k}>
                    {href ? (
                      <a href={href} className="flex items-center gap-3 transition hover:text-brand-yellow" dir={k === "نشانی" ? "rtl" : "auto"}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-surface text-brand-yellow">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-[11px] text-brand-steel">{k}</span>
                          <span className="font-bold">{v}</span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-surface text-brand-yellow">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block text-[11px] text-brand-steel">{k}</span>
                          <span className="text-xs leading-6 font-bold sm:text-sm">{v}</span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-gray-300">
                <Clock className="h-4 w-4 text-brand-yellow" /> شنبه تا پنجشنبه ۸:۳۰ تا ۲۰ — پشتیبانی اضطراری ۲۴ ساعته
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: ShieldCheck, t: "گارانتی تعویض", d: "۳۶ ماه روی تجهیزات" },
                { icon: Truck, t: "ارسال بیمه‌شده", d: "سراسر کشور ۲۴–۷۲ ساعت" },
                { icon: CalendarClock, t: "بازدید سریع", d: "همان روز در تهران" },
                { icon: BadgeCheck, t: "فاکتور رسمی", d: "مناسب شرکت‌ها و مناقصه" },
              ].map(({ icon: Icon, t, d }) => (
                <div key={t} className="rounded-2xl border border-gray-200 bg-brand-light p-4 transition hover:border-brand-yellow">
                  <Icon className="h-5 w-5 text-brand-graphite" />
                  <div className="mt-3 text-sm font-bold text-brand-graphite">{t}</div>
                  <div className="mt-1 text-[11px] leading-5 text-brand-steel">{d}</div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="relative h-40">
                <Img src={IMG.office} alt="محل حضور ایمن صنعت" fallbackText="OFFICE" className="ken-burns h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite/80 to-transparent" />
                <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between text-[11px] text-white">
                  <span>دفتر مرکزی تهران</span>
                  <span className="font-mono text-brand-yellow" dir="ltr">35.70°N / 51.42°E</span>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-x-reverse divide-gray-100 text-center">
                {STATS.slice(0, 3).map((s) => (
                  <div key={s.label} className="p-3">
                    <CounterStat value={s.value} suffix={s.suffix} className="text-base font-black text-brand-graphite" />
                    <div className="mt-1 text-[10px] leading-4 text-brand-steel">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------- faq ------------------------------- */}
      <section id="faq" className="scroll-mt-32 bg-brand-light py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <SectionKicker>سوالات متداول</SectionKicker>
            <MaskedHeading lines={["پاسخ پرتکرارترین پرسش‌ها"]} className="mt-2 text-2xl font-black text-brand-graphite sm:text-3xl" />
          </Reveal>
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <FaqItem key={f.q} index={i} q={f.q} a={f.a} onAsk={(m) => pushToast(m, "info")} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full rounded-xl border border-gray-200 bg-brand-light px-4 py-3 text-sm text-brand-graphite transition placeholder:text-brand-steel/70 focus:border-brand-yellow focus:bg-white focus:outline-none";

function Field({
  label,
  error,
  children,
  className,
  as: Tag = "label",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
  as?: "label" | "div";
}) {
  return (
    <Tag className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-bold text-brand-graphite">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] font-bold text-red-500">{error}</span>}
    </Tag>
  );
}
