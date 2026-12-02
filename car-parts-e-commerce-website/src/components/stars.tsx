import { toFa } from "@/lib/format";

export default function Stars({
  rating,
  size = "sm",
  showValue = false,
}: {
  rating: number;
  size?: "sm" | "md";
  showValue?: boolean;
}) {
  const rounded = Math.round(rating * 2) / 2;
  const dimension = size === "md" ? "h-4.5 w-4.5" : "h-3.5 w-3.5";
  return (
    <span className="flex items-center gap-1" dir="ltr">
      <span className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = rounded >= index;
          const half = !filled && rounded >= index - 0.5;
          return (
            <svg
              key={index}
              viewBox="0 0 24 24"
              className={`${dimension} ${filled || half ? "text-amber-glow" : "text-zinc-700"}`}
              fill={filled ? "currentColor" : half ? "url(#half)" : "none"}
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <defs>
                <linearGradient id="half">
                  <stop offset="50%" stopColor="currentColor" />
                  <stop offset="50%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <path
                d="M12 3.5l2.7 5.5 6 .9-4.35 4.24 1.03 6-5.38-2.83-5.38 2.83 1.03-6L2.8 9.9l6-.9L12 3.5z"
                strokeLinejoin="round"
              />
            </svg>
          );
        })}
      </span>
      {showValue ? <span className="mono text-xs font-bold text-zinc-300">{toFa(rating)}</span> : null}
    </span>
  );
}
