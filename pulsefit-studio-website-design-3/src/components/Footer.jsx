import { APP_ID } from "@/api/joorchin";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { createEntity } from "@/api/joorchin.js";
import { useCopy } from "@/lib/copy.js";
import { STUDIO_CONTACT } from "@/content/gym.js";
import { Container } from "./ui.jsx";
import { FacebookIcon, InstagramIcon, PulseMark, TikTokIcon, YouTubeIcon } from "./icons.jsx";

const SOCIALS = [
  { name: "Instagram", Icon: InstagramIcon },
  { name: "TikTok", Icon: TikTokIcon },
  { name: "YouTube", Icon: YouTubeIcon },
  { name: "Facebook", Icon: FacebookIcon },
];

const LINKS = [
  { href: "#classes", key: "footer.links.classes" },
  { href: "#schedule", key: "footer.links.schedule" },
  { href: "#coaches", key: "footer.links.coaches" },
  { href: "#pricing", key: "footer.links.membership" },
  { href: "#results", key: "footer.links.results" },
  { href: "#book", key: "footer.links.book" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Footer() {
  const { t, locale, digits } = useCopy();
  const configured = Boolean(APP_ID);
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");
  const [inqName, setInqName] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqState, setInqState] = useState("idle");

  const subscribe = async (event) => {
    event.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setState("invalid");
      return;
    }
    if (!configured) {
      setState("error");
      return;
    }
    setState("sending");
    try {
      await createEntity("subscriber", { email: email.trim(), locale });
      setEmail("");
      setState("done");
    } catch (error) {
      console.warn("[newsletter] subscription failed", error);
      setState("error");
    }
  };

  const sendInquiry = async (event) => {
    event.preventDefault();
    const name = inqName.trim();
    const message = inqMessage.trim();
    if (!name || !message) {
      setInqState("invalid");
      return;
    }
    if (!configured) {
      setInqState("error");
      return;
    }
    setInqState("sending");
    try {
      await createEntity("inquiry", { name, message });
      setInqName("");
      setInqMessage("");
      setInqState("done");
    } catch (error) {
      console.warn("[inquiry] message failed", error);
      setInqState("error");
    }
  };

  return (
    <footer className="relative overflow-hidden bg-black pb-28 pt-14 md:pb-10">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="group inline-flex items-center gap-2.5" aria-label={t("nav.logo")}>
              <span className="grid size-10 -skew-x-12 place-items-center bg-blaze transition-colors duration-300 group-hover:bg-volt">
                <PulseMark className="size-6 skew-x-12 text-black" />
              </span>
              <span className="font-display text-2xl uppercase leading-none tracking-wide">{t("studio.name")}</span>
            </a>
            <p className="mt-5 max-w-xs leading-relaxed text-white/50">{t("footer.desc")}</p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ name, Icon }) => (
                <a
                  key={name}
                  href="#top"
                  aria-label={t("footer.social", { name })}
                  className="grid size-11 -skew-x-12 place-items-center border border-white/15 text-white/70 transition-colors hover:border-blaze hover:bg-blaze hover:text-black"
                >
                  <Icon className="size-[18px] skew-x-12" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-volt">{t("footer.explore")}</h4>
            <ul className="mt-5 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-cond text-base font-semibold uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-white">
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-volt">{t("footer.visit")}</h4>
            <address className="mt-5 not-italic leading-relaxed text-white/70">
              {t("studio.name")}
              <br />
              {t("studio.street")}
              <br />
              {t("studio.city")}
            </address>
            <ul className="mt-4 space-y-1 text-sm text-white/50">
              {t("studio.hours").map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <a href={`tel:${STUDIO_CONTACT.phoneHref}`} className="text-white/70 hover:text-volt" dir="ltr">
                {t("studio.phone")}
              </a>
              <span className="mx-2 text-white/25">/</span>
              <a href={`mailto:${STUDIO_CONTACT.emailHref}`} className="text-white/70 hover:text-volt" dir="ltr">
                {t("studio.email")}
              </a>
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-cond text-xs font-bold uppercase tracking-[0.28em] text-volt">{t("footer.drop")}</h4>
            <p className="mt-5 text-white/50">{t("footer.dropDesc")}</p>
            {state === "done" ? (
              <p role="status" className="mt-5 flex items-center gap-2 font-cond text-base font-bold uppercase tracking-[0.14em] text-volt">
                <Check className="size-5" strokeWidth={3} aria-hidden /> {t("footer.subscribed")}
              </p>
            ) : (
              <form onSubmit={subscribe} noValidate className="mt-5">
                <div className="flex">
                  <label htmlFor="newsletter" className="sr-only">
                    {t("footer.emailPh")}
                  </label>
                  <input
                    id="newsletter"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state !== "sending") setState("idle");
                    }}
                    placeholder={t("footer.emailPh")}
                    aria-invalid={state === "invalid"}
                    className="h-12 min-w-0 flex-1 border border-e-0 border-white/15 bg-white/5 px-4 text-white placeholder:text-white/30 focus:border-volt focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={state === "sending"}
                    aria-label={t("footer.subscribe")}
                    className="grid h-12 w-14 shrink-0 place-items-center bg-volt text-black transition-colors hover:bg-white disabled:opacity-60"
                  >
                    <ArrowRight className="size-5 rtl:-scale-x-100" strokeWidth={2.5} aria-hidden />
                  </button>
                </div>
                {state === "invalid" && <p role="alert" className="mt-2 text-sm text-blaze">{t("footer.invalid")}</p>}
                {state === "error" && <p role="alert" className="mt-2 text-sm text-blaze">{t("footer.failed")}</p>}
              </form>
            )}
            {inqState === "done" ? (
              <p role="status" className="mt-6 flex items-center gap-2 font-cond text-base font-bold uppercase tracking-[0.14em] text-volt">
                <Check className="size-5" strokeWidth={3} aria-hidden /> {t("footer.inquirySent")}
              </p>
            ) : (
              <form onSubmit={sendInquiry} className="mt-6">
                <label htmlFor="inquiry-name" className="sr-only">
                  {t("footer.inquiryName")}
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={inqName}
                  onChange={(e) => {
                    setInqName(e.target.value);
                    if (inqState !== "sending") setInqState("idle");
                  }}
                  placeholder={t("footer.inquiryName")}
                  className="h-11 w-full border border-white/15 bg-white/5 px-4 text-white placeholder:text-white/30 focus:border-volt focus:outline-none"
                />
                <label htmlFor="inquiry-message" className="sr-only">
                  {t("footer.inquiryMessage")}
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  value={inqMessage}
                  onChange={(e) => {
                    setInqMessage(e.target.value);
                    if (inqState !== "sending") setInqState("idle");
                  }}
                  placeholder={t("footer.inquiryMessage")}
                  className="mt-2 w-full border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:border-volt focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={inqState === "sending"}
                  className="mt-2 h-11 bg-blaze px-5 font-cond text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-volt hover:text-black disabled:opacity-60"
                >
                  {t("footer.inquirySend")}
                </button>
                {inqState === "invalid" && <p role="alert" className="mt-2 text-sm text-blaze">{t("footer.invalid")}</p>}
                {inqState === "error" && <p role="alert" className="mt-2 text-sm text-blaze">{t("footer.failed")}</p>}
              </form>
            )}
          </div>
        </div>
      </Container>

      <div aria-hidden className="mt-14 select-none whitespace-nowrap text-center font-display text-[21vw] uppercase leading-[0.8] text-outline-faint">
        {t("studio.name")}
      </div>

      <Container>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {digits(new Date().getFullYear())} {t("studio.name")}. {t("footer.rights")}
          </p>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-white">
              {t("footer.privacy")}
            </a>
            <a href="#top" className="hover:text-white">
              {t("footer.terms")}
            </a>
            <a href="#top" className="hover:text-white">
              {t("footer.waiverLink")}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
