import { useContactInfo } from '@/api/plugins/contact-info';
import { Clock3, MapPin } from 'lucide-react';
import { visit } from '@/content/salon';

/**
 * راه‌های ارتباطی که مالک در پیشخوان جورچین ثبت کرده (افزونه contact-info).
 * هیچ اطلاعات تماسی در کد منبع نیست؛ فقط همان چیزی که بک‌اند می‌فرستد.
 * والد (Layout یا صفحه رزرو) بارگذاری/خطا را مدیریت می‌کند و اینجا فقط
 * وقتی داده آماده است رندر می‌شود؛ اگر کانالی نباشد خالی برمی‌گردد.
 */
export default function ContactChannels({ placement, className = '' }) {
  const { byPlacement, channels } = useContactInfo();
  const rows = byPlacement?.[placement]?.length ? byPlacement[placement] : channels;
  if (!rows?.length) return null;

  return (
    <ul className={`contact-list ${className}`}>
      {rows.slice(0, 6).map((channel) => (
        <li key={channel.id}>
          {channel.href ? (
            <a href={channel.href} rel="me noreferrer">
              {channel.value || channel.label}
            </a>
          ) : (
            <span>{channel.value || channel.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** جایگزین وقتی هنوز کانالی ثبت نشده: آدرس و ساعت کاری از محتوای سایت. */
export function ContactFallback({ className = '' }) {
  return (
    <ul className={`contact-list footer-fallback ${className}`}>
      <li>
        <MapPin size={14} aria-hidden="true" />
        <span>{visit.address.replace('\n', '، ')}</span>
      </li>
      <li>
        <Clock3 size={14} aria-hidden="true" />
        <span>شنبه تا پنجشنبه · ۱۰ تا ۱۹</span>
      </li>
    </ul>
  );
}
