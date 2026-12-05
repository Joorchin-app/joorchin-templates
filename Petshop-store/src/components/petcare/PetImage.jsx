import { useState } from "react";
import { cn } from "@/lib/utils";

/** Cream tile with a paw — shown whenever a remote image fails to load. */
const FALLBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#EDF2F8"/>
  <g fill="#6D91C7" opacity="0.5" transform="translate(200 150)">
    <ellipse cx="0" cy="24" rx="48" ry="38"/>
    <ellipse cx="-54" cy="-16" rx="17" ry="22"/>
    <ellipse cx="-20" cy="-46" rx="17" ry="22"/>
    <ellipse cx="20" cy="-46" rx="17" ry="22"/>
    <ellipse cx="54" cy="-16" rx="17" ry="22"/>
  </g>
</svg>`;

export const IMAGE_FALLBACK = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(FALLBACK_SVG)}`;

/**
 * `<img>` with a safe fallback so a failed remote asset never breaks the layout.
 * `eager` opts the image out of lazy loading (use it for above-the-fold art).
 */
export function PetImage({ src, alt = "", className, eager = false, ...props }) {
  // Remember *which* src failed: a new src is shown again without an effect.
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;

  return (
    <img
      src={failed || !src ? IMAGE_FALLBACK : src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={cn("bg-light-surface-container", className)}
      {...props}
    />
  );
}

export default PetImage;
