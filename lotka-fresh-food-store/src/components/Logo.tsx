/** نشان لوتکا: ماهی در دل برگ — کاملاً برداری */
export default function Logo({
  className = "h-11 w-11",
  mono = false,
}: {
  className?: string;
  mono?: boolean;
}) {
  const leaf = mono ? "currentColor" : "#8c9a8e";
  const fish = mono ? "currentColor" : "#f4eee2";
  const dot = mono ? "currentColor" : "#d9622b";

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="لوتکا"
      fill="none"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill={mono ? "none" : "#0f3b33"}
        stroke={mono ? "currentColor" : "none"}
        strokeWidth={mono ? 3 : 0}
      />
      {/* برگ */}
      <path
        d="M45.5 11.5c6.2 4.6 8.6 12.6 5.9 19.7-6.3-2.6-10.6-8.8-11.6-16.3 2-1.7 4-2.7 5.7-3.4z"
        fill={leaf}
      />
      {/* بدنهٔ ماهی */}
      <path
        d="M9 33.5c6.6-9.6 18.2-14.6 29-11.8 4.9 1.3 9.1 3.9 12.4 7.2l6.4-6.4-1 10.5 1 10.5-6.4-6.4c-3.3 3.3-7.5 5.9-12.4 7.2-10.8 2.8-22.4-2.2-29-11.8z"
        fill={fish}
      />
      <circle cx="21.5" cy="30" r="2.4" fill={mono ? "none" : "#0f3b33"} />
      <circle cx="52.5" cy="44.5" r="3.4" fill={dot} />
      {/* بالهٔ پشتی */}
      <path
        d="M27 22.4c3.6-2.7 7.9-4.2 12.4-4.2-2.5 2.6-4 5.3-4.6 8.1-2.7-1.2-5.4-2.4-7.8-3.9z"
        fill={leaf}
        opacity={mono ? 0.55 : 0.75}
      />
    </svg>
  );
}
