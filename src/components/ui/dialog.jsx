import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;
export const DialogOverlay = React.forwardRef(function DialogOverlay({ className, ...props }, ref) { return <DialogPrimitive.Overlay ref={ref} className={cn("cv-overlay fixed inset-0 z-50 bg-navy-950/55 backdrop-blur-[3px]", className)} {...props} />; });
export const DialogContent = React.forwardRef(function DialogContent({ className, children, ...props }, ref) { return <DialogPortal><DialogOverlay /><DialogPrimitive.Content ref={ref} className={cn("cv-dialog fixed left-1/2 top-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto -translate-x-1/2 -translate-y-1/2 gap-4 rounded-[1.5rem] border border-white/60 bg-card p-5 shadow-lg sm:p-6", className)} {...props}>{children}<DialogPrimitive.Close className="absolute end-4 top-4 grid size-9 place-items-center rounded-full bg-subtle text-muted-foreground transition-[background-color,color,transform] duration-150 hover:rotate-90 hover:bg-neutral-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X className="h-4 w-4" /><span className="sr-only">بستن</span></DialogPrimitive.Close></DialogPrimitive.Content></DialogPortal>; });
export function DialogHeader({ className, ...props }) { return <div className={cn("flex flex-col space-y-1.5 text-center sm:text-start", className)} {...props} />; }
export function DialogFooter({ className, ...props }) { return <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />; }
export const DialogTitle = React.forwardRef(function DialogTitle({ className, ...props }, ref) { return <DialogPrimitive.Title ref={ref} className={cn("text-xl font-black tracking-tight", className)} {...props} />; });
export const DialogDescription = React.forwardRef(function DialogDescription({ className, ...props }, ref) { return <DialogPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />; });
