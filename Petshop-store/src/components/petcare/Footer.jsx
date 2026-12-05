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
 * Four-column footer (DESIGN.md §4.12).
 *
 * Phone, email and address are only shown when the store's own settings
 * provide them — the page never invents contact details. The markers on the
 * footer and its utility row are where the platform mounts its attribution.
 */
export function Footer() {
  const storefront = useStorefront({}, { enabled: SHOP_ENABLED });
  const settings = SHOP_ENABLED ? storefront.data?.settings || null : null;
  const phone = settings?.contactPhone || "";
  const email = settings?.contactEmail || "";
  const address = settings?.address || "";

  return (
    <footer id="site-footer" data-joorchin-site-footer="1" className="border-t border-cream-300 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <BrandLogo />
            <p className="mt-4 text-sm leading-7 text-muted">{FOOTER.bio}</p>
            <ul className="mt-5 flex items-center gap-2">
              {FOOTER.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || Instagram;
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      className="grid size-10 place-items-center rounded-full border border-cream-300 bg-cream-50 text-ink transition-colors hover:border-orange hover:bg-orange-light hover:text-orange-ink"
                    >
                      <Icon aria-hidden className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label={FOOTER.quickLinksTitle}>
            <h2 className="text-base font-black text-ink">{FOOTER.quickLinksTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER.quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link to={link.href} className="text-sm text-muted transition-colors hover:text-orange-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-base font-black text-ink">{FOOTER.supportTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {phone ? (
                <li className="flex items-center gap-2.5">
                  <Phone aria-hidden className="size-4 shrink-0 text-orange-ink" />
                  <a href={`tel:${phone}`} dir="ltr" className="transition-colors hover:text-orange-ink">
                    {phone}
                  </a>
                </li>
              ) : null}
              {email ? (
                <li className="flex items-center gap-2.5">
                  <Mail aria-hidden className="size-4 shrink-0 text-orange-ink" />
                  <a href={`mailto:${email}`} dir="ltr" className="transition-colors hover:text-orange-ink">
                    {email}
                  </a>
                </li>
              ) : null}
              {address ? (
                <li className="flex items-start gap-2.5">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-orange-ink" />
                  <span>{address}</span>
                </li>
              ) : null}
              <li className="flex items-center gap-2.5">
                <Clock aria-hidden className="size-4 shrink-0 text-orange-ink" />
                <span>{FOOTER.support.hours}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Headphones aria-hidden className="size-4 shrink-0 text-orange-ink" />
                <span>{FOOTER.support.channels}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-black text-ink">{FOOTER.trustTitle}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {FOOTER.trust.map((item) => {
                const Icon = TRUST_ICONS[item.icon] || ShieldCheck;
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-2 rounded-2xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-bold text-ink"
                  >
                    <Icon aria-hidden className="size-4 shrink-0 text-sage" />
                    {item.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div data-joorchin-footer-utility="1" className="border-t border-cream-300 bg-cream-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 text-xs text-muted sm:px-6 lg:px-8">
          <p>
            © {persianYear()} {FOOTER.copyright}
          </p>
          <ul className="flex items-center gap-4">
            {FOOTER.legal.map((link) => (
              <li key={link.label}>
                <Link to={link.href} className="transition-colors hover:text-orange-ink">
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
