import { cn } from "@/utils/cn";

interface DiagonalProps {
  /** Background class of the section above */
  from: string;
  /** Background class of the section below */
  to: string;
  /** Mirror the slope */
  flip?: boolean;
  /** Optional thin accent band along the seam */
  accent?: string;
  className?: string;
}

const FILL = {
  normal: "polygon(0 0, 100% 100%, 0 100%)",
  flipped: "polygon(100% 0, 100% 100%, 0 100%)",
};

const BAND = {
  normal: "polygon(0 0, 100% 100%, 100% 90%, 0 -10%)",
  flipped: "polygon(100% 0, 0 100%, 0 90%, 100% -10%)",
};

/** Slanted seam between two sections. Sits in the flow, coloured by its neighbours. */
export function Diagonal({ from, to, flip = false, accent, className }: DiagonalProps) {
  return (
    <div className={cn("relative h-16 w-full overflow-hidden sm:h-24 md:h-32", from, className)} aria-hidden>
      <div className={cn("absolute inset-0", to)} style={{ clipPath: flip ? FILL.flipped : FILL.normal }} />
      {accent && <div className={cn("absolute inset-0", accent)} style={{ clipPath: flip ? BAND.flipped : BAND.normal }} />}
    </div>
  );
}
