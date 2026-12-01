import { cn } from "@/utils/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="PulseFit Studio — back to top">
      <span className="grid h-9 w-10 place-items-center bg-neon transition-transform duration-300 group-hover:-skew-x-6">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#0a0a0a" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 13h5l2.5-7 4.5 13 3-9 1.5 3h3.5" />
        </svg>
      </span>
      <span className="display text-[1.7rem] leading-none tracking-wide text-bone">
        Pulse<span className="text-lime">Fit</span>
      </span>
    </a>
  );
}
