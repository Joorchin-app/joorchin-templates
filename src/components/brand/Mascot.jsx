/**
 * ماسکات چکوارا — با محوشدگی لبهٔ پایین و شناوری ملایم.
 */

import { BRAND_ASSETS } from "@/lib/brand";
import { cn } from "@/lib/utils";

/**
 * @param {{className?: string, float?: boolean, fade?: boolean, size?: 'sm'|'lg', priority?: boolean, alt?: string}} props
 */
export function Mascot({ className, float = true, fade = true, size = "lg", priority = false, alt = "" }) {
  const src = size === "sm" ? BRAND_ASSETS.mascotSmall : BRAND_ASSETS.mascot;
  return (
    <img
      src={src}
      srcSet={`${BRAND_ASSETS.mascotSmall} 480w, ${BRAND_ASSETS.mascot} 790w`}
      sizes={size === "sm" ? "240px" : "(min-width: 1024px) 420px, 60vw"}
      alt={alt}
      width={790}
      height={599}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable="false"
      className={cn(
        "pointer-events-none h-auto select-none",
        fade && "cv-mascot-fade",
        float && "cv-float",
        className,
      )}
    />
  );
}

export default Mascot;
