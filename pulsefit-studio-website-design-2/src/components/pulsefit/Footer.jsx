import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "./ui.jsx";
import { FacebookIcon, InstagramIcon, Logo, TikTokIcon, YouTubeIcon } from "./icons.jsx";
import { createEntity } from "@/api/joorchin";
import { useSite } from "@/lib/pulsefit/data.js";
import { fmt } from "@/lib/pulsefit/i18n.jsx";

const SOCIALS = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "TikTok", Icon: TikTokIcon },
  { label: "YouTube", Icon: YouTubeIcon },
  { label: "Facebook", Icon: FacebookIcon },
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Footer() {
  const { t, f, lang } = useSite();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);
  const [inqName, setInqName] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqPending, setInqPending] = useState(false);
  const [inqDone, setInqDone] = useState(false);
  const [inqError, setInqError] = useState("");
  const links = [
    { href: "#classes", label: t.nav.classes },
    { href: "#schedule", label: t.nav.schedule },
    { href: "#coaches", label: t.nav.coaches },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#results", label: t.nav.results },
    { href: "#book", label: t.mobileBar.title },
  ];

  const subscribe = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(t.footer.invalidEmail);
      return;
    }
    setError("");
    setPending(true);
    try {
      await createEntity("subscriber", { email: email.trim(), language: lang });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setPending(false);
    }
  };

  const sendInquiry = async (e) => {
    e.preventDefault();
    const name = inqName.trim();
    const message = inqMessage.trim();
    if (!name || !message) {
      setInqError(t.footer.inquiryName);
      return;
    }
    setInqError("");
    setInqPending(true);
    try {
      await createEntity("inquiry", { name, message });
      setInqDone(true);
      setInqName("");
      setInqMessage("");
    } catch (err) {
      setInqError(err instanceof Error ? err.message : String(err));
    } finally {
      setInqPending(false);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-black pb-28 pt-14 md:pb-10">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-white/50">{t.footer.about}</p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ label, Icon }) => (
                <a key={label} href="#top" onClick={(e) => e.preventDefault()} aria-label={`PulseFit Studio · ${label}`} className="grid size-11 -skew-x-12 place-items-center border border-white/15 text-white/70 transition-colors hover:border-blaze hover:bg-blaze hover:text-black">
                  <Icon className="size-[18px] skew-x-12" />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h4 className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-volt">{t.footer.explore}</h4>
            <ul className="mt-5 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-cond text-base font-semibold uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h4 className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-volt">{t.footer.visit}</h4>
            <address className="mt-5 not-italic leading-relaxed text-white/70">
              PulseFit Studio
              <br />
              {t.studio.street}
              <br />
              {t.studio.city}
            </address>
            <ul className="mt-4 space-y-1 text-sm text-white/50">
              {t.studio.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm" lang="en">
              <a href={`tel:${t.studio.phoneHref}`} className="text-white/70 hover:text-volt">
                {t.studio.phone}
              </a>
              <span className="mx-2 text-white/25">/</span>
              <a href={`mailto:${t.studio.email}`} className="text-white/70 hover:text-volt">
                {t.studio.email}
              </a>
            </p>
          </div>
          <div className="lg:col-span-3">
            <h4 className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-volt">{t.footer.drop}</h4>
            <p className="mt-5 text-white/50">{t.footer.dropText}</p>
            {done ? (
              <p className="mt-5 flex items-center gap-2 font-cond text-base font-bold uppercase tracking-[0.14em] text-volt" role="status">
                <Check className="size-5" strokeWidth={3} /> {t.footer.subscribed}
              </p>
            ) : (
              <form onSubmit={subscribe} noValidate className="mt-5">
                <div className="flex">
                  <label htmlFor="newsletter" className="sr-only">
                    {t.booking.email}
                  </label>
                  <input id="newsletter" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.footer.emailPh} aria-invalid={!!error} className="h-12 min-w-0 flex-1 border border-e-0 border-white/15 bg-white/5 px-4 text-white placeholder:text-white/30 focus:border-volt focus:outline-none" />
                  <button type="submit" aria-label={t.footer.subscribe} disabled={pending} className="grid h-12 w-14 shrink-0 place-items-center bg-volt text-black transition-colors hover:bg-white disabled:opacity-60">
                    <ArrowRight className="size-5 rtl:-scale-x-100" strokeWidth={2.5} />
                  </button>
                </div>
                {error && <p className="mt-2 text-sm text-blaze">{error}</p>}
              </form>
            )}
            {inqDone ? (
              <p className="mt-6 flex items-center gap-2 font-cond text-base font-bold uppercase tracking-[0.14em] text-volt" role="status">
                <Check className="size-5" strokeWidth={3} /> {t.footer.inquirySent}
              </p>
            ) : (
              <form onSubmit={sendInquiry} className="mt-6">
                <label htmlFor="inquiry-name" className="sr-only">
                  {t.footer.inquiryName}
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={inqName}
                  onChange={(e) => setInqName(e.target.value)}
                  placeholder={t.footer.inquiryName}
                  className="h-11 w-full border border-white/15 bg-white/5 px-4 text-white placeholder:text-white/30 focus:border-volt focus:outline-none"
                />
                <label htmlFor="inquiry-message" className="sr-only">
                  {t.footer.inquiryMessage}
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={inqMessage}
                  onChange={(e) => setInqMessage(e.target.value)}
                  placeholder={t.footer.inquiryMessage}
                  className="mt-2 w-full border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-volt focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={inqPending}
                  className="mt-2 h-11 bg-blaze px-5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-volt hover:text-black disabled:opacity-60"
                >
                  {t.footer.inquirySend}
                </button>
                {inqError && <p className="mt-2 text-sm text-blaze">{inqError}</p>}
              </form>
            )}
          </div>
        </div>
      </Container>
      <div aria-hidden className="mt-14 select-none whitespace-nowrap text-center font-display text-[21vw] uppercase leading-[0.8] text-outline-faint" lang="en">
        PulseFit
      </div>
      <Container>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{fmt(t.footer.rights, { year: f.year() })}</p>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-white">
              {t.footer.privacy}
            </a>
            <a href="#top" className="hover:text-white">
              {t.footer.terms}
            </a>
            <a href="#top" className="hover:text-white">
              {t.footer.waiver}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
