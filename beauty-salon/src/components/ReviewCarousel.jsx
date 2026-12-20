import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Emblem } from './Emblem';
import { reviewCopy as t, reviews } from '@/content/salon';

/** چرخاننده نظرها؛ در راست‌چین، «قبلی» فلش راست و «بعدی» فلش چپ است. */
export default function ReviewCarousel() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  return (
    <div className="review-content">
      <Emblem />
      <p className="eyebrow">{t.label}</p>
      <h2>{t.title}</h2>
      <div className="review-stars" aria-label="۵ از ۵ ستاره">
        ★★★★★
      </div>
      <blockquote key={index}>{review.text}</blockquote>
      <p className="review-author">
        {review.author}
        <span>—</span>
        <small>{review.service}</small>
      </p>
      <div className="review-controls">
        <button type="button" onClick={() => setIndex((index + reviews.length - 1) % reviews.length)} aria-label={t.previous}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
        <div>
          {reviews.map((item, dot) => (
            <button
              type="button"
              key={item.author}
              className={dot === index ? 'selected' : ''}
              onClick={() => setIndex(dot)}
              aria-label={`نظر ${(dot + 1).toLocaleString('fa-IR')}`}
              aria-pressed={dot === index}
            />
          ))}
        </div>
        <button type="button" onClick={() => setIndex((index + 1) % reviews.length)} aria-label={t.next}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
