import { fa, faNum } from "@/lib/format";

/** امتیاز ستاره‌ای با ارقام فارسی */
export default function Stars({
  rating,
  count,
  size = 13,
}: {
  rating: number;
  count?: number;
  size?: number;
}) {
  const value = Math.round(rating / 10);
  return (
    <span className="flex items-center gap-1" aria-label={`امتیاز ${faNum(rating / 10)} از ۵`}>
      <span className="flex gap-0.5 text-persimmon">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={i < value ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.6}
            aria-hidden
          >
            <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 16.9 6.7 19.7l1.1-5.9L3.5 9.7l5.9-.8z" />
          </svg>
        ))}
      </span>
      <span className="text-[0.72rem] font-bold text-ink/60">
        {fa((rating / 10).toFixed(1))}
        {typeof count === "number" && (
          <span className="font-normal text-ink/45"> ({faNum(count)})</span>
        )}
      </span>
    </span>
  );
}
