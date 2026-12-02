import { Link } from "react-router-dom";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

const delay = (ms) => ({ "--delay": `${ms}ms` });

export function Eyebrow({ children, className }) {
  return <p className={cn("eyebrow text-stone", className)}>{children}</p>;
}

export function NumberedLabel({ index, children, tone = "light", id, className }) {
  const dark = tone === "dark";
  return (
    <p className={cn("eyebrow flex items-center gap-3", dark ? "text-mist" : "text-stone", className)}>
      <span className="tabular-nums">{index}</span>
      <span aria-hidden="true" className={cn("h-px w-10", dark ? "bg-mist/50" : "bg-ink/30")} />
      <span id={id}>{children}</span>
    </p>
  );
}

export function SectionHeading({ index, eyebrow, title, accent, description, tone = "light", className, titleId }) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("grid items-end gap-6 lg:grid-cols-12 lg:gap-8", className)}>
      <div className="lg:col-span-7">
        <NumberedLabel index={index} tone={tone}>
          {eyebrow}
        </NumberedLabel>
        <h2
          id={titleId}
          className={cn(
            "site-section-title mt-5 text-balance",
            dark ? "text-paper" : "text-ink"
          )}
        >
          {title} <em className={dark ? "text-clay-light" : "text-clay"}>{accent}</em>
        </h2>
      </div>
      {description ? (
        <p
          className={cn(
            "max-w-md text-lg leading-relaxed text-pretty lg:col-span-5 lg:justify-self-end",
            dark ? "text-paper/70" : "text-ink-soft"
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Pill({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-paper-raised px-3 py-1.5 text-xs font-medium tracking-wide text-ink-soft",
        className
      )}
    >
      {children}
    </span>
  );
}

const VARIANT_MAP = { primary: "default", secondary: "outline", inverse: "secondary", ghost: "ghost" };
const SIZE_MAP = { md: "default", lg: "lg", sm: "sm" };

/** Button or link styled with the delivered buttonVariants, in the site's three treatments. */
export function ActionButton({
  href,
  to,
  external,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className,
  children,
  ...rest
}) {
  const classes = cn(
    buttonVariants({ variant: VARIANT_MAP[variant] ?? variant, size: SIZE_MAP[size] ?? size }),
    "group shrink-0 whitespace-nowrap",
    size === "lg" ? "h-14 px-7 text-base" : size === "md" ? "h-11 px-5 text-sm" : "h-10 px-4 text-sm",
    variant === "primary" && "bg-ink text-paper hover:bg-clay-deep",
    variant === "secondary" && "border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
    variant === "inverse" && "bg-paper text-ink hover:bg-clay hover:text-paper",
    className
  );

  const iconNode = icon ? (
    <span
      aria-hidden="true"
      className={cn(
        "flex transition-transform duration-200 ease-out",
        iconPosition === "right" ? "group-hover:translate-x-1 rtl:group-hover:-translate-x-1" : "group-hover:translate-y-0.5"
      )}
    >
      {icon}
    </span>
  ) : null;

  const content = (
    <>
      {iconPosition === "left" ? iconNode : null}
      <span>{children}</span>
      {iconPosition === "right" ? iconNode : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

/** Headline whose words rise one by one; a line wrapped in *asterisks* is set in the accent colour. */
export function Headline({ lines, className }) {
  let index = 0;
  return (
    <span className={className}>
      {lines.map((rawLine) => {
        const line = rawLine.trim();
        const emphasised = line.startsWith("*") && line.endsWith("*");
        const words = line.replace(/^\*|\*$/g, "").split(" ");
        return (
          <span key={line} className="block">
            {words.map((word) => {
              const stagger = delay(120 + index * 70);
              index += 1;
              return (
                <span key={`${word}-${index}`}>
                  <span className={cn("site-word", emphasised && "italic text-clay")} style={stagger}>
                    {word}
                  </span>{" "}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

export function SocialIcon({ name, ...props }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false, ...props };
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true" focusable="false" {...props}>
        <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.3-2.7 5.3-5.5 5.6.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
        <path d="M8 11v5.5M8 7.7v.3M12 16.5V11m0 2.6a2.3 2.3 0 0 1 4.6 0v2.9" />
      </svg>
    );
  }
  if (name === "dribbble") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M6 6.6c3.2 3 6.2 7.4 7.9 13.3M20.4 9.4c-4 1.5-9.3 1.9-16.8 1.1M3.8 14.3c4.7-1.5 9.9-.8 14.8 2.7" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.75" />
      <circle cx="17.1" cy="6.9" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export { delay };
