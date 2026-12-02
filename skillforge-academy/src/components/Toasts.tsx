import { Check, Sparkles, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n";

export function Toasts() {
  const { toasts, dismiss } = useStore();
  /* named `translate`: each toast item below is called `t` and would shadow a bare `t` */
  const { t: translate } = useT();
  if (toasts.length === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex flex-col items-center gap-2 px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="anim-pop pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border-2 border-ink-100 bg-white px-4 py-3 shadow-lift"
        >
          <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full", toast.kind === "success" ? "bg-brand-100 text-brand-700" : "bg-sun-200 text-ink-900")}>
            {toast.kind === "success" ? <Check size={18} strokeWidth={3} /> : <Sparkles size={16} />}
          </span>
          <span className="text-sm font-bold text-ink-900">{toast.message}</span>
          <button type="button" onClick={() => dismiss(toast.id)} className="ml-1 cursor-pointer rounded-full p-1 text-ink-400 transition-colors hover:text-ink-900" aria-label={translate("a11y.dismiss")}>
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
