import { useEffect, useState } from "react";
import { NAV, CREDENTIALS } from "@/data/seed";
import { Monogram, useActiveSection } from "@/components/ui";
import { getStatus, onStatus, subscribe, backendConfig, type BackendStatus } from "@/lib/backend";

const RAIL = [{ id: "top", n: "01", label: "Top" }, ...NAV];

/* --------------------------------------------------------------- header */

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-paper/95 backdrop-blur transition-colors ${
          scrolled ? "border-ink" : "border-rule"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:pl-24 lg:pr-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Halftime Strength, home">
            <Monogram className="h-9 w-9" />
            <span className="leading-none">
              <span className="display block text-[1.05rem]">Halftime Strength</span>
              <span className="label block text-warm">Coach Dara Osei · SE1</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="label text-ink/70 transition-colors hover:text-flame"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#book"
              className="label hidden bg-ink px-5 py-3 text-paper transition-colors hover:bg-flame sm:inline-block"
            >
              Book a call
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="label border border-ink px-3 py-3 lg:hidden"
              aria-expanded={open}
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-ink text-paper lg:hidden">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <span className="label text-paper/60">Index</span>
            <button type="button" className="label border border-paper/40 px-3 py-2" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav className="flex flex-col px-4 pt-4 sm:px-6">
            {RAIL.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 border-b border-paper/15 py-4"
              >
                <span className="label tnum text-flame">{item.n}</span>
                <span className="display text-[2.2rem]">{item.label}</span>
              </a>
            ))}
          </nav>
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="label mt-8 block bg-flame px-6 py-4 text-center text-paper"
          >
            Book the free call
          </a>
        </div>
      )}
    </>
  );
}

/* ----------------------------------------------------------------- rail */

export function Rail() {
  const active = useActiveSection(RAIL.map((r) => r.id));
  return (
    <aside
      className="fixed left-0 top-16 bottom-0 z-40 hidden w-16 flex-col justify-between border-r border-rule bg-paper py-6 lg:flex"
      aria-label="Section index"
    >
      <ul className="flex flex-col items-center gap-1">
        {RAIL.map((item) => {
          const on = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                title={item.label}
                className={`tnum group relative flex h-10 w-16 items-center justify-center text-[0.7rem] font-semibold tracking-[0.14em] transition-colors ${
                  on ? "text-flame" : "text-warm hover:text-ink"
                }`}
              >
                {item.n}
                <span
                  className={`absolute right-0 h-6 w-[3px] transition-all ${
                    on ? "bg-flame" : "bg-transparent group-hover:bg-rule"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-col items-center gap-3">
        <span
          className="label whitespace-nowrap text-warm"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          Bermondsey · London
        </span>
        <span className="h-8 w-px bg-rule" />
      </div>
    </aside>
  );
}

/* --------------------------------------------------------------- status */

export function BackendBadge({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<BackendStatus>(getStatus());
  useEffect(() => onStatus(setStatus), []);
  const live = status === "live";
  return (
    <span
      className={`label inline-flex items-center gap-2 border px-3 py-2 ${
        live ? "border-flame/50 text-flame" : "border-paper/30 text-paper/60"
      } ${className}`}
      title={`Joorchin backend · ${backendConfig.appId}`}
    >
      <span
        className={`inline-block h-2 w-2 rounded-full ${
          status === "connecting" ? "bg-warm" : live ? "bg-flame" : "bg-paper/50"
        }`}
      />
      Joorchin · {live ? "live" : status === "connecting" ? "connecting" : "demo data"}
    </span>
  );
}

/* --------------------------------------------------------------- footer */

export function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [note, setNote] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setState("busy");
    const res = await subscribe(email, "footer-newsletter");
    setNote(res.message);
    setState("done");
  }

  return (
    <footer className="border-t border-ink bg-ink text-paper">
      <div className="px-4 py-14 sm:px-6 lg:pl-24 lg:pr-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center bg-paper">
                <Monogram className="h-10 w-10" />
              </span>
              <span className="display text-[1.6rem]">Halftime Strength</span>
            </div>
            <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-paper/70">
              1:1 strength coaching for people who want a number to move. Written by hand,
              reviewed every week, measured every twelve.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/60">
              {CREDENTIALS.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-flame" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="label text-flame">Find us</h3>
            <address className="mt-4 space-y-1 text-sm not-italic text-paper/70">
              <p>Unit 7, Ossory Road</p>
              <p>Bermondsey, London SE1 5AN</p>
              <p className="pt-3">
                <a className="hover:text-flame" href="mailto:dara@halftimestrength.co.uk">
                  dara@halftimestrength.co.uk
                </a>
              </p>
              <p>
                <a className="hover:text-flame" href="tel:+442079460188">
                  +44 20 7946 0188
                </a>
              </p>
            </address>
            <div className="mt-6 flex gap-4 text-sm">
              {["Instagram", "Strava", "YouTube"].map((s) => (
                <a key={s} href="#top" className="label text-paper/60 hover:text-flame">
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="label text-flame">The Monday note</h3>
            <p className="mt-4 text-sm text-paper/70">
              One programming idea, one client case, every Monday at 6am. No hype, unsubscribe
              whenever.
            </p>
            {state === "done" ? (
              <p className="mt-5 border border-flame/50 px-4 py-4 text-sm text-paper">
                <span className="label block text-flame">Subscribed</span>
                {note}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <label className="sr-only" htmlFor="footer-email">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 border border-paper/30 bg-transparent px-4 py-3 text-sm text-paper placeholder:text-paper/40 focus:border-flame"
                />
                <button
                  type="submit"
                  disabled={state === "busy"}
                  className="label bg-flame px-5 py-3 text-paper transition-opacity disabled:opacity-60"
                >
                  {state === "busy" ? "Sending…" : "Join"}
                </button>
              </form>
            )}
            <div className="mt-6">
              <BackendBadge />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/20 pt-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Halftime Strength Ltd · Company no. 11284497</p>
          <p className="tnum">
            Built on Joorchin · app {backendConfig.appId} · {backendConfig.serverUrl}
          </p>
        </div>
      </div>
    </footer>
  );
}
