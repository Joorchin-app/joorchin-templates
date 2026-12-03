import { cn } from "@/site/utils/cn";
const FILL = {
  normal: "polygon(0 0, 100% 100%, 0 100%)",
  flipped: "polygon(100% 0, 100% 100%, 0 100%)"
};
const BAND = {
  normal: "polygon(0 0, 100% 100%, 100% 90%, 0 -10%)",
  flipped: "polygon(100% 0, 0 100%, 0 90%, 100% -10%)"
};
function Diagonal({ from, to, flip = false, accent, className }) {
  return <div className={cn("relative h-16 w-full overflow-hidden sm:h-24 md:h-32", from, className)} aria-hidden>
      <div className={cn("absolute inset-0", to)} style={{ clipPath: flip ? FILL.flipped : FILL.normal }} />
      {accent && <div className={cn("absolute inset-0", accent)} style={{ clipPath: flip ? BAND.flipped : BAND.normal }} />}
    </div>;
}
export {
  Diagonal
};
