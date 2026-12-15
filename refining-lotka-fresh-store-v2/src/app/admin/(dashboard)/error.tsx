"use client";

import { AlertTriangle, LogOut, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="border-2 border-danger bg-paper p-8 text-center">
      <AlertTriangle size={36} className="mx-auto text-danger" strokeWidth={1.4} />
      <h1 className="mt-4 font-display text-xl text-pine">خطا در پنل مدیریت</h1>
      <p className="mt-3 text-sm leading-7 text-ink-soft">{error.message}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn-solid">
          <RefreshCw size={16} /> تلاش دوباره
        </button>
        <Link href="/admin/login" className="btn-outline">
          <LogOut size={16} /> ورود دوباره
        </Link>
      </div>
    </div>
  );
}
