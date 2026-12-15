interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Lotka mark: a fish inside an ice ring with a single wave — drawn as vector
 * so it scales, reverses and prints in one colour.
 */
export function LogoMark({ className = "", size = 40 }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role="img"
      aria-label="لوتکا"
      className={className}
      fill="none"
    >
      <circle cx="24" cy="24" r="22.25" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
      <path
        d="M11.6 24.4c3.9-6.6 11.4-9.9 18.4-7.5 1.9.7 3.6 1.9 5 3.4l6-4.4v17.4l-6-4.4c-1.4 1.5-3.1 2.7-5 3.4-7 2.4-14.5-.9-18.4-7.5z"
        fill="currentColor"
      />
      <circle cx="20.4" cy="22.4" r="1.35" className="text-ice" fill="var(--color-ice)" />
      <path
        d="M14.5 33.6c3.4-1.7 7.3-1.7 10.7 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M14.5 15.2c3.4 1.7 7.3 1.7 10.7 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark size={38} className="text-deep shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-[1.35rem] font-bold tracking-tight text-ink">
          لوتکا
        </span>
        <span className="font-heading text-[0.6rem] font-medium tracking-[0.3em] text-crest">
          LOTKA FRESH
        </span>
      </span>
    </span>
  );
}
