/* Inline stroke-icon set for Haven Realty (24px viewBox). */
const PATHS = {
  bed: <><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" /><path d="M3 18h18" /><path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" /><path d="M7.5 10h3.5a1 1 0 0 1 1 1H7.5a1 1 0 0 1 0-1Z" /></>,
  bath: <><path d="M4 12h16a1 1 0 0 1 1 1 5 5 0 0 1-5 5H8a5 5 0 0 1-5-5 1 1 0 0 1 1-1Z" /><path d="M6 12V5a2 2 0 0 1 4 0" /><path d="M6.5 20.5 5.5 22M17.5 20.5l1 1.5" /></>,
  area: <><rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M3 9h6V3M21 15h-6v6" /></>,
  pin: <><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
  heart: <path d="M12 20.5s-8-4.9-8-11a4.6 4.6 0 0 1 8-3.2A4.6 4.6 0 0 1 20 9.5c0 6.1-8 11-8 11Z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></>,
  grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.2" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.2" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.2" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.2" /></>,
  map: <><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z" /><path d="M9 4v14M15 6v14" /></>,
  sliders: <><path d="M4 7h10M18 7h2M4 12h3M11 12h9M4 17h13M20.5 17H21" /><circle cx="16" cy="7" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="18.5" cy="17" r="2" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chevL: <path d="m14.5 6-6 6 6 6" />,
  chevR: <path d="m9.5 6 6 6-6 6" />,
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  drag: <><path d="M3 12h4M17 12h4M12 3v4M12 17v4" /><path d="m6 9-3 3 3 3M18 9l3 3-3 3" /></>,
  expand: <path d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  share: <><circle cx="6" cy="12" r="2.6" /><circle cx="17.5" cy="5.5" r="2.6" /><circle cx="17.5" cy="18.5" r="2.6" /><path d="m8.4 10.8 6.7-4M8.4 13.2l6.7 4" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>,
  tour: <><ellipse cx="12" cy="6.5" rx="8.5" ry="3.2" /><path d="M3.5 6.5v6c0 1.8 3.8 3.2 8.5 3.2s8.5-1.4 8.5-3.2v-6" /><path d="M3.5 12.5v5c0 1.8 3.8 3.2 8.5 3.2s8.5-1.4 8.5-3.2v-5" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.6 3 8.4 7 10 4-1.6 7-5.4 7-10V6l-7-3Z" /><path d="m9 11.5 2 2 4-4.5" /></>,
  home: <><path d="m3.5 11 8.5-7 8.5 7" /><path d="M5.5 9.5V20h13V9.5" /></>,
  reset: <><path d="M3 12a9 9 0 1 1 2.6 6.4" /><path d="M3 19v-5h5" /></>,
  refresh: <><path d="M3 12a9 9 0 1 1 2.6 6.4" /><path d="M3 19v-5h5" /></>,
  trash: <><path d="M4 7h16M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7M6.5 7l1 13h9l1-13" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
};

export default function Icon({ name, className = "", size }) {
  const style = size ? { width: size, height: size } : undefined;
  return (
    <span className={`ico ${className}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {PATHS[name] || null}
      </svg>
    </span>
  );
}
