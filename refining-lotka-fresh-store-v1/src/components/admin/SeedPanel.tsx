import { useState } from "react";
import { useRevalidator } from "react-router-dom";

export function SeedPanel({ onDone }: { onDone?: () => void }) {
  const [busy, setBusy] = useState(false);
  const incomplete = new URLSearchParams(window.location.search).has("setup");
  const [status, setStatus] = useState(incomplete ? "راه‌اندازی خودکار کامل نشد. دسترسی ورود گروهی داده را بررسی و دوباره تلاش کنید." : "");
  const revalidator = useRevalidator();

  async function populate() {
    setBusy(true);
    try {
      const { addMissingRecords } = await import("@/lib/seed");
      const count = await addMissingRecords();
      setStatus(count ? count.toLocaleString("fa-IR") + " رکورد اضافه شد." : "همهٔ رکوردها از قبل موجودند.");
      if (count) {
        onDone?.();
        await revalidator.revalidate();
      }
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "ورود اطلاعات کامل نشد. دوباره تلاش کنید.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <details open={incomplete || undefined} className="my-5 border border-current/20 p-4 text-sm">
      <summary className="cursor-pointer font-bold">اطلاعات نمونهٔ لوتکا</summary>
      <p className="my-3 leading-7">محصولات، دسته‌ها و محتوای نمونهٔ حذف‌شده یا ناموجود اضافه می‌شوند. رکوردهای فعلی تغییر نمی‌کنند.</p>
      <button className="rounded border px-4 py-2 font-bold" disabled={busy} onClick={populate}>
        {busy ? "در حال افزودن…" : "افزودن اطلاعات نمونه"}
      </button>
      <p role="status" className="mt-2">{status}</p>
    </details>
  );
}
