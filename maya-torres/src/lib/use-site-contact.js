import { useContactInfo } from "@/api/plugins/contact-info";

/**
 * Site contact surface (email + social profiles) from the contact-info plugin.
 * Never hard-code these values in source; the destination configures them.
 */
export function useSiteContact() {
  const { byKind, channels } = useContactInfo();
  const email = (byKind.email && byKind.email[0]) || channels.find((c) => c.group === "email") || null;
  const socialChannels =
    byKind.social && byKind.social.length
      ? byKind.social
      : channels.filter((c) => c.group === "social");
  const socials = socialChannels.map((c) => ({
    name: c.label || c.kind,
    handle: c.value,
    url: c.href || c.value,
  }));
  return { email: email ? email.value : null, socials };
}
