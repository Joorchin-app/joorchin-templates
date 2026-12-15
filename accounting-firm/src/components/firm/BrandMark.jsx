import { cn } from "@/lib/utils";

/** Minimal Swiss geometric ledger mark (two balanced pillars + rule). */
export function BrandMark({ className }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <line x1="9" y1="9" x2="19" y2="9" stroke="currentColor" strokeWidth="1.75" />
      <line x1="14" y1="9" x2="14" y2="20" stroke="currentColor" strokeWidth="1.75" />
      <line x1="9" y1="20" x2="19" y2="20" stroke="currentColor" strokeWidth="1.25" opacity="0.55" />
    </svg>
  );
}

export default BrandMark;
