import { Link } from "react-router-dom";
import { ArrowLeft, Package } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70svh] max-w-[1400px] place-items-center px-4 py-16">
      <div className="max-w-lg border-4 border-pine bg-paper p-8 text-center shadow-[10px_10px_0_rgba(15,59,51,0.2)] sm:p-10">
        <Package size={44} className="mx-auto text-persimmon" strokeWidth={1.3} />
        <p className="num mt-4 text-5xl font-black text-pine">۴۰۴</p>
        <h1 className="mt-3 font-display text-2xl text-pine">
          چیزی روی این قفسه نیست
        </h1>
        <p className="mt-3 text-sm leading-8 text-ink-soft">
          صفحه‌ای که دنبالش بودید پیدا نشد یا از پیشخوان برداشته شده است. از
          پیشخوان اصلی شروع کنید.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-solid">
            بازگشت به خانه
            <ArrowLeft size={17} />
          </Link>
          <Link to="/products" className="btn-outline">
            محصولات
          </Link>
        </div>
      </div>
    </div>
  );
}
