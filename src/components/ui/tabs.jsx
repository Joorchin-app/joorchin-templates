import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { useControlDirection } from "@/lib/i18n-context";
import { cn } from "@/lib/utils";

// Pass dir for a nested language island; otherwise follow the document.
export function Tabs({ dir, className, ...props }) {
  return <TabsPrimitive.Root className={cn("min-w-0", className)} dir={useControlDirection(dir)} {...props} />;
}
export const TabsList = React.forwardRef(function TabsList({ className, ...props }, ref) { return <TabsPrimitive.List ref={ref} className={cn("flex min-h-control w-fit max-w-full items-center justify-start overflow-x-auto rounded-control bg-subtle p-1 text-muted-foreground", className)} {...props} />; });
export const TabsTrigger = React.forwardRef(function TabsTrigger({ className, ...props }, ref) { return <TabsPrimitive.Trigger ref={ref} className={cn("inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-[background-color,color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm", className)} {...props} />; });
export const TabsContent = React.forwardRef(function TabsContent({ className, ...props }, ref) { return <TabsPrimitive.Content ref={ref} className={cn("mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)} {...props} />; });
