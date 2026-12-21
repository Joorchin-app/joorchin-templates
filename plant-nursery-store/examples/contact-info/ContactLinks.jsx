// Copy to src/components/ContactLinks.jsx. Requires {"plugins":["contact-info"]} in joorchin/plugins.json.
import { useContactInfo } from "@/api/plugins/contact-info";

/**
 * Renders owner-configured contact channels strictly for the requested placement
 * (`header` | `footer` | `contact` | `about` | `floating`). Never hard-code phone
 * numbers, emails, social URLs, addresses, or opening hours as a fallback.
 *
 * @param {{
 *   placement: 'header' | 'footer' | 'contact' | 'about' | 'floating',
 *   showLabels?: boolean,
 *   emptyText?: string,
 *   className?: string,
 * }} props
 */
export default function ContactLinks({
  placement,
  showLabels = true,
  emptyText = "",
  className = "",
}) {
  const { byPlacement, loading, error } = useContactInfo();
  const rows = byPlacement?.[placement] ?? [];

  if (loading) {
    return (
      <div className={className} role="status" aria-busy="true">
        در حال بارگذاری اطلاعات تماس…
      </div>
    );
  }
  if (error) {
    return (
      <p className={className} role="alert">
        {error instanceof Error ? error.message : "دریافت اطلاعات تماس ناموفق بود."}
      </p>
    );
  }
  if (!rows.length) {
    return emptyText ? <p className={className}>{emptyText}</p> : null;
  }

  return (
    <ul className={className}>
      {rows.map((channel) => {
        const text = showLabels ? channel.label || channel.value : channel.value || channel.label;
        return (
          <li key={channel.id}>
            {channel.href ? (
              <a href={channel.href} rel="me noreferrer">
                {text}
              </a>
            ) : (
              <span>{text}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
