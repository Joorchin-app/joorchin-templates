import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { STUDIO } from "@/data/content";
import { Logo } from "./ui/Logo";

const SECTIONS = [
  { id: "classes", label: "Classes" },
  { id: "schedule", label: "Schedule" },
  { id: "coaches", label: "Coaches" },
  { id: "pricing", label: "Pricing" },
  { id: "stories", label: "Results" },
  { id: "book", label: "Free class" },
];

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "PulseFit Studio on Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "PulseFit Studio on YouTube",
    href: "https://www.youtube.com/",
    icon: (
      <>
        <path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink-900 pb-24 md:pb-0">
      <div className="flex h-1.5" aria-hidden>
        <span className="w-1/4 bg-neon" />
        <span className="flex-1 bg-lime" />
      </div>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
            A boutique gym for people who want to be coached, not just checked in. HIIT, yoga and strength in the heart of
            Williamsburg.
          </p>
          <div className="mt-6 flex gap-2">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
                className="grid h-11 w-11 place-items-center border border-bone/20 text-bone/80 transition-colors duration-200 hover:border-lime hover:text-lime"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="display text-2xl text-bone">Visit</h4>
          <ul className="mt-5 space-y-4 text-sm text-mist">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <span>
                {STUDIO.street}
                <br />
                {STUDIO.city}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-lime" />
              <a href={STUDIO.phoneHref} className="transition-colors duration-200 hover:text-bone">
                {STUDIO.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-lime" />
              <a href={`mailto:${STUDIO.email}`} className="transition-colors duration-200 hover:text-bone">
                {STUDIO.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="display text-2xl text-bone">Hours</h4>
          <dl className="mt-5 space-y-4 text-sm">
            {STUDIO.hours.map((row) => (
              <div key={row.days}>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-mist">{row.days}</dt>
                <dd className="mt-1 text-bone">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h4 className="display text-2xl text-bone">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-mist transition-colors duration-200 hover:text-lime"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="display pointer-events-none select-none text-center text-[clamp(4rem,25vw,22rem)] leading-[0.8] text-bone/[0.06]"
        style={{ maskImage: "linear-gradient(to bottom, black 10%, transparent 95%)", WebkitMaskImage: "linear-gradient(to bottom, black 10%, transparent 95%)" }}
        aria-hidden
      >
        PulseFit
      </div>

      <div className="border-t border-bone/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 PulseFit Studio. All rights reserved.</span>
          <span>Showing up is the only shortcut.</span>
        </div>
      </div>
    </footer>
  );
}
