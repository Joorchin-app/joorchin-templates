import {
  Clock,
  Facebook,
  Globe,
  Instagram,
  Link as LinkIcon,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { useContactInfo } from "@/api/plugins/contact-info";

const ICONS = {
  instagram: Instagram,
  telegram: Send,
  eitaa: Send,
  bale: Send,
  rubika: Send,
  facebook: Facebook,
  linkedin: Linkedin,
  youtube: Youtube,
  aparat: Youtube,
  whatsapp: MessageCircle,
  sms: MessageCircle,
  phone: Phone,
  fax: Phone,
  email: Mail,
  address: MapPin,
  postal_code: MapPin,
  map: MapPin,
  hours: Clock,
  website: Globe,
};

/**
 * Contact and social links for one placement, read from the contact-info
 * plugin. Renders nothing while loading or when the owner has added none.
 * Props: placement ('header' | 'footer' | 'contact' | 'about' | 'floating'),
 * showLabels (text next to the icon), className (restyle freely).
 */
export default function ContactLinks({
  placement = "footer",
  showLabels = false,
  className = "",
}) {
  const { byPlacement } = useContactInfo();
  const channels = byPlacement[placement] || [];
  if (!channels.length) return null;
  return (
    <ul
      aria-label="راه‌های ارتباطی"
      className={`flex flex-wrap items-center gap-3 ${className}`}
    >
      {channels.map((channel) => {
        const Icon = ICONS[channel.kind] || LinkIcon;
        const text = channel.label || channel.value;
        const body = (
          <>
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            {showLabels ? <span dir="auto">{text}</span> : null}
          </>
        );
        return (
          <li key={channel.id}>
            {channel.href ? (
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={text}
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
              >
                {body}
              </a>
            ) : (
              <span className="inline-flex items-center gap-2" title={text}>
                {body}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
