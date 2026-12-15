import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  MessageSquare,
  ExternalLink,
} from "lucide-react";
import { useContactInfo } from "@/api/plugins/contact-info";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { cn } from "@/lib/utils";

function ChannelIcon({ group }) {
  const props = { className: "h-4 w-4 shrink-0", strokeWidth: 1.5, "aria-hidden": true };
  switch (group) {
    case "phone":
      return <Phone {...props} />;
    case "email":
      return <Mail {...props} />;
    case "location":
      return <MapPin {...props} />;
    case "hours":
      return <Clock {...props} />;
    case "messaging":
    case "social":
      return <MessageSquare {...props} />;
    default:
      return <Globe {...props} />;
  }
}

/**
 * Renders live channels configured in the Joorchin `contact-info` plugin.
 * Never hard-codes phone numbers, email addresses, or social URLs.
 */
export function ContactChannels({
  placement = "contact",
  compact = false,
  showEmptyNote = false,
  className,
}) {
  const { byPlacement, channels, loading } = useContactInfo();
  const { lang } = useSite();
  const t = useCopy(lang);

  const list =
    byPlacement[placement] && byPlacement[placement].length > 0
      ? byPlacement[placement]
      : placement === "contact"
        ? channels
        : [];

  if (loading) {
    return (
      <div className={cn("space-y-3", className)} aria-busy="true">
        <div className="h-5 w-40 animate-pulse rounded bg-subtle" />
        <div className="h-5 w-52 animate-pulse rounded bg-subtle" />
      </div>
    );
  }

  if (!list.length) {
    if (!showEmptyNote) return null;
    return (
      <p
        className={cn(
          "rounded-xl border border-dashed border-border bg-card/50 p-5 text-sm leading-relaxed text-muted-foreground",
          className,
        )}
      >
        {t.states.emptyContactChannels}
      </p>
    );
  }

  return (
    <ul className={cn(compact ? "space-y-2.5" : "space-y-4", className)}>
      {list.map((channel) => {
        const label =
          lang === "en" && channel.labelEn ? channel.labelEn : channel.label;
        const isExternal =
          typeof channel.href === "string" && /^https?:\/\//i.test(channel.href);
        const isNumericDir =
          channel.group === "phone" || channel.group === "email";

        return (
          <li key={channel.id || `${channel.kind}-${channel.value}`} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-subtle text-primary">
              <ChannelIcon group={channel.group} />
            </span>
            <div className="min-w-0 text-sm">
              {label && (
                <div className="text-xs font-medium text-muted-foreground">
                  {label}
                </div>
              )}
              {channel.href ? (
                <a
                  href={channel.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  dir={isNumericDir ? "ltr" : undefined}
                  className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                >
                  <span className="break-words">{channel.value}</span>
                  {isExternal && (
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                  )}
                </a>
              ) : (
                <span
                  dir={isNumericDir ? "ltr" : undefined}
                  className="block break-words font-medium text-foreground"
                >
                  {channel.value}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default ContactChannels;
