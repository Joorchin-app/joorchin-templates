import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ArrowLeft, Check } from "lucide-react";
import { faqs, navLinks } from "@/site/lib/catalog";
import { submitLead, subscribe as sendSubscribe } from "@/site/lib/api";
function Closing() {
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [mail, setMail] = useState("");
  const [mailState, setMailState] = useState("");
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
        project: String(fd.get("project") ?? ""),
        message: String(fd.get("message") ?? "")
      });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "\u0645\u0634\u06A9\u0644\u06CC \u067E\u06CC\u0634 \u0622\u0645\u062F");
    } finally {
      setBusy(false);
    }
  }
  async function subscribe(e) {
    e.preventDefault();
    setMailState("");
    try {
      await sendSubscribe(mail);
      setMailState("ok");
      setMail("");
    } catch {
      setMailState("err");
    }
  }
  return <>
      {
    /* FAQ */
  }
      <section id="faq" className="scroll-mt-20 border-b border-ink/20">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr] xl:ps-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow text-crema">۰۶ — پرسش‌ها</p>
            <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.3] font-black">
              پیش از پرسیدن.
            </h2>
            <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.9] text-ink/70">
              هنوز مرددید؟ جشن برشته‌کاری شنبه‌ها در کارخانه برای همه باز است —
              سؤال‌ها و دفترچه‌تان را بیاورید.
            </p>
            <a
    href="#contact"
    className="mt-6 inline-flex items-center gap-2 border border-ink/30 px-5 py-3 text-[12px] font-medium transition hover:bg-ink hover:text-paper"
  >
              با کیان حرف بزنید <ArrowLeft size={13} />
            </a>
          </div>

          <div className="border-t border-ink/20">
            {faqs.map((f, i) => {
    const on = openFaq === i;
    return <div key={f.q} className="border-b border-ink/20">
                  <button
      onClick={() => setOpenFaq(on ? null : i)}
      aria-expanded={on}
      className="flex w-full items-start justify-between gap-6 py-5 text-start transition hover:text-crema"
    >
                    <span className="flex gap-4">
                      <span className="num mt-1.5 font-mono text-[10px] text-ink/40">
                        {["\u06F0\u06F1", "\u06F0\u06F2", "\u06F0\u06F3", "\u06F0\u06F4", "\u06F0\u06F5"][i]}
                      </span>
                      <span className="font-display text-[20px] leading-[1.6] font-bold md:text-[23px]">
                        {f.q}
                      </span>
                    </span>
                    <span className="mt-2.5 shrink-0">
                      {on ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
                        <p className="max-w-[64ch] pb-6 ps-8 text-[15px] leading-[1.95] text-ink/72">
                          {f.a}
                        </p>
                      </motion.div>}
                  </AnimatePresence>
                </div>;
  })}
          </div>
        </div>
      </section>

      {
    /* Contact */
  }
      <section id="contact" className="scroll-mt-20 bg-roast text-paper">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2 xl:ps-14">
          <div>
            <p className="eyebrow text-crema-soft">۰۷ — تماس</p>
            <h2 className="mt-4 max-w-[14ch] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.3] font-black">
              پیام بدهید، یا بگویید{" "}
              <span className="nastaliq inline-block text-crema-soft">افتتاح</span>.
            </h2>

            <dl className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
    ["\u06A9\u0627\u0631\u062E\u0627\u0646\u0647", "\u06CC\u0648\u0646\u06CC\u062A \u06F4\u060C \u062D\u06CC\u0627\u0637 \u06A9\u0648\u0631\u0647\n\u0647\u06A9\u0646\u06CC \u0648\u06CC\u06A9\u060C \u0644\u0646\u062F\u0646 E9"],
    ["\u0634\u0648\u0631\u0648\u0645", "\u062E\u06CC\u0627\u0628\u0627\u0646 \u0628\u0631\u0645\u0648\u0646\u062F\u0632\u06CC \u06F1\u06F1\u06F2\n\u0644\u0646\u062F\u0646 SE1"],
    ["\u0633\u0627\u0639\u0627\u062A \u06A9\u0627\u0631\u06CC", "\u062F\u0648\u0634\u0646\u0628\u0647 \u062A\u0627 \u062C\u0645\u0639\u0647 \u06F0\u06F7:\u06F0\u06F0 \u062A\u0627 \u06F1\u06F7:\u06F0\u06F0\n\u062C\u0634\u0646 \u0628\u0631\u0634\u062A\u0647\u200C\u06A9\u0627\u0631\u06CC \u0634\u0646\u0628\u0647 \u06F1\u06F0 \u062A\u0627 \u06F1\u06F3"],
    ["\u062A\u0645\u0627\u0633 \u0645\u0633\u062A\u0642\u06CC\u0645", "+44 20 7946 0421\nkian@coffeewithkian.com"]
  ].map(([k, v]) => <div key={k} className="rule-light pt-4">
                  <dt className="text-[11.5px] font-medium text-crema-soft">
                    {k}
                  </dt>
                  <dd
    className={`mt-2 text-[14.5px] leading-[1.9] whitespace-pre-line text-paper/85 ${k === "\u062A\u0645\u0627\u0633 \u0645\u0633\u062A\u0642\u06CC\u0645" ? "font-mono" : ""}`}
  >
                    {v}
                  </dd>
                </div>)}
            </dl>

            {
    /* newsletter */
  }
            <form
    onSubmit={subscribe}
    className="mt-10 flex max-w-[440px] items-center border-b border-paper/40"
  >
              <input
    type="email"
    required
    value={mail}
    onChange={(e) => setMail(e.target.value)}
    placeholder="ایمیل برای فهرست برشته"
    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-paper outline-none placeholder:text-paper/45"
  />
              <button className="px-2 py-3 text-[12px] font-medium text-crema-soft transition hover:text-paper">
                عضویت
              </button>
            </form>
            <p className="mt-2 text-[11.5px] font-medium">
              {mailState === "ok" && <span className="text-crema-soft">
                  ✓ در فهرست برشته ثبت شدید — نخستین ایمیل جمعه.
                </span>}
              {mailState === "err" && <span className="text-crema">
                  ✗ آن ایمیل ارسال نشد، دوباره تلاش کنید.
                </span>}
              {mailState === "" && <span className="text-paper/45">
                  ماهی یک ایمیل. تاریخ برشته، جشن‌ها، بی‌سروصدا.
                </span>}
            </p>
          </div>

          <div className="border border-paper/25 bg-roast-2/60 p-6 md:p-9">
            {sent ? <div className="flex min-h-[440px] flex-col items-start justify-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-crema text-paper">
                  <Check size={24} />
                </div>
                <h3 className="mt-6 font-display text-[34px] leading-tight font-black">
                  پیامتان رسید.
                </h3>
                <p className="mt-3 max-w-[40ch] text-[15px] leading-[1.9] text-paper/75">
                  کیان یا مارتا ظرف یک روز کاری به همه درخواست‌ها پاسخ می‌دهند.
                  اگر فوری است، با کارخانه تماس بگیرید:
                </p>
                <p dir="ltr" className="mt-4 font-mono text-sm text-crema-soft">
                  +44 20 7946 0421
                </p>
                <button
    onClick={() => setSent(false)}
    className="mt-6 border border-paper/40 px-5 py-3 text-[12px] font-medium transition hover:bg-paper hover:text-ink"
  >
                  پیام دیگری بفرستید
                </button>
              </div> : <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <CField label="نام" name="name" required />
                  <CField label="ایمیل" name="email" type="email" required />
                  <CField label="تلفن" name="phone" />
                  <div>
                    <label htmlFor="project" className="eyebrow text-paper/55">
                      موضوع پیام
                    </label>
                    <select
    id="project"
    name="project"
    defaultValue="راه‌اندازی کافه"
    className="mt-2 w-full border-b border-paper/35 bg-transparent py-2 text-sm text-paper outline-none transition focus:border-crema-soft"
  >
                      {[
    "\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u06A9\u0627\u0641\u0647",
    "\u062F\u0633\u062A\u06AF\u0627\u0647 \u0627\u0633\u067E\u0631\u0633\u0648",
    "\u0642\u0647\u0648\u0647 \u0639\u0645\u062F\u0647",
    "\u062A\u062C\u0647\u06CC\u0632\u0627\u062A \u062E\u0627\u0646\u06AF\u06CC",
    "\u0627\u0634\u062A\u0631\u0627\u06A9",
    "\u0645\u0648\u0636\u0648\u0639 \u062F\u06CC\u06AF\u0631"
  ].map((o) => <option key={o} className="bg-roast text-paper">
                          {o}
                        </option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="cmsg" className="eyebrow text-paper/55">
                    جزئیات
                  </label>
                  <textarea
    id="cmsg"
    name="message"
    rows={5}
    placeholder="آدرس سایت، تاریخ افتتاح، دستگاه موردنظر…"
    className="mt-2 w-full resize-none border border-paper/30 bg-transparent px-3 py-2.5 text-sm text-paper outline-none transition placeholder:text-paper/40 focus:border-crema-soft"
  />
                </div>
                {error && <p className="border border-crema/50 bg-crema/15 px-3 py-2 text-sm text-crema-soft">
                    {error}
                  </p>}
                <button
    disabled={busy}
    className="flex w-full items-center justify-center gap-2 bg-crema px-6 py-4 text-[12.5px] font-medium text-paper transition hover:bg-paper hover:text-ink disabled:opacity-50"
  >
                  {busy ? "\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644\u2026" : "\u0627\u0631\u0633\u0627\u0644 \u067E\u06CC\u0627\u0645"}
                  <ArrowLeft size={14} />
                </button>
              </form>}
          </div>
        </div>

        <Footer />
      </section>
    </>;
}
function CField({
  label,
  name,
  type = "text",
  required
}) {
  return <div>
      <label htmlFor={name} className="eyebrow text-paper/55">
        {label}
      </label>
      <input
    id={name}
    name={name}
    type={type}
    required={required}
    className="mt-2 w-full border-b border-paper/35 bg-transparent py-2 text-sm text-paper outline-none transition focus:border-crema-soft"
  />
    </div>;
}
function Footer() {
  return <footer className="border-t border-paper/25">
      <div className="mx-auto max-w-[1600px] px-5 pt-12 md:px-8 xl:ps-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <p className="text-[11.5px] font-medium text-crema-soft">
              فروشگاه
            </p>
            <ul className="mt-3 space-y-2 text-[14px] text-paper/75">
              {["\u062F\u0627\u0646\u0647 \u0642\u0647\u0648\u0647", "\u062F\u0633\u062A\u06AF\u0627\u0647 \u0627\u0633\u067E\u0631\u0633\u0648", "\u0622\u0633\u06CC\u0627\u0628", "\u0627\u0634\u062A\u0631\u0627\u06A9"].map((t) => <li key={t}>
                  <a href="#beans" className="transition hover:text-crema-soft">
                    {t}
                  </a>
                </li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11.5px] font-medium text-crema-soft">استودیو</p>
            <ul className="mt-3 space-y-2 text-[14px] text-paper/75">
              {[
    "\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u06A9\u0627\u0641\u0647",
    "\u0628\u0633\u062A\u0647 \u0637\u0631\u0627\u062D\u06CC",
    "\u0622\u0645\u0648\u0632\u0634 \u0628\u0627\u0631\u06CC\u0633\u062A\u0627",
    "\u0639\u0645\u062F\u0647\u200C\u0641\u0631\u0648\u0634\u06CC"
  ].map((t) => <li key={t}>
                  <a href="#bootstrap" className="transition hover:text-crema-soft">
                    {t}
                  </a>
                </li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11.5px] font-medium text-crema-soft">فهرست</p>
            <ul className="mt-3 space-y-2 text-[14px] text-paper/75">
              {navLinks.map((l) => <li key={l.href}>
                  <a href={l.href} className="transition hover:text-crema-soft">
                    <span className="num me-2 font-mono text-[10px] text-paper/40">
                      {l.n}
                    </span>
                    {l.label}
                  </a>
                </li>)}
            </ul>
          </div>
          <div>
            <p className="text-[11.5px] font-medium text-crema-soft">شبکه‌ها</p>
            <ul className="mt-3 space-y-2 text-[14px] text-paper/75">
              {["\u0627\u06CC\u0646\u0633\u062A\u0627\u06AF\u0631\u0627\u0645", "\u0644\u06CC\u0646\u06A9\u062F\u06CC\u0646", "\u062F\u0641\u062A\u0631\u0686\u0647", "\u0628\u0627\u0634\u06AF\u0627\u0647 \u0686\u0634\u0627\u06CC\u06CC"].map((t) => <li key={t}>
                  <a href="#contact" className="transition hover:text-crema-soft">
                    {t}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>

        <p className="mt-14 -mb-2 font-display text-[clamp(2.4rem,10vw,9rem)] leading-[1.25] font-black text-paper/90 select-none">
          قهوه با <span className="nastaliq text-crema-soft">کیان</span>
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-paper/20 py-6 text-[11px] text-paper/45 md:flex-row md:items-center md:justify-between">
          <span>© {(/* @__PURE__ */ new Date()).getFullYear()} Coffee with Kian Ltd · Reg. 09421187</span>
          <span>برشته‌شده در لندن · ارسال به سراسر جهان</span>
          <span>شرایط · حریم خصوصی · بازگشت کالا</span>
        </div>
      </div>
    </footer>;
}
export {
  Closing
};
