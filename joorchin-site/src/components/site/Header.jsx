import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Download, Menu, X } from "lucide-react";
import { useSite } from "./locale";
import { LanguageSwitch } from "./LanguageSwitch";
import { ActionButton } from "./ui";
import { SECTION_IDS, useGoToSection, useScrollSpy } from "./nav";
import { useResumeDownload } from "@/lib/resume";
import { cn } from "@/lib/utils";

const navLinkClass =
  "relative text-sm font-medium transition-colors duration-200 hover:text-ink after:absolute after:-bottom-1.5 after:start-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 after:ease-out rtl:after:origin-right hover:after:scale-x-100";

export function Header() {
  const { c, locale } = useSite();
  const goToSection = useGoToSection();
  const active = useScrollSpy(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [downloaded, download] = useResumeDownload();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route or language changes.
  useEffect(() => {
    setOpen(false);
  }, [locale]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
          scrolled || open ? "border-line bg-paper" : "border-transparent bg-transparent"
        )}
      >
        <div className="site-container flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link
            to="/"
            aria-label={`${c.meta.name}, ${c.nav.home}`}
            onClick={() => setOpen(false)}
            className="font-display text-[1.375rem] leading-none tracking-[-0.02em] text-ink rtl:tracking-normal"
          >
            {locale === "fa" ? <span dir="rtl">{c.meta.name}</span> : c.meta.name}
            <span className="text-clay">.</span>
          </Link>

          <nav aria-label={c.nav.primary} className="hidden items-center gap-9 lg:flex">
            {SECTION_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => goToSection(id)}
                aria-current={active === id ? "true" : undefined}
                className={cn(navLinkClass, active === id ? "text-ink after:scale-x-100" : "text-ink-soft")}
              >
                {c.nav[id]}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <LanguageSwitch />
            <button
              type="button"
              onClick={download}
              className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink-soft transition-colors duration-200 hover:bg-cream hover:text-ink"
            >
              {downloaded ? <Check className="text-moss" /> : <Download />}
              <span aria-live="polite">{downloaded ? c.nav.resumeSaved : c.nav.resume}</span>
            </button>
            <ActionButton size="md" onClick={() => goToSection("contact")}>
              {c.nav.letsTalk}
            </ActionButton>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitch />
            <button
              ref={menuButtonRef}
              type="button"
              className="-me-2 flex h-11 w-11 items-center justify-center rounded-full text-ink transition-[background-color,transform] duration-200 hover:bg-cream active:scale-95"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? c.nav.closeMenu : c.nav.openMenu}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu sits outside the header so its fixed positioning is viewport-relative. */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper transition-[opacity,visibility] duration-300 ease-out lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <nav aria-label={c.nav.mobile} className="site-container pb-10 pt-4">
          <ul>
            {SECTION_IDS.map((id, index) => (
              <li key={id} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-baseline justify-between py-5 text-start"
                  onClick={() => {
                    setOpen(false);
                    goToSection(id);
                  }}
                >
                  <span className="font-display text-[2.5rem] leading-none tracking-[-0.02em] text-ink rtl:tracking-normal">
                    {c.nav[id]}
                  </span>
                  <span className="eyebrow tabular-nums text-stone">{locale === "fa" ? `۰${index + 1}` : `0${index + 1}`}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-6">
            <a
              href={`mailto:${c.meta.email}`}
              className="font-display text-2xl leading-tight tracking-[-0.01em] text-ink underline decoration-line decoration-2 underline-offset-8 transition-colors duration-200 hover:decoration-clay rtl:tracking-normal"
            >
              {c.meta.email}
            </a>
            <ul className="flex flex-wrap gap-2">
              {c.contact.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
            <ActionButton
              variant="secondary"
              size="lg"
              className="w-full"
              icon={downloaded ? <Check /> : <Download />}
              iconPosition="left"
              onClick={download}
            >
              {downloaded ? c.nav.resumeSaved : c.nav.resumeFile}
            </ActionButton>
          </div>
        </nav>
      </div>
    </>
  );
}
