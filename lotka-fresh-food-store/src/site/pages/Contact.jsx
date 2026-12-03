import { Link } from "@/site/lib/router";
import { Camera, Clock, MapPin, Phone, Send, ShieldCheck, Store } from "lucide-react";
import ContactForm from "@/site/components/ContactForm";
import PageHero from "@/site/components/PageHero";
import { faNum } from "@/site/lib/format";
const INFO = [
  { i: MapPin, t: "\u0646\u0634\u0627\u0646\u06CC \u0641\u0631\u0648\u0634\u06AF\u0627\u0647", d: "\u0644\u0627\u0647\u06CC\u062C\u0627\u0646\u060C \u062E\u06CC\u0627\u0628\u0627\u0646 \u0637\u0627\u0647\u0631\u062E\u0627\u0646\u06CC\u060C \u0631\u0648\u0628\u0647\u200C\u0631\u0648\u06CC \u067E\u0627\u0631\u06A9\u060C \u067E\u0644\u0627\u06A9 \u06F1\u06F4" },
  { i: Phone, t: "\u062A\u0644\u0641\u0646", d: "\u06F0\u06F1\u06F3 \u06F4\u06F2\u06F2\u06F2 \u06F0\u06F0\u06F0\u06F0 \u2014 \u0633\u0641\u0627\u0631\u0634 \u062A\u0644\u0641\u0646\u06CC \u0627\u0632 \u06F8 \u0635\u0628\u062D" },
  { i: Clock, t: "\u0633\u0627\u0639\u0627\u062A \u06A9\u0627\u0631\u06CC", d: "\u0647\u0631 \u0631\u0648\u0632 \u06F8 \u0635\u0628\u062D \u062A\u0627 \u06F1\u06F0 \u0634\u0628 (\u062C\u0645\u0639\u0647 \u062A\u0627 \u06F1\u06F1 \u0634\u0628)" },
  { i: Store, t: "\u062A\u062D\u0648\u06CC\u0644 \u062D\u0636\u0648\u0631\u06CC", d: "\u0628\u062F\u0648\u0646 \u0646\u0648\u0628\u062A\u060C \u0647\u0645\u0631\u0627\u0647 \u062F\u0627\u0634\u062A\u0646 \u0634\u0645\u0627\u0631\u0647\u0654 \u0633\u0641\u0627\u0631\u0634" }
];
function ContactPage() {
  return <div className="mx-auto max-w-[1400px] px-4 py-12">
      <PageHero
    tone="fire"
    eyebrow="در تماس باشیم"
    title={<>
            تماس با <span className="outline-kraft">لوتکا</span>
          </>}
    lead="برای سفارش عمدهٔ رستوران، پیگیری سفارش یا هر پیشنهادی که دارید، فرم زیر را پر کنید یا مستقیم زنگ بزنید."
  />

      <div className="h-6" />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-3">
          {INFO.map(({ i: Icon, t, d }) => <div key={t} className="card-counter flex gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center border border-pine bg-kraft-2 text-pine">
                <Icon size={19} />
              </span>
              <span>
                <span className="block font-bold text-pine">{t}</span>
                <span className="mt-1 block text-[0.85rem] leading-7 text-ink/70">{d}</span>
              </span>
            </div>)}

          <div className="paper-grain border-2 border-pine bg-pine p-5 text-kraft">
            <h2 className="flex items-center gap-2 text-2xl text-white">
              <ShieldCheck size={20} className="text-persimmon" />
              اعتماد و اطمینان
            </h2>
            <ul className="mt-3 space-y-2 text-[0.84rem] text-kraft/80">
              <li>نماد اعتماد الکترونیکی از اتحادیهٔ کسب‌وکارهای مجازی</li>
              <li>شناسهٔ مالیاتی {faNum(411387654321)} — فاکتور رسمی برای سازمان‌ها</li>
              <li>بازگشت کالا در صورت نگهداری درست و رعایت زنجیرهٔ سرد</li>
              <li>بیش از {faNum(1240)} سفارش تحویل‌شده در شش ماه گذشته</li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a href="https://instagram.com" className="btn btn-ghost !border-kraft/50 !text-kraft hover:!bg-kraft hover:!text-pine">
                <Camera size={15} />
                اینستاگرام
              </a>
              <a href="https://t.me" className="btn btn-ghost !border-kraft/50 !text-kraft hover:!bg-kraft hover:!text-pine">
                <Send size={15} />
                تلگرام
              </a>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
          <p className="mt-4 text-[0.8rem] leading-7 text-ink/60">
            برای سفارش‌های فوری، بهتر است تماس بگیرید. درخواست‌های B2B همان روز
            بررسی و پیش‌فاکتور ارسال می‌شود —{" "}
            <Link href="/services#b2b" className="font-bold text-pine underline">
              جزئیات حساب رستوران‌ها
            </Link>
            .
          </p>
        </div>
      </div>
    </div>;
}
export {
  ContactPage as default
};
