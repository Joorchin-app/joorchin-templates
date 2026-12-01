import { useState, type FormEvent, type ReactNode } from "react";
import { Mail } from "lucide-react";
import { goToSection, Link } from "@/lib/router";
import { useStore } from "@/lib/store";
import { fmt, useT } from "@/lib/i18n";
import { COURSES } from "@/data/courses";
import { PATHS } from "@/data/paths";
import { Button, Logo } from "@/components/ui";

/* Brand glyphs drawn to match the 2px rounded line style of the rest of the icon set */
function SocialIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <SocialIcon>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </SocialIcon>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <SocialIcon>
        <path d="M4 4l16 16" />
        <path d="M20 4L4 20" />
      </SocialIcon>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <SocialIcon>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </SocialIcon>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <SocialIcon>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </SocialIcon>
    ),
  },
];

export function Footer() {
  const { t, l } = useT();
  const { notify } = useStore();
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notify(t("footer.toastInvalid"), "info");
      return;
    }
    notify(t("footer.toastSubscribed"));
    setEmail("");
  };

  const linkClass = "cursor-pointer text-start text-[15px] text-ink-500 transition-colors hover:text-brand-700";

  return (
    <footer className="border-t-2 border-ink-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-8 xl:gap-10">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed text-ink-500">{t("footer.about")}</p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink-200 text-ink-500 transition-colors hover:border-brand-400 hover:text-brand-700"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase text-ink-900">{t("footer.courses")}</h4>
          <ul className="mt-4 space-y-2.5">
            {COURSES.map((c) => (
              <li key={c.slug}>
                <Link to={`/course/${c.slug}`} className={linkClass}>
                  {l(c.title)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase text-ink-900">{t("footer.learn")}</h4>
          <ul className="mt-4 space-y-2.5">
            {PATHS.map((p) => (
              <li key={p.id}>
                <Link to={`/paths/${p.slug}`} className={linkClass}>
                  {fmt(t("footer.pathItem"), { name: t(`pathName.${p.id}`) })}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/courses" className={linkClass}>
                {t("footer.allCourses")}
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className={linkClass}>
                {t("footer.dashboard")}
              </Link>
            </li>
            <li>
              <button type="button" onClick={() => goToSection("guarantee")} className={linkClass}>
                {t("footer.guarantee")}
              </button>
            </li>
            <li>
              <a href="mailto:hello@skillforge.academy" className={`${linkClass} inline-flex max-w-full items-center gap-1.5`} dir="ltr">
                <Mail size={15} className="shrink-0" /> <span className="break-all">hello@skillforge.academy</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold uppercase text-ink-900">{t("footer.loopTitle")}</h4>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-500">{t("footer.loopText")}</p>
          <form onSubmit={subscribe} className="mt-4 flex gap-2">
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("footer.emailPlaceholder")}
              aria-label={t("footer.emailLabel")}
              className="h-12 w-0 min-w-0 flex-1 rounded-full border-2 border-ink-200 bg-white px-4 text-start text-[15px] font-semibold text-ink-900 outline-none transition-colors placeholder:text-ink-300 focus:border-brand-400"
            />
            <Button type="submit">{t("footer.subscribe")}</Button>
          </form>
        </div>
      </div>
      <div className="border-t-2 border-ink-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm text-ink-400 sm:px-8 md:flex-row">
          <span>{t("footer.rights")}</span>
          <span className="font-semibold">{t("footer.line")}</span>
        </div>
      </div>
    </footer>
  );
}
