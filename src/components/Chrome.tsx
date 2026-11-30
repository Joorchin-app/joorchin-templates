import { useEffect, useState, type ReactNode } from "react";
import { motion, useScroll } from "framer-motion";
import { SECTIONS } from "../lib/data";
import { backendConfig, type BackendStatus } from "../lib/backend";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  index,
  title,
  kicker,
  dark = false,
}: {
  index: string;
  title: ReactNode;
  kicker: string;
  dark?: boolean;
}) {
  return (
    <Reveal
      className={`border-t-2 pt-5 ${dark ? "border-paper/70" : "border-ink"}`}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="flex items-start gap-3 md:gap-5">
          <span className="label mt-2 text-[10px] text-forge md:mt-4">{index}</span>
          <h2
            className={`display -ml-1 text-[clamp(2.4rem,6.2vw,5.5rem)] ${
              dark ? "text-paper" : "text-ink"
            }`}
          >
            {title}
          </h2>
        </div>
        <p
          className={`max-w-sm text-[15px] leading-relaxed md:pt-4 ${
            dark ? "text-paper/70" : "text-ink/70"
          }`}
        >
          {kicker}
        </p>
      </div>
    </Reveal>
  );
}

export function SideRail({ active }: { active: string }) {
  const { scrollYProgress } = useScroll();
  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-14 flex-col items-center justify-between border-r border-ink/25 bg-paper-2 lg:flex">
      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="absolute right-0 top-0 h-full w-[3px] origin-top bg-forge"
      />
      <a
        href="#top"
        aria-label="Crucible Strength Co. — top of page"
        className="flex h-16 w-full shrink-0 items-center justify-center border-b border-ink/25"
      >
        <span className="block h-5 w-5 bg-forge" />
      </a>

      <nav className="flex flex-col items-center gap-3 overflow-y-auto py-4">
        {SECTIONS.map((section) => {
          const on = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="group relative flex flex-col items-center gap-1.5"
              aria-label={section.label}
            >
              <span
                className={`label text-[9px] transition-colors ${
                  on ? "text-forge" : "text-stone group-hover:text-ink"
                }`}
              >
                {section.index}
              </span>
              <span
                className={`h-px transition-all ${
                  on ? "w-5 bg-forge" : "w-3 bg-ink/30 group-hover:w-5 group-hover:bg-ink"
                }`}
              />
              <span className="label pointer-events-none absolute left-[130%] top-0 hidden whitespace-nowrap border border-ink bg-paper-3 px-2 py-1 text-[9px] text-ink shadow-[3px_3px_0_#15120e] group-hover:block">
                {section.label}
              </span>
            </a>
          );
        })}
      </nav>

      <div className="hidden pb-6 xl:block">
        <span className="vtext label text-[9px] text-stone">EST. 2014 · SHEFFIELD</span>
      </div>
    </aside>
  );
}

const NAV_LINKS = [
  ["Method", "method"],
  ["Programs", "programs"],
  ["Timetable", "timetable"],
  ["Coaches", "coaches"],
  ["Membership", "membership"],
  ["Visit", "floor"],
];

function StatusChip({ status }: { status: BackendStatus }) {
  const text =
    status === "connected" ? "API live" : status === "checking" ? "Connecting" : "API offline";
  return (
    <span
      className="label hidden items-center gap-2 bg-ink px-2.5 py-1.5 text-[9px] text-paper/75 xl:inline-flex"
      title={`Joorchin API · ${backendConfig.serverUrl} · app ${backendConfig.appId}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "connected"
            ? "bg-forge"
            : status === "checking"
              ? "animate-pulse bg-paper/60"
              : "border border-paper/50"
        }`}
      />
      {text}
    </span>
  );
}

export function Header({ status }: { status: BackendStatus }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const marquee = (
    <>
      {[
        "First week free",
        "No joining fee",
        "Open 05:00 – 23:00",
        "Kelham Island, Sheffield",
        "14 coaches · 62 classes a week",
        "Rolling monthly, cancel any time",
      ].map((item) => (
        <span key={item} className="label flex items-center gap-6 px-6 text-[10px]">
          {item}
          <span className="h-1.5 w-1.5 bg-forge" />
        </span>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-40">
      <div className="h-9 overflow-hidden border-b border-ink bg-ink text-paper">
        <div className="ticker flex h-9 w-max items-center">
          <div className="flex items-center">{marquee}</div>
          <div className="flex items-center" aria-hidden="true">
            {marquee}
          </div>
        </div>
      </div>

      <div className="border-b border-ink bg-paper/95 backdrop-blur-sm">
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="display text-[26px] leading-none">Crucible</span>
            <span className="h-3 w-3 translate-y-[-2px] bg-forge" />
            <span className="label hidden text-[9px] text-stone sm:inline">Strength Co.</span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="label relative py-2 text-[10px] text-ink/70 transition-colors hover:text-forge"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <StatusChip status={status} />
            <a
              href="#join"
              className="label bg-forge px-4 py-2.5 text-[10px] text-paper-3 transition-colors hover:bg-ink"
            >
              Claim free week
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-ink lg:hidden"
            >
              <span className="h-px w-5 bg-ink" />
              <span className="h-px w-5 bg-ink" />
              <span className="h-px w-5 bg-ink" />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink text-paper lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-paper/20 px-4">
            <span className="display text-[26px]">Crucible</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="label border border-paper/40 px-3 py-2 text-[10px]"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-4">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-paper/15 py-3"
              >
                <span className="label text-[10px] text-forge">{section.index}</span>
                <span className="display text-[clamp(2rem,9vw,3rem)]">{section.label}</span>
              </a>
            ))}
          </nav>
          <div className="border-t border-paper/20 p-4">
            <a
              href="#join"
              onClick={() => setOpen(false)}
              className="label block bg-forge px-4 py-4 text-center text-[11px] text-paper-3"
            >
              Claim your free week
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] border-t-2 border-ink bg-paper-2 lg:hidden">
      <a
        href="#join"
        className="label bg-forge px-5 py-4 text-center text-[11px] text-paper-3"
      >
        Claim free week
      </a>
      <a
        href="tel:+441144960118"
        className="label border-l-2 border-ink px-5 py-4 text-[11px] text-ink"
      >
        0114 496 0118
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-char text-paper">
      <div className="border-b border-paper/15 px-4 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-baseline gap-2">
              <span className="display text-[28px]">Crucible</span>
              <span className="h-3 w-3 bg-forge" />
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/60">
              Strength and conditioning in a converted iron foundry. Unit 4, The Old Foundry, Kelham
              Island, Sheffield S3 8SB.
            </p>
          </div>

          {[
            {
              head: "Train",
              links: [
                ["Programs", "programs"],
                ["Timetable", "timetable"],
                ["Coaches", "coaches"],
                ["Membership", "membership"],
              ],
            },
            {
              head: "Visit",
              links: [
                ["Free week", "join"],
                ["Results", "proof"],
                ["The floor", "floor"],
                ["Questions", "join"],
              ],
            },
          ].map((col) => (
            <div key={col.head}>
              <h3 className="label text-[10px] text-forge">{col.head}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(([label, id]) => (
                  <li key={label}>
                    <a
                      href={`#${id}`}
                      className="text-sm text-paper/75 transition-colors hover:text-paper"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="label text-[10px] text-forge">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
              <li>
                <a href="tel:+441144960118" className="hover:text-paper">
                  0114 496 0118
                </a>
              </li>
              <li>
                <a href="mailto:hello@cruciblestrength.co.uk" className="hover:text-paper">
                  hello@cruciblestrength.co.uk
                </a>
              </li>
              <li className="text-paper/55">Instagram · @cruciblesheffield</li>
              <li className="text-paper/55">Strava · Crucible Strength Co.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="overflow-hidden px-4 pt-8 sm:px-8">
        <div className="ticker-slow flex w-max items-center">
          <span className="display pr-10 text-[clamp(3.5rem,13vw,11rem)] text-paper/10">
            Get strong · Sheffield ·
          </span>
          <span className="display pr-10 text-[clamp(3.5rem,13vw,11rem)] text-paper/10">
            Get strong · Sheffield ·
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-paper/15 px-4 py-6 text-[11px] text-paper/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="label text-[9px]">
          © 2026 Crucible Strength Co. · Company 09128441 · VAT GB 214 5590 11
        </p>
        <p className="label text-[9px]">
          Backend: Joorchin API · app {backendConfig.appId} · {backendConfig.serverUrl}
        </p>
      </div>
    </footer>
  );
}
