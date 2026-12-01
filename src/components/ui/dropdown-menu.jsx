import * as React from "react";
import * as MenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check } from "lucide-react";
import { useControlDirection } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

/**
 * Action menu (Radix): arrow keys, typeahead, Home/End, Escape, focus return and
 * collision-aware placement come from the primitive. Items fire `onSelect`.
 */
export function DropdownMenu({ dir, ...props }) {
  return <MenuPrimitive.Root dir={useControlDirection(dir)} {...props} />;
}
export const DropdownMenuTrigger = MenuPrimitive.Trigger;
export const DropdownMenuGroup = MenuPrimitive.Group;
export const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup;

/** `align`: "start" | "end" relative to the trigger (logical, so RTL-safe). */
export const DropdownMenuContent = React.forwardRef(function DropdownMenuContent(
  { className, align = "start", sideOffset = 8, collisionPadding = 16, ...props },
  ref,
) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          "cv-pop z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-40 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-border/60 bg-popover p-1.5 text-popover-foreground shadow-lg",
          className,
        )}
        {...props}
      />
    </MenuPrimitive.Portal>
  );
});

const itemClass =
  "relative flex min-h-10 cursor-pointer select-none items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium outline-none transition-colors duration-100 focus:bg-subtle focus:text-subtle-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export const DropdownMenuItem = React.forwardRef(function DropdownMenuItem({ className, ...props }, ref) {
  return <MenuPrimitive.Item ref={ref} className={cn(itemClass, className)} {...props} />;
});
export const DropdownMenuCheckboxItem = React.forwardRef(function DropdownMenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <MenuPrimitive.CheckboxItem ref={ref} className={cn(itemClass, "pe-9", className)} {...props}>
      {children}
      <span className="absolute end-3 flex size-4 items-center justify-center">
        <MenuPrimitive.ItemIndicator><Check className="size-4" /></MenuPrimitive.ItemIndicator>
      </span>
    </MenuPrimitive.CheckboxItem>
  );
});
export const DropdownMenuRadioItem = React.forwardRef(function DropdownMenuRadioItem({ className, children, ...props }, ref) {
  return (
    <MenuPrimitive.RadioItem ref={ref} className={cn(itemClass, "pe-9", className)} {...props}>
      {children}
      <span className="absolute end-3 flex size-4 items-center justify-center">
        <MenuPrimitive.ItemIndicator><Check className="size-4" /></MenuPrimitive.ItemIndicator>
      </span>
    </MenuPrimitive.RadioItem>
  );
});
export const DropdownMenuLabel = React.forwardRef(function DropdownMenuLabel({ className, ...props }, ref) {
  return <MenuPrimitive.Label ref={ref} className={cn("px-3 py-1.5 text-xs font-semibold text-muted-foreground", className)} {...props} />;
});
export const DropdownMenuSeparator = React.forwardRef(function DropdownMenuSeparator({ className, ...props }, ref) {
  return <MenuPrimitive.Separator ref={ref} className={cn("-mx-1.5 my-1.5 h-px bg-border", className)} {...props} />;
});
