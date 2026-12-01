/* eslint-disable react-refresh/only-export-components -- exports helpers beside components by design */
import { Toaster as Sonner, toast } from "sonner";

/** Mount once near the app root: `<Toaster />`; then `toast.success("ذخیره شد")`. RTL-aware via `dir`. */
export function Toaster(props) {
  return (
    <Sonner
      dir={typeof document === "undefined" ? "rtl" : document.documentElement.dir || "rtl"}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-2xl !border !border-border/70 !bg-card !text-foreground !shadow-lg !font-[inherit] !gap-3 !px-4 !py-3.5",
          title: "!font-bold !text-sm",
          description: "!text-muted-foreground !text-xs",
          success: "[&_[data-icon]]:!text-brand-600",
          error: "[&_[data-icon]]:!text-state-error",
        },
      }}
      {...props}
    />
  );
}

export { toast };
