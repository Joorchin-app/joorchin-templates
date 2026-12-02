import { useEffect, useState, type MouseEvent } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { scrollToId } from "@/lib/dom";
import { Button } from "./ui/Button";
import { Logo } from "./ui/Logo";

const LINKS = [
  { id: "classes", label: "Classes" },
  { id: "schedule", label: "Schedule" },
  { id: "coaches", label: "Coaches" },
  { id: "pricing", label: "Pricing" },
  { id: "stories", label: "Results" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Solid bar once the page has moved
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently crossing the middle of the viewport
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = ["top", ...LINKS.map((l) => l.id), "book"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? "" : entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, []);

  // Lock the page behind the mobile menu; Escape closes it
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Never leave the mobile menu open after growing to desktop width
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const go = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    scrollToId(id);
  };

  const book = () => {
    setOpen(false);
    document.body.style.overflow = "";
    scrollToId("book");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-bone/10 bg-ink/90 backdrop-blur-md" : "border-transparent bg-transparent"
      )}
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((link) => {
            const current = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={go(link.id)}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "relative py-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-200 hover:text-bone",
                  current ? "text-bone" : "text-bone/65"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-lime transition-transform duration-300",
                    current ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button size="sm" className="hidden sm:inline-flex" onClick={book}>
            Free Class
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-items-center text-bone transition-colors duration-200 hover:text-lime lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-ink transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!open}
      >
        <nav className="container-x flex min-h-full flex-col pt-4" aria-label="Mobile">
          {LINKS.map((link, index) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={go(link.id)}
              tabIndex={open ? 0 : -1}
              className="display flex items-center justify-between border-b border-bone/10 py-4 text-5xl text-bone transition-colors duration-200 active:text-lime"
            >
              <span>{link.label}</span>
              <span className="font-body text-xs font-bold tracking-[0.3em] text-mist">0{index + 1}</span>
            </a>
          ))}
          <div className="mt-auto pb-10 pt-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-lime">First class is free</p>
            <Button size="lg" className="mt-4 w-full" onClick={book}>
              Claim Your Free Class
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
