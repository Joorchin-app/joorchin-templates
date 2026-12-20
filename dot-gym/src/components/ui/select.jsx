import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { useControlDirection } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

// Radix behavior does not inherit HTML direction automatically. Subtrees with
// a different direction must pass dir explicitly (including server rendering).
export function Select({ dir, ...props }) {
  return <SelectPrimitive.Root dir={useControlDirection(dir)} {...props} />;
}

// Keep the native picker and form semantics, but own the closed control's
// arrow. Padding reserves its lane; the wrapper inherits local HTML direction.
export const NativeSelect = React.forwardRef(function NativeSelect(
  { className, wrapperClassName, children, multiple, size, ...props }, ref,
) {
  const listbox = multiple || (size != null && size > 1);
  return (
    <span dir={props.dir} className={cn("relative block min-w-0", wrapperClassName)}>
      <select ref={ref} multiple={multiple} size={size} data-native-select=""
        className={cn(
          "w-full min-w-0 rounded-control border border-input bg-background ps-3 py-2 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
          listbox ? "pe-3" : "h-control appearance-none pe-10",
          className,
        )} {...props}>{children}</select>
      {!listbox && <ChevronDown aria-hidden="true" className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />}
    </span>
  );
});
export const SelectGroup = SelectPrimitive.Group;
export const SelectValue = SelectPrimitive.Value;
export const SelectTrigger = React.forwardRef(function SelectTrigger({ className, children, ...props }, ref) { return <SelectPrimitive.Trigger ref={ref} className={cn("flex h-control w-full min-w-0 items-center justify-between gap-2 rounded-control border border-input bg-background px-3 py-2 text-sm ring-offset-background transition-[border-color,box-shadow] duration-150 ease-out hover:border-foreground/40 focus:outline-none focus:border-ring focus:ring-2 focus:ring-ring/30 data-[state=open]:border-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive data-[placeholder]:text-muted-foreground [&>span]:min-w-0 [&>span]:truncate [&[data-state=open]>svg]:rotate-180", className)} {...props}>{children}<SelectPrimitive.Icon asChild><ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out" /></SelectPrimitive.Icon></SelectPrimitive.Trigger>; });
export const SelectScrollUpButton = React.forwardRef(function SelectScrollUpButton({ className, ...props }, ref) { return <SelectPrimitive.ScrollUpButton ref={ref} className={cn("flex cursor-default items-center justify-center py-1", className)} {...props}><ChevronUp className="h-4 w-4" /></SelectPrimitive.ScrollUpButton>; });
export const SelectScrollDownButton = React.forwardRef(function SelectScrollDownButton({ className, ...props }, ref) { return <SelectPrimitive.ScrollDownButton ref={ref} className={cn("flex cursor-default items-center justify-center py-1", className)} {...props}><ChevronDown className="h-4 w-4" /></SelectPrimitive.ScrollDownButton>; });
export const SelectContent = React.forwardRef(function SelectContent({ className, children, position = "popper", sideOffset = 8, collisionPadding = 16, ...props }, ref) { return <SelectPrimitive.Portal><SelectPrimitive.Content ref={ref} className={cn("relative z-50 max-h-[var(--radix-select-content-available-height)] min-w-[max(8rem,var(--radix-select-trigger-width))] max-w-[calc(100vw-2rem)] overflow-hidden rounded-control border border-border/60 bg-popover text-popover-foreground shadow-lg", className)} position={position} sideOffset={sideOffset} collisionPadding={collisionPadding} {...props}><SelectScrollUpButton /><SelectPrimitive.Viewport className="p-1.5">{children}</SelectPrimitive.Viewport><SelectScrollDownButton /></SelectPrimitive.Content></SelectPrimitive.Portal>; });
export const SelectLabel = React.forwardRef(function SelectLabel({ className, ...props }, ref) { return <SelectPrimitive.Label ref={ref} className={cn("py-1.5 ps-3 pe-2 text-xs font-semibold text-muted-foreground", className)} {...props} />; });
export const SelectItem = React.forwardRef(function SelectItem({ className, children, ...props }, ref) { return <SelectPrimitive.Item ref={ref} className={cn("relative flex min-h-10 w-full cursor-pointer select-none items-center rounded-sm py-2 ps-3 pe-9 text-sm outline-none transition-colors duration-100 focus:bg-subtle focus:text-subtle-foreground data-[state=checked]:font-medium data-[state=checked]:text-primary-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)} {...props}><span className="absolute end-3 flex h-4 w-4 items-center justify-center"><SelectPrimitive.ItemIndicator><Check className="h-4 w-4" /></SelectPrimitive.ItemIndicator></span><SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText></SelectPrimitive.Item>; });
export const SelectSeparator = React.forwardRef(function SelectSeparator({ className, ...props }, ref) { return <SelectPrimitive.Separator ref={ref} className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />; });
export default Select;
