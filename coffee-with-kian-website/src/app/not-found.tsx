import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow text-crema">۴۰۴ — این صفحه برشته نشده</p>
      <h1 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,7vw,5rem)] leading-[1.3] font-black">
        چیزی اینجا نیست، جز یک فنجان خالی.
      </h1>
      <p className="mt-5 max-w-[46ch] text-[15.5px] leading-[1.9] text-ink/70">
        به نظر می‌رسد آدرس را اشتباه آمدید. به پیشخوان برگردید و قهوه این هفته
        را ببینید.
      </p>
      <Link
        href="/"
        className="mt-8 bg-ink px-7 py-4 text-[12px] font-medium text-paper transition hover:bg-crema"
      >
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}
