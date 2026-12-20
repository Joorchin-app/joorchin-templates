import { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { APP_ID, createEntity } from '@/api/joorchin';
import { artists, bookingCopy as t, treatmentCategories } from '@/content/salon';

const timeOptions = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

function todayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

/**
 * فرم درخواست وقت: مدل appointmentrequest را با createEntity (مجاز برای
 * بازدیدکننده بی‌نام) می‌نویسد. بدون شناسه برنامه ارسال غیرفعال است و پیام
 * صادقانه نشان داده می‌شود؛ موفقیت فقط پس از پاسخ موفق بک‌اند.
 */
export default function BookingForm({ initialTreatment = 'مشاوره', initialArtist = 'any' }) {
  const [treatment, setTreatment] = useState(initialTreatment);
  const [artist, setArtist] = useState(initialArtist);
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const configured = Boolean(APP_ID);
  const today = todayIso();

  async function submit(event) {
    event.preventDefault();
    if (!configured || pending) return;
    const values = new FormData(event.currentTarget);
    if (String(values.get('date')) < today) {
      setStatus(t.selectDate);
      return;
    }
    setPending(true);
    setStatus('');
    try {
      await createEntity('appointmentrequest', {
        name: String(values.get('name')),
        phone: String(values.get('phone')),
        treatment,
        artist,
        preferredDate: String(values.get('date')),
        preferredTime: String(values.get('time')),
        note: String(values.get('note')),
        language: 'fa',
      });
      setSuccess(true);
    } catch {
      setStatus(t.failure);
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div className="success-state" role="status">
        <div>
          <Check size={30} aria-hidden="true" />
        </div>
        <h3>{t.successTitle}</h3>
        <p>{t.successText}</p>
        <button
          type="button"
          className="button"
          onClick={() => {
            setSuccess(false);
            setStatus('');
          }}
        >
          {t.again}
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="booking-form">
      <div className="form-row">
        <label>
          {t.treatment}
          <select value={treatment} onChange={(event) => setTreatment(event.target.value)}>
            <option value={t.consultation}>{t.consultation}</option>
            {treatmentCategories.map((category) => (
              <optgroup key={category.id} label={category.label}>
                {category.treatments.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label>
          {t.artist}
          <select value={artist} onChange={(event) => setArtist(event.target.value)}>
            <option value="any">{t.anyArtist}</option>
            {artists.map((member) => (
              <option key={member.id} value={member.name}>
                {member.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-row">
        <label>
          {t.date}
          <input type="date" name="date" required min={today} />
        </label>
        <label>
          {t.time}
          <select name="time" defaultValue="10:00">
            {timeOptions.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="form-row">
        <label>
          {t.name}
          <input name="name" autoComplete="name" required maxLength={120} placeholder={t.namePlaceholder} />
        </label>
        <label>
          {t.phone}
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={30}
            placeholder={t.phonePlaceholder}
          />
        </label>
      </div>
      <label>
        {t.note}
        <textarea name="note" rows={3} maxLength={2000} placeholder={t.notePlaceholder} />
      </label>
      {!configured && (
        <p className="form-notice">
          <ShieldCheck size={17} aria-hidden="true" />
          {t.unconfigured}
        </p>
      )}
      <p role="status" className="form-error">
        {status}
      </p>
      <button className="button" disabled={!configured || pending} type="submit">
        {pending ? t.sending : t.request}
        <ArrowUpRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
