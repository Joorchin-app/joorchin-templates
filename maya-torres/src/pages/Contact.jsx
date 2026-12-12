import { useState } from "react";
import { createEntity, APP_ID} from "@/api/joorchin";
import Reveal from "@/components/Reveal";
import { useLang } from "@/content/i18n";
import { useSiteContact } from "@/lib/use-site-contact";

export default function Contact() {
  const { email, socials } = useSiteContact();
  const { d } = useLang();
  const f = d.contact.form;
  const [status, setStatus] = useState(""); // "" | "sent" | "error"
  const [pending, setPending] = useState(false);
  const configured = Boolean(APP_ID);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const values = new FormData(form);
    const payload = {
      name: String(values.get("name") ?? ""),
      message: String(values.get("message") ?? ""),
    };
    const email = String(values.get("email") ?? "").trim();
    if (email) payload.email = email;
    setPending(true);
    setStatus("");
    try {
      await createEntity("inquiry", payload);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  function reset() {
    setStatus("");
  }

  return (
    <>
      <section className="page-intro wrap">
        <p className="page-kicker">{d.contact.kicker}</p>
        <h1 className="page-title">
          {d.contact.titleA}
          <br />
          {d.contact.titleB}
          <em>{d.contact.titleEm}</em>
          {d.contact.titleTail}
        </h1>
        <div className="page-intro-row">
          <p>{d.contact.intro}</p>
          <div className="page-intro-meta">
            <span>{d.contact.meta1}</span>
            {email ? <span>{email}</span> : null}
          </div>
        </div>
      </section>

      <section className="wrap contact-grid">
        <div>
          {status !== "sent" ? (
            <form className="contact-form" action="#" method="post" noValidate onSubmit={submit}>
              <div className="field">
                <label htmlFor="name">
                  {f.name} <span className="req">{f.required}</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={f.namePh}
                  autoComplete="name"
                  required
                  maxLength={120}
                />
              </div>
              <div className="field">
                <label htmlFor="email">
                  {f.email} <span className="req">{f.required}</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder={f.emailPh}
                  autoComplete="email"
                  required
                  maxLength={200}
                />
              </div>
              <div className="field">
                <label htmlFor="message">
                  {f.message} <span className="req">{f.required}</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder={f.messagePh}
                  required
                  maxLength={2000}
                  rows={6}
                />
              </div>
              <div className="form-foot">
                <button className="btn btn--neon" type="submit" disabled={!configured || pending}>
                  {pending ? f.pending : f.submit} <span aria-hidden="true">→</span>
                </button>
                <p className="form-note">{!configured ? f.needsApp : f.note}</p>
              </div>
              {status === "error" ? (
                <p className="form-error" role="alert">
                  {f.errorFallback}
                </p>
              ) : null}
            </form>
          ) : (
            <div className="form-success" role="status" tabIndex={-1}>
              <span className="success-mark" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#101010"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 12.5l5.2 5.2L20 7" />
                </svg>
              </span>
              <h3>{f.successH}</h3>
              <p>{f.successP}</p>
              <button className="link-underline" type="button" onClick={reset}>
                {f.again} <span className="arr">→</span>
              </button>
            </div>
          )}
        </div>

        <aside className="contact-aside">
          <span className="availability">
            <span className="status-dot" aria-hidden="true" /> {d.contact.aside.availability}
          </span>

          <Reveal className="contact-block">
            <span className="label">{d.contact.aside.email}</span>
            {email ? (
              <a className="contact-big-link" href={`mailto:${email}`}>
                {email}
              </a>
            ) : (
              <span className="contact-big-link">{d.contact.aside.email}</span>
            )}
            <p>{d.contact.aside.emailDesc}</p>
          </Reveal>

          <Reveal className="contact-block" delay={0.06}>
            <span className="label">{d.contact.aside.studio}</span>
            <p className="contact-strong">{d.contact.aside.studioCity}</p>
            <p>{d.contact.aside.studioDesc}</p>
          </Reveal>

          <Reveal className="contact-block" delay={0.12}>
            <span className="label">{d.contact.aside.elsewhere}</span>
            <ul className="social-list">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.name} <span className="handle">{s.handle}</span>{" "}
                    <span className="arr" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>
    </>
  );
}
