import Reveal from "./Reveal";

/**
 * Editorial section head: a narrow left rail carries the index and the eyebrow,
 * the wide right column carries the headline. Breaks the default centered hero.
 */
export default function SectionHead({
  index,
  eyebrow,
  title,
  body,
  action,
  tone = "ink",
}: {
  index?: string;
  eyebrow: string;
  title: string;
  body?: string;
  action?: React.ReactNode;
  tone?: "ink" | "kraft";
}) {
  const isKraft = tone === "kraft";
  return (
    <Reveal className="grid gap-5 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3 lg:col-span-2">
        <div
          className={`flex items-baseline gap-3 md:block ${
            isKraft ? "text-kraft/70" : "text-ink-faint"
          }`}
        >
          {index && (
            <span
              className={`num block text-3xl leading-none ${
                isKraft ? "text-persimmon" : "text-persimmon"
              }`}
            >
              {index}
            </span>
          )}
          <span
            className={`eyebrow mt-2 block ${isKraft ? "text-kraft/70" : "text-ink-faint"}`}
          >
            {eyebrow}
          </span>
        </div>
        <div
          className={`mt-4 hidden h-px w-full md:block ${
            isKraft ? "bg-kraft/25" : "bg-kraft-line"
          }`}
        />
      </div>

      <div className="md:col-span-9 lg:col-span-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            className={`font-display text-[clamp(1.7rem,3.6vw,2.7rem)] leading-[1.25] ${
              isKraft ? "text-white" : "text-pine"
            }`}
          >
            {title}
          </h2>
          {action}
        </div>
        {body && (
          <p
            className={`mt-3 max-w-2xl text-[0.98rem] leading-8 ${
              isKraft ? "text-kraft/75" : "text-ink-soft"
            }`}
          >
            {body}
          </p>
        )}
      </div>
    </Reveal>
  );
}
