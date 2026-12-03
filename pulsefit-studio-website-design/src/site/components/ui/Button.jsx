import { cn } from "@/site/utils/cn";
const VARIANTS = {
  lime: "bg-lime text-ink hover:bg-bone",
  neon: "bg-neon text-ink hover:bg-[#ff7d4a]",
  ghost: "border border-bone/35 text-bone hover:border-bone hover:bg-bone/10",
  ink: "bg-ink text-bone hover:bg-ink-600"
};
const SIZES = {
  sm: "px-5 py-2.5 text-xs",
  md: "px-7 py-3.5 text-sm",
  lg: "px-8 py-4 text-sm sm:text-base"
};
function Button({ variant = "lime", size = "md", icon, className, children, type = "button", ...rest }) {
  return <button
    type={type}
    className={cn(
      "group/btn inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap border font-bold uppercase tracking-[0.14em] transition-all duration-200 skew-x-[-10deg] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60",
      VARIANTS[variant],
      SIZES[size],
      className
    )}
    {...rest}
  >
      <span className="inline-flex items-center gap-2 skew-x-[10deg]">
        {children}
        {icon && <span className="transition-transform duration-200 group-hover/btn:translate-x-1">{icon}</span>}
      </span>
    </button>;
}
export {
  Button
};
