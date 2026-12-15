"use client";

import { useEffect } from "react";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[lotka]", error);
  }, [error]);

  return (
    <div className="mx-auto grid min-h-[60vh] max-w-[1400px] place-items-center px-4 py-16">
      <div className="max-w-lg border-4 border-pine bg-paper p-8 text-center shadow-[10px_10px_0_rgba(15,59,51,0.2)]">
        <AlertTriangle size={40} className="mx-auto text-persimmon" strokeWidth={1.4} />
        <h1 className="mt-4 font-display text-2xl text-pine">ارتباط با پیشخوان برقرار نشد</h1>
        <p className="mt-3 text-sm leading-8 text-ink-soft">
          در خواندن اطلاعات از سرور مشکلی پیش آمد. چند لحظه دیگر دوباره تلاش کنید؛
          اگر ادامه داشت، با پیشخوان تماس بگیرید.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn-solid">
            <RefreshCw size={16} /> تلاش دوباره
          </button>
          <Link href="/" className="btn-outline">
            بازگشت به خانه
            <ArrowLeft size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
