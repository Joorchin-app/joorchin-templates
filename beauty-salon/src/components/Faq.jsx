import { useState } from 'react';
import { Plus } from 'lucide-react';

/**
 * آکاردئون پرسش‌ها: باز و بسته شدن با انتقال grid-template-rows (بدون
 * تغییر ارتفاع layout در جا)، aria-expanded و inert روی پاسخ بسته.
 */
export default function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="faqs">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div className={`faq-item${expanded ? ' expanded' : ''}`} key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={`answer-${index}`}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                {item.q}
                <Plus size={19} aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-answer" id={`answer-${index}`}>
              <div inert={!expanded || undefined}>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
