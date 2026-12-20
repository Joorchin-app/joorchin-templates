import { Link } from 'react-router-dom';
import { site } from '@/content/salon';

/** نشان گل هشت‌پر ماه — تزئینی، همیشه aria-hidden. */
export function Emblem({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 50 50" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.1">
        <ellipse cx="25" cy="25" rx="8" ry="22" />
        <ellipse cx="25" cy="25" rx="8" ry="22" transform="rotate(45 25 25)" />
        <ellipse cx="25" cy="25" rx="8" ry="22" transform="rotate(90 25 25)" />
        <ellipse cx="25" cy="25" rx="8" ry="22" transform="rotate(135 25 25)" />
        <circle cx="25" cy="25" r="4" />
      </g>
    </svg>
  );
}

/** برند ماه — همیشه به صفحه اصلی برمی‌گردد. */
export function Brand() {
  return (
    <Link className="mah-brand" to="/" aria-label={`${site.wordmark}، صفحه اصلی`}>
      <Emblem />
      <span className="brand-type">
        {site.wordmark}
        <small>{site.sub}</small>
      </span>
    </Link>
  );
}
