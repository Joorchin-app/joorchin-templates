import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { asset } from "@/site/lib/joorchin";
function PwaRegister() {
  const [deferred, setDeferred] = useState(null);
  const [installed, setInstalled] = useState(() => typeof window !== "undefined" && window.matchMedia?.("(display-mode: standalone)").matches === true);
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register(asset("sw.js")).catch(() => void 0);
    }
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  if (installed || !deferred) return null;
  return <button
    type="button"
    onClick={async () => {
      deferred.prompt();
      await deferred.userChoice;
      setDeferred(null);
    }}
    className="fixed bottom-4 left-4 z-40 btn btn-ghost bg-kraft text-[0.8rem]"
  >
      <Download size={15} />
      نصب اپ لوتکا
    </button>;
}
export {
  PwaRegister as default
};
