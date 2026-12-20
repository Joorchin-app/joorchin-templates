import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { useControlDirection } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

/**
 * Single choice from a short list. Use this, not a raw `<input type="radio">`.
 * Pair every item with a `Label` (`htmlFor` = the item's `id`).
 */
export const RadioGroup = React.forwardRef(function RadioGroup({ className, dir, ...props }, ref) {
  return <RadioGroupPrimitive.Root ref={ref} dir={useControlDirection(dir)} className={cn("grid gap-2", className)} {...props} />;
});

export const RadioGroupItem = React.forwardRef(function RadioGroupItem({ className, ...props }, ref) {
  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      className={cn(
        "peer aspect-square size-5 shrink-0 rounded-full border border-input bg-background transition-[background-color,border-color,transform] duration-150 ease-out hover:border-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <span className="size-2.5 rounded-full bg-primary" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});

export default RadioGroup;
