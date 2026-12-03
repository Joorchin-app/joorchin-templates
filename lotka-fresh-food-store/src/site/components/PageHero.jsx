const BG = {
  pine: "bg-pine",
  sea: "bg-sea",
  fire: "bg-persimmon",
  kraft: "bg-kraft-2"
};
function PageHero({
  eyebrow,
  title,
  lead,
  tone = "pine",
  children
}) {
  const dark = tone !== "kraft";
  const bg = BG[tone];
  const text = dark ? "text-white" : "text-pine";
  return <>
      <section
    className={`paper-grain relative overflow-hidden border-b-4 border-pine ${bg} ${text}`}
  >
        <div className="dots absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-12 sm:py-16">
          <span
    className={`stamp stamp-dashed inline-block -rotate-1 ${tone === "kraft" ? "text-persimmon-600" : "border-white/70 text-white"}`}
  >
            {eyebrow}
          </span>
          <h1
    className={`mt-5 max-w-4xl text-[clamp(2.6rem,7.5vw,5.75rem)] leading-[0.9] ${tone === "kraft" ? "text-pine" : "text-white"}`}
  >
            {title}
          </h1>
          {lead && <p
    className={`mt-5 max-w-2xl border-r-4 pr-4 text-sm leading-8 sm:text-[0.95rem] ${tone === "kraft" ? "border-pine text-ink/70" : "border-white/70 text-white/85"}`}
  >
              {lead}
            </p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </section>
      {dark && <div className={`torn-bottom h-6 ${bg}`} aria-hidden />}
    </>;
}
export {
  PageHero as default
};
