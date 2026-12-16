import { hasPersianText, toPersianDigits } from "@/lib/persian-format";

const KIND_LABELS = {
  instagram: "اینستاگرام",
  telegram: "تلگرام",
  eitaa: "ایتا",
  bale: "بله",
  rubika: "روبیکا",
  x: "ایکس",
  facebook: "فیس‌بوک",
  linkedin: "لینکدین",
  youtube: "یوتیوب",
  aparat: "آپارات",
  whatsapp: "واتساپ",
  sms: "پیامک",
  phone: "تلفن",
  fax: "دورنگار",
  email: "ایمیل",
  address: "نشانی",
  postal_code: "کد پستی",
  map: "نقشه",
  hours: "ساعات پاسخ‌گویی",
  website: "وب‌سایت",
  custom: "راه ارتباطی",
};

function contactLabel(channel) {
  const configured = String(channel?.label || "").trim();
  if (hasPersianText(configured)) return configured;
  return KIND_LABELS[channel?.kind] || "راه ارتباطی";
}

function contactValue(channel) {
  const isPhoneLike = channel?.group === "phone" || ["phone", "fax", "sms", "postal_code"].includes(channel?.kind);
  return isPhoneLike ? toPersianDigits(channel.value) : channel.value;
}

export default function ContactChannels({ channels = [], className = "" }) {
  const visible = channels.filter((channel) => channel?.value);
  if (!visible.length) return null;

  return (
    <ul className={`fh-contact-channels ${className}`.trim()}>
      {visible.map((channel) => {
        const label = contactLabel(channel);
        const value = contactValue(channel);
        const content = (
          <>
            <span className="fh-contact-channels__label">{label}</span>
            <bdi dir="ltr">{value}</bdi>
          </>
        );
        return (
          <li key={channel.id}>
            {channel.href ? (
              <a href={channel.href} aria-label={`${label}، ${value}`}>
                {content}
              </a>
            ) : (
              <span className="fh-contact-channels__entry">{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
