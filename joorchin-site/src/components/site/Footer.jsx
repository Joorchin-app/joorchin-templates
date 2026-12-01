import { ArrowUp, ArrowUpRight, Check, Download } from "lucide-react";
import { useSite } from "./locale";
import { ActionButton, SocialIcon } from "./ui";
import { SECTION_IDS, useGoToSection, useLisbonTime } from "./nav";
import { useResumeDownload } from "@/lib/resume";
import { cn } from "@/lib/utils";

const linkClass = "inline-flex items-center gap-1.5 text-paper/75 transition-colors duration-200 hover:text-paper";

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="eyebrow text-mist">{title}</h2>
      <ul className="mt-4 grid gap-2.5 text-sm">{children}</ul>
    </div>
  );
}

export function Footer() {
  const { c, locale } = useSite();
  const goToSection = useGoToSection();
  const time = useLisbonTime();
  const [downloaded, download] = useResumeDownload();
  const numericTime = locale === "fa" ? time.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : time;

  return (
    <footer className="bg-ink text-paper">
      <div className="site-container pt-20 lg:pt-28">
        <a href={`mailto:${c.meta.email}`} className="group grid items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <span className="font-display text-[clamp(2.5rem,9vw,7.5rem)] leading-[0.96] tracking-[-0.03em] text-paper lg:col-span-9 rtl:tracking-normal rtl:leading-[1.15]">
            {c.footer.ctaTitle} <em className="text-clay-light">{c.footer.ctaAccent}</em>
          </span>
          <span className="inline-flex items-center gap-4 lg:col-span-3 lg:justify-self-end">
            <span dir="ltr" className="text-base text-paper/75 transition-colors duration-200 group-hover:text-paper">
              {c.meta.email}
            </span>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-paper/25 text-paper transition-[background-color,border-color,transform] duration-300 ease-out group-hover:-translate-y-1 group-hover:border-clay group-hover:bg-clay group-hover:rtl:translate-x-[-4px] group-hover:ltr:translate-x-1">
              <ArrowUpRight size={22} className="rtl:-scale-x-100" />
            </span>
          </span>
        </a>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line-dark pt-10 md:grid-cols-4 lg:mt-20">
          <FooterColumn title={c.footer.navigate}>
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <button type="button" onClick={() => goToSection(id)} className={linkClass}>
                  {c.nav[id]}
                </button>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title={c.footer.elsewhere}>
            {c.contact.socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  {social.name}
                  <ArrowUpRight size={14} className="rtl:-scale-x-100" />
                </a>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title={c.footer.downloads}>
            <li>
              <button type="button" onClick={download} className={linkClass}>
                {downloaded ? <Check size={16} className="text-moss-light" /> : <Download size={16} />}
                <span aria-live="polite">{downloaded ? c.nav.resumeSaved : `${c.nav.resume} (PDF)`}</span>
              </button>
            </li>
            <li>
              <a href={`mailto:${c.meta.email}?subject=${encodeURIComponent(c.form.label)}`} className={linkClass}>
                {c.footer.emailMe}
              </a>
            </li>
          </FooterColumn>

          <FooterColumn title={c.footer.studio}>
            {c.footer.address.map((line) => (
              <li key={line} className="text-paper/75">
                {line}
              </li>
            ))}
            {numericTime ? (
              <li className="tabular-nums text-paper/75">
                {c.footer.lisbonTime}{" "}
                <span dir="ltr" className="text-paper">
                  {numericTime}
                </span>
              </li>
            ) : null}
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark py-6 text-xs text-mist">
          <p>{c.footer.copyright}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={cn("group inline-flex items-center gap-2 rounded-full px-1 text-xs font-medium text-paper/75 transition-colors duration-200 hover:text-paper")}
          >
            {c.nav.backToTop}
            <ArrowUp size={16} className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
