import { useState } from "react";
import { useRouter } from "@/lib/router";
import { CreditCard, Loader2 } from "lucide-react";
import { ordersConfirm } from "@/lib/api";

/** دکمهٔ پرداخت در درگاه نمایشی جورچین */
export default function PayButton({ orderNumber }: { orderNumber: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function pay() {
    setBusy(true);
    setError(null);
    try {
      const data = await ordersConfirm({ orderNumber });
      if (!data.ok) throw new Error(data.error ?? "پرداخت ناموفق بود");
      router.navigate(`/checkout/success?order=${orderNumber}`);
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
