import { useState } from "react";
import { useRouter } from "@/site/lib/router";
import { CreditCard, Loader2 } from "lucide-react";
import { ordersConfirm } from "@/site/lib/api";
function PayButton({ orderNumber }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  async function pay() {
    setBusy(true);
    setError(null);
    try {
      const data = await ordersConfirm({ orderNumber });
      if (!data.ok) throw new Error(data.error ?? "\u067E\u0631\u062F\u0627\u062E\u062A \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F");
      router.navigate(`/checkout/success?order=${orderNumber}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return <div>
      <button onClick={pay} disabled={busy} className="btn btn-fire w-full">
        {busy ? <>
            <Loader2 size={16} className="animate-spin" /> در حال اتصال به درگاه…
          </> : <>
            <CreditCard size={16} /> پرداخت امن آنلاین
          </>}
      </button>
      {error && <p className="mt-2 text-[0.78rem] text-persimmon-600">{error}</p>}
    </div>;
}
export {
  PayButton as default
};
