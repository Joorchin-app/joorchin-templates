/**
 * نشان‌های برند — آیکن اپ، لوگوتایپ و ترکیب افقی هدر.
 */

import { BRAND, BRAND_ASSETS } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function AppIcon({ className, alt = "" }) {
  return (
    <img
      src={BRAND_ASSETS.appIcon}
      alt={alt}
      width={200}
      height={204}
      decoding="async"
      draggable="false"
      className={cn("size-10 shrink-0 select-none object-contain drop-shadow-[0_6px_12px_rgb(0_112_79/0.25)]", className)}
    />
  );
}

export function Wordmark({ className }) {
  return (
    <img
      src={BRAND_ASSETS.wordmark}
      alt={BRAND.name}
      width={632}
      height={210}
      decoding="async"
      draggable="false"
      className={cn("h-8 w-auto select-none", className)}
    />
  );
}

/** آیکن + لوگوتایپ + (اختیاری) شعار — برای هدر. */
export function BrandLockup({ className, showTagline = true, iconClassName, wordmarkClassName }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <AppIcon className={iconClassName} />
      <span className="flex flex-col items-start leading-none">
        <Wordmark className={wordmarkClassName} />
        {showTagline ? (
          <span className="mt-1 hidden text-[10.5px] font-semibold tracking-tight text-muted-foreground sm:block">
            {BRAND.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}

export default BrandLockup;
