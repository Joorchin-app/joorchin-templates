import { ArrowDownLeft } from "lucide-react";
import { useSiteLanguage } from "@/site/lib/i18n";

export default function PageHeader({ eyebrow, title, body, aside, tone = "light" }) {
  const { dir } = useSiteLanguage();
  return (
    <section className={`page-heading ${tone === "dark" ? "page-heading-dark" : ""}`} dir={dir}>
      <div className="page-heading-inner">
        <div className="page-heading-copy">
          {eyebrow ? <p className="section-kicker">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {body ? <p className="page-heading-body">{body}</p> : null}
        </div>
        {aside ? <div className="page-heading-aside">{aside}</div> : (
          <span className="page-heading-mark" aria-hidden="true"><ArrowDownLeft size={32} /></span>
        )}
      </div>
    </section>
  );
}
