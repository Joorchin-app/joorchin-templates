import { Link } from "react-router-dom";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-5 py-24 text-center">
        <p className="num font-heading text-[clamp(4rem,14vw,8rem)] font-bold leading-none text-deep">
          ۴۰۴
        </p>
        <h1 className="mt-4 text-[clamp(1.5rem,4vw,2.2rem)] font-bold">
          چیزی روی این یخ نیست
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          نشانی‌ای که باز کردید پیدا نشد. شاید محصولی تمام شده یا آدرس عوض شده باشد.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-full bg-deep px-7 py-3.5 text-sm font-bold text-ice transition hover:bg-ink"
          >
            بازگشت به خانه
          </Link>
          <Link
            to="/products"
            className="rounded-full border border-deep px-7 py-3.5 text-sm font-bold text-deep transition hover:bg-deep hover:text-ice"
          >
            دیدن محصولات
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
