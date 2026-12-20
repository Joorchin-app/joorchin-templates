import { useState } from 'react';
import { Clock3, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { image } from '@/lib/images';
import { menuCopy as t, money, treatmentCategories } from '@/content/salon';

/**
 * منوی درمان‌ها با تب‌های دسته‌بندی؛ هر ردیف قیمت پایه و مدت را نشان می‌دهد
 * و دکمه رزرو به صفحه رزرو با همان خدمت پیش‌انتخاب‌شده می‌رود.
 */
export default function TreatmentMenu({ initialCategory = 0 }) {
  const [category, setCategory] = useState(initialCategory);
  const active = treatmentCategories[category];

  return (
    <div className="treatment-menu">
      <div className="menu-tabs" role="tablist" aria-label="دسته‌بندی خدمات">
        {treatmentCategories.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={category === index}
            aria-controls="treatment-panel"
            onClick={() => setCategory(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className="treatment-panel"
        id="treatment-panel"
        role="tabpanel"
        aria-labelledby={`tab-${active.id}`}
        key={active.id}
      >
        <div className="treatment-visual">
          <img src={image(active.image)} alt={active.alt} loading="lazy" width="640" height="800" />
          <span className="treatment-visual-tag">{active.label}</span>
        </div>
        <div className="treatment-list">
          {active.treatments.map((item) => (
            <div className="treatment-row" key={item.name}>
              <div className="treatment-main">
                <h3>{item.name}</h3>
                <span>
                  <Clock3 size={13} aria-hidden="true" />
                  {money(item.duration)} {t.minutes}
                </span>
              </div>
              <div className="treatment-meta">
                <p>
                  {t.priceLabel} {money(item.price)} <small>{t.toman}</small>
                </p>
                <Link
                  className="text-link"
                  to={`/booking?treatment=${encodeURIComponent(item.name)}`}
                >
                  {t.book}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
