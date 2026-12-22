import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, LoaderCircle, ShieldCheck } from "lucide-react";
import { toLatinDigits } from "@/api/auth";
import { APP_ID, createPayment, listGateways, redirectToPayment } from "@/api/plugins/payments";
import InquiryForm from "@/components/nursery/InquiryForm";
import { ErrorState } from "@/components/nursery/States";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { image } from "@/lib/images";
import { faNum } from "@/lib/nursery-ui";
import { BreadcrumbSeo } from "@/seo/EntitySeo";
import SeoHead from "@/seo/SeoHead";

const WHOLESALE_STEPS = [
  { title: "درخواستتان را می‌فرستید", body: "نوع گیاه، تعداد تقریبی و شهر مقصد را در فرم می‌نویسید؛ هرچه دقیق‌تر، قیمت و زمان‌بندی دقیق‌تری برمی‌گردد." },
  { title: "موجودی و زمان‌بندی بررسی می‌شود", body: "موجودی گلخانه و زمان آماده‌سازی سفارش‌های حجیم بررسی می‌شود تا تعهدی ببندیم که به آن عمل می‌کنیم." },
  { title: "پیش‌فاکتور و هماهنگی تحویل", body: "جمع اقلام، هزینه ارسال و زمان تحویل شفاف اعلام می‌شود؛ پرداخت نهایی از مسیر فروشگاه و تسویه انجام می‌شود." },
  { title: "ارسال گروهی با بسته‌بندی ایمن", body: "سفارش‌های عمده با همان دقتی بسته‌بندی می‌شوند که سفارش‌های تکی؛ گیاهی که جا می‌ماند، خط تولید را متوقف نمی‌کند." },
];

function DepositBox() {
  const [gateways, setGateways] = useState({ loading: Boolean(APP_ID), error: null, rows: [] });
  const [amountToman, setAmountToman] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!APP_ID) return undefined;
    let active = true;
    listGateways()
      .then((data) => {
        if (!active) return;
        const rows = Array.isArray(data) ? data : data?.items || data?.gateways || data?.data || [];
        setGateways({ loading: false, error: null, rows });
      })
      .catch((error) => {
        if (active) setGateways({ loading: false, error, rows: [] });
      });
    return () => {
      active = false;
    };
  }, []);

  const amount = Number(toLatinDigits(amountToman).replace(/[^0-9]/g, ""));
  const amountValid = Number.isFinite(amount) && amount > 0;
  const gatewayReady = !gateways.loading && !gateways.error && gateways.rows.length > 0;

  async function handlePay(event) {
    event.preventDefault();
    setMessage("");
    if (!amountValid) {
      setStatus("error");
      setMessage("مبلغ را به تومان وارد کنید؛ مثلاً مبلغ بیعانه‌ای که برای مشاوره توافق کرده‌اید.");
      return;
    }
    setStatus("pending");
    try {
      const result = await createPayment({
        amount: Math.round(amount * 10),
        description: "پرداخت مبلغ دلخواه مشتری برای رزرو مشاوره خرید عمده جوانه‌زار",
        metadata: { purpose: "consultation-deposit", note: note.trim() || undefined },
      });
      const started = redirectToPayment(result);
      if (!started && result?.checkoutUrl) {
        window.location.assign(result.checkoutUrl);
        return;
      }
      if (!started) {
        setStatus("error");
        setMessage("درگاه بانکی پاسخ قابل استفاده‌ای نداد؛ چند لحظه دیگر دوباره تلاش کنید یا از مسیر تماس هماهنگ کنید.");
        return;
      }
      setStatus("done");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message
          ? error.message
          : "پرداخت انجام نشد. مبلغ واردشده را بررسی کنید و دوباره تلاش کنید.",
      );
    }
  }

  return (
    <div className="rounded-surface border border-border bg-brand-50 p-6 shadow-sm sm:p-8" aria-labelledby="deposit-title">
      <h2 id="deposit-title" className="flex items-center gap-2 font-heading text-2xl font-bold">
        <ShieldCheck className="size-6 text-primary" aria-hidden />
        پرداخت مبلغ دلخواه برای رزرو مشاوره
      </h2>
      <p className="pt-2 leading-8 text-muted-foreground">
        اگر برای مشاوره حضوری یا رزرو سفارش عمده مبلغی توافق کرده‌اید، همان مبلغ را اینجا به تومان وارد کنید و پرداخت را از درگاه انجام دهید. این بخش فقط پرداخت مبلغی است که خودتان وارد می‌کنید و ربطی به قیمت محصولات فروشگاه ندارد.
      </p>

      {!APP_ID ? (
        <p className="pt-5 text-sm leading-7 text-muted-foreground" role="status">
          در حالت پیش‌نمایش، اتصال به درگاه برقرار نیست؛ پرداخت آنلاین پس از انتشار سایت و تنظیم درگاه توسط فروشگاه فعال می‌شود.
        </p>
      ) : gateways.loading ? (
        <p role="status" aria-busy="true" className="pt-5 text-sm text-muted-foreground">در حال بررسی فعال بودن درگاه پرداخت…</p>
      ) : gateways.error ? (
        <div className="pt-5">
          <ErrorState error={gateways.error} />
          <p className="pt-3 text-sm leading-7 text-muted-foreground">تا روشن شدن وضعیت درگاه، پرداخت آنلاین فعال نیست؛ از فرم درخواست بالا برای هماهنگی استفاده کنید.</p>
        </div>
      ) : !gatewayReady ? (
        <p className="pt-5 text-sm leading-7 text-muted-foreground" role="status">
          در حال حاضر درگاه پرداختی از سرور اعلام نشده است؛ پرداخت آنلاین غیرفعال می‌ماند تا صاحب فروشگاه درگاه را تنظیم کند.
        </p>
      ) : (
        <form onSubmit={handlePay} className="grid gap-5 pt-6 sm:grid-cols-2" noValidate>
          <div className="grid gap-1.5">
            <label htmlFor="deposit-amount" className="text-sm font-bold">مبلغ به تومان</label>
            <Input
              id="deposit-amount"
              type="text"
              inputMode="numeric"
              dir="ltr"
              value={amountToman}
              onChange={(event) => setAmountToman(event.target.value)}
              placeholder="مبلغ توافق‌شده را وارد کنید"
              aria-describedby="deposit-amount-hint"
            />
            <p id="deposit-amount-hint" className="text-xs leading-6 text-muted-foreground">
              پرداخت از درگاه با مبلغ ریالی معادل انجام می‌شود؛ رقم نهایی را پیش از پرداخت در صفحه بانک بررسی کنید.
            </p>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="deposit-note" className="text-sm font-bold">توضیح کوتاه (اختیاری)</label>
            <Input
              id="deposit-note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="مثلاً بیعانه مشاوره کافه"
            />
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" size="lg" disabled={status === "pending"}>
              {status === "pending" ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" aria-hidden />
                  در حال اتصال به درگاه…
                </>
              ) : (
                "ادامه به درگاه پرداخت"
              )}
            </Button>
            {amountValid ? (
              <p className="pt-3 text-sm text-muted-foreground" role="status">
                مبلغ واردشده: {faNum(amount)} تومان
              </p>
            ) : null}
            {message ? (
              <p role={status === "error" ? "alert" : "status"} className={`pt-3 leading-8 ${status === "error" ? "text-state-error-ink" : "text-state-success-ink"}`}>
                {message}
              </p>
            ) : null}
          </div>
        </form>
      )}
    </div>
  );
}

export default function Wholesale() {
  return (
    <>
      <SeoHead
        title="همکاران و مشاوره خرید عمده گیاه | جوانه‌زار"
        description="مشاوره انتخاب گیاه برای کافه، فروشگاه و دفتر کار و خرید عمده نهال و گیاه از جوانه‌زار؛ درخواستتان را با پیامک بفرستید."
        ogImage={image("wholesale-trays", { width: 1200, format: "webp" })}
      />
      <BreadcrumbSeo trail={[{ name: "خانه", url: "/" }, { name: "همکاران و مشاوره" }]} />

      <section className="container-max grid items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h1 className="font-heading text-4xl font-bold leading-[1.35] sm:text-5xl">
            گیاه برای فضایی که کار می‌کند، انتخابش فرق دارد
          </h1>
          <p className="pt-5 text-lg leading-9 text-muted-foreground">
            کافه پرنور، دفتر کم‌نور، ویترین فروشگاه یا باغچه یک مجموعه؛ انتخاب گیاه عمده باید با نور واقعی، رفت‌وآمد آدم‌ها و کسی که قرار است رسیدگی کند جور باشد. در این صفحه درخواستتان را ثبت کنید تا دقیق راهنمایی‌تان کنیم.
          </p>
          <ul className="grid gap-3 pt-6 leading-8">
            <li>تعداد تقریبی و شهر تحویل را بنویسید؛ پاسخ بر اساس موجودی واقعی گلخانه است.</li>
            <li>برای فضاهای کاری، شرایط نور و آبیاری موجود را توضیح دهید تا گیاه بادوام پیشنهاد شود.</li>
            <li>قیمت نهایی محصولات همیشه از فروشگاه خوانده می‌شود؛ اینجا برای مشاوره و هماهنگی است.</li>
          </ul>
        </div>
        <img
          src={image("consultation-corner", { width: 1400, format: "webp" })}
          alt="گوشه مشاوره نهالستان با میز چوبی، نمونه خاک، گلدان‌های کوچک و قفسه گیاهان"
          width="1400"
          height="1050"
          className="nur-arch aspect-[4/3] w-full object-cover shadow-md lg:aspect-[4/5]"
        />
      </section>

      <section aria-labelledby="wholesale-steps-title" className="border-y border-border bg-card">
        <div className="container-max px-4 py-14 sm:px-6 lg:px-8">
          <h2 id="wholesale-steps-title" className="font-heading text-3xl font-bold">مسیر خرید عمده، در {faNum(4)} گام روشن</h2>
          <ol className="grid gap-5 pt-9 md:grid-cols-2 xl:grid-cols-4">
            {WHOLESALE_STEPS.map((step, i) => (
              <li key={step.title} className="rounded-surface border border-border bg-background p-6">
                <span className="grid size-10 place-items-center rounded-full bg-brand-100 font-heading text-lg font-bold text-brand-900" aria-hidden>{faNum(i + 1)}</span>
                <h3 className="pt-4 font-heading text-lg font-bold">{step.title}</h3>
                <p className="pt-2 text-sm leading-8 text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="wholesale-form-title" className="container-max px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <InquiryForm
              heading="درخواست مشاوره یا خرید عمده"
              intro="فرم را تکمیل کنید؛ درخواست با پیامک به شماره ثبت‌شده فروشگاه می‌رسد و همکاران ما پیگیری می‌کنند. برای سرعت پاسخ، نوع فضا و شهر تحویل را حتماً بنویسید."
              subjectOptions={["خرید عمده برای کسب‌وکار", "مشاوره انتخاب گیاه برای فضای کاری", "مشاوره خانگی و انتخاب گیاه", "پرسش درباره موجودی یک گیاه مشخص"]}
              defaultSubject="خرید عمده برای کسب‌وکار"
              submitLabel="ارسال درخواست عمده با پیامک"
            />
          </div>
          <div className="grid gap-6 lg:col-span-2">
            <img
              src={image("wholesale-trays", { width: 1100, format: "webp" })}
              alt="سینی‌های نهال و گلدان‌های کوچک آماده تحویل عمده در گلخانه"
              width="1100"
              height="800"
              loading="lazy"
              className="aspect-[16/10] w-full rounded-surface border border-border object-cover shadow-sm"
            />
            <div className="rounded-surface border border-border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold">قبل از ثبت عمده، این‌ها را آماده کنید</h2>
              <ul className="grid gap-2.5 pt-4 text-sm leading-8 text-muted-foreground">
                <li>عکس یا توضیح نور محل؛ پنجره کدام سمت است و چند ساعت آفتاب می‌گیرد؟</li>
                <li>تعداد و اندازه تقریبی گلدان‌ها؛ کوچک، متوسط یا بزرگ؟</li>
                <li>شهر تحویل و بازه زمانی مدنظر، مخصوصاً برای رویداد یا افتتاحیه.</li>
              </ul>
              <Link to="/delivery" className="mt-5 inline-flex items-center gap-2 font-bold text-primary underline-offset-4 hover:underline">
                روش‌های ارسال و تحویل را ببینید
                <ArrowLeft className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-10">
          <DepositBox />
        </div>
      </section>
    </>
  );
}
