import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">خطای ۴۰۴</p>
      <h1 className="display mt-4 text-4xl text-white sm:text-6xl">این قطعه روی این قفسه نیست</h1>
      <p className="mt-4 max-w-md text-sm leading-loose text-zinc-400">
        صفحه‌ای که خواستید در کاتالوگ نیست. ممکن است با نسخه‌ی جدیدتر جایگزین شده باشد — جست‌وجو را
        امتحان کنید یا به ما بگویید چه می‌خواستید تا جایگزین را پیدا کنیم.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/catalog" className="btn-primary px-7 py-4">
          مرور کاتالوگ
        </Link>
        <Link href="/garage" className="btn-dark px-7 py-4">
          🚗 قطعه‌ی خودروی خود را پیدا کنید
        </Link>
        <Link href="/support" className="btn-ghost px-7 py-4">
          پرسش از تیم ما
        </Link>
      </div>
    </div>
  );
}
