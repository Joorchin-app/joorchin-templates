import {
  BadgeCheck,
  Clock,
  Headphones,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCcw,
  Send,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useStorefront } from "@/api/plugins/ecommerce";
import { FOOTER } from "@/content/petcare";
import { SHOP_ENABLED } from "./hooks";
import { BrandLogo } from "./BrandLogo";

const SOCIAL_ICONS = { instagram: Instagram, telegram: Send, whatsapp: MessageCircle };
const TRUST_ICONS = { shield: ShieldCheck, badge: BadgeCheck, truck: Truck, refresh: RefreshCcw };

const persianYear = () =>
  new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date());

/**
 * Four-column editorial footer on Pure White surface with subtle outline-variant borders.
 */
export function Footer() {
  const storefront = useStorefront({}, { enabled: SHOP_ENABLED });
  const settings = SHOP_ENABLED ? storefront.data?.settings || null : null;
  const phone = settings?.contactPhone || "";
  const email = settings?.contactEmail || "";
  const address = settings?.address || "";

  return (
    <footer
      id="site-footer"
      data-joorchin-site-footer="1"
      className="border-t border-light-outline-variant bg-light-surface-container-lowest"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-light-outline-variant pb-8 md:grid-cols-4">
          <div className="flex flex-col gap-3">
            <BrandLogo />
            <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant">{FOOTER.bio}</p>
            <ul className="flex items-center gap-2 pt-1">
              {FOOTER.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || Instagram;
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className="flex size-9 items-center justify-center rounded-full bg-light-surface-container text-light-on-surface transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary"
                    >
                      <Icon aria-hidden className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label={FOOTER.quickLinksTitle}>
            <h2 className="mb-3 font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
              {FOOTER.quickLinksTitle}
            </h2>
            <ul className="space-y-2 font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              {FOOTER.quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link to={link.href} className="transition-colors duration-150 hover:text-light-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
              {FOOTER.supportTitle}
            </h2>
            <ul className="space-y-2.5 font-body text-[12px] leading-[18px] text-light-on-surface-variant">
              {phone ? (
                <li className="flex items-center gap-2">
                  <Phone aria-hidden className="size-4 shrink-0 text-light-primary" />
                  <a href={`tel:${phone}`} dir="ltr" className="tabular-nums transition-colors hover:text-light-primary">
                    {phone}
                  </a>
                </li>
              ) : null}
              {email ? (
                <li className="flex items-center gap-2">
                  <Mail aria-hidden className="size-4 shrink-0 text-light-primary" />
                  <a href={`mailto:${email}`} dir="ltr" className="transition-colors hover:text-light-primary">
                    {email}
                  </a>
                </li>
              ) : null}
              {address ? (
                <li className="flex items-start gap-2">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-light-primary" />
                  <span>{address}</span>
                </li>
              ) : null}
              <li className="flex items-center gap-2">
                <Clock aria-hidden className="size-4 shrink-0 text-light-primary" />
                <span>{FOOTER.support.hours}</span>
              </li>
              <li className="flex items-center gap-2">
                <Headphones aria-hidden className="size-4 shrink-0 text-light-primary" />
                <span>{FOOTER.support.channels}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-title text-[16px] leading-[22px] font-semibold text-light-on-surface">
              {FOOTER.trustTitle}
            </h2>
            <ul className="grid grid-cols-2 gap-2">
              {FOOTER.trust.map((item) => {
                const Icon = TRUST_ICONS[item.icon] || ShieldCheck;
                return (
                  <li
                    key={item.id}
                    className="flex flex-col items-center rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3 text-center"
                  >
                    <Icon aria-hidden className="mb-1 size-5 text-light-primary" />
                    <span className="font-label text-[12px] leading-[16px] font-semibold text-light-on-surface">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div data-joorchin-footer-utility="1" className="border-t border-light-outline-variant bg-light-surface-container-low">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 font-body text-[12px] leading-[18px] text-light-on-surface-variant sm:px-8">
          <p>
            © {persianYear()} {FOOTER.copyright}
          </p>
          <ul className="flex items-center gap-4">
            {FOOTER.legal.map((link) => (
              <li key={link.label}>
                <Link to={link.href} className="transition-colors duration-150 hover:text-light-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
