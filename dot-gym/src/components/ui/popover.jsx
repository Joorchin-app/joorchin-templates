import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { useControlDirection } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

/**
 * Click-to-open floating panel (Radix): collision-aware placement, focus trap
 * and return, Escape/outside-click dismissal. `open` + `onOpenChange` control it.
 */
export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;
export const PopoverClose = PopoverPrimitive.Close;

/** `align`: "start" | "end" relative to the trigger (logical, so RTL-safe). */
export const PopoverContent = React.forwardRef(function PopoverContent(
  { className, align = "start", sideOffset = 8, collisionPadding = 16, dir, ...props },
  ref,
) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        ref={ref}
        dir={useControlDirection(dir)}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          "z-50 w-72 max-w-[calc(100vw-2rem)] rounded-surface border border-border/60 bg-popover p-surface text-popover-foreground shadow-lg outline-none",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
});
