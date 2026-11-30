"use client";

import { useEffect, useState } from "react";
import { TriangleAlert, X } from "lucide-react";

/**
 * پیام راه‌اندازی (J-T rule 6): اگر پیکربندی Joorchin نباشد،
 * باید پیام داده شود و هیچ موفقیت ساختگی نشان داده نشود.
 */
export default function SetupNotice() {
  const [msg, setMsg] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    fetch("/api/joorchin/status")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.configured === false && d.setup) setMsg(String(d.setup));
      })
      .catch(() => undefined);
  }, []);

  if (!msg || hidden) return null;

  return (
    <div
      role="status"
      className="border-b-2 border-persimmon bg-persimmon/12 print:hidden"
    >
      <div className="mx-auto flex max-w-[1400px] items-start gap-2.5 px-4 py-2.5">
        <TriangleAlert size={16} className="mt-0.5 shrink-0 text-persimmon-600" />
        <p className="flex-1 text-[0.76rem] leading-6 text-persimmon-600 sm:text-[0.8rem]">
          <b className="font-black">حالت بدون پیکربندی:</b> {msg}
        </p>
        <button
          onClick={() => setHidden(true)}
          aria-label="بستن پیام"
          className="shrink-0 p-1 text-persimmon-600 hover:text-pine"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
