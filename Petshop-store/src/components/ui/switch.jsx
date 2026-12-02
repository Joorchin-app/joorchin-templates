import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import { useControlDirection } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

/** Radix switch: controlled (`checked` + `onCheckedChange`) or uncontrolled (`defaultChecked`). */
export const Switch = React.forwardRef(function Switch({ className, dir, ...props }, ref) {
  return (
    <SwitchPrimitive.Root
      ref={ref}
      dir={useControlDirection(dir)}
      className={cn(
        "peer inline-flex h-6 w-11 shrink-0 items-center rounded-pill border-2 border-transparent transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="pointer-events-none block size-5 rounded-pill bg-background shadow-sm transition-transform duration-150 ease-out data-[state=unchecked]:translate-x-0 ltr:data-[state=checked]:translate-x-5 rtl:data-[state=checked]:-translate-x-5" />
    </SwitchPrimitive.Root>
  );
});

export default Switch;
