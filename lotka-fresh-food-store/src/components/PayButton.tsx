"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Loader2 } from "lucide-react";

/** دکمهٔ پرداخت در درگاه نمایشی جورچین */
export default function PayButton({ orderNumber }: { orderNumber: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function pay() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/orders/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "پرداخت ناموفق بود");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <div>
      <button onClick={pay} disabled={busy} className="btn btn-fire w-full">
        {busy ? (
          <>
            <Loader2 size={16} className="animate-spin" /> در حال اتصال به درگاه…
          </>
        ) : (
          <>
            <CreditCard size={16} /> پرداخت امن آنلاین
          </>
        )}
      </button>
      {error && <p className="mt-2 text-[0.78rem] text-persimmon-600">{error}</p>}
    </div>
  );
}
