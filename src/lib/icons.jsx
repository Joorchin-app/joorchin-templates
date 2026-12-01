/**
 * Inline SVG icons used by the tazeh storefront.
 *
 * Kept as plain React components (no external icon library) so the storefront
 * has zero icon-dependency beyond React. Each accepts `size` and `className`
 * and inherits `currentColor`.
 */

const base = (children) =>
  function Icon({ size = 24, className = "", ...rest }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        {...rest}
      >
        {children}
      </svg>
    );
  };

export const Bag = base(
  <>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </>,
);

export const Search = base(
  <>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </>,
);

export const Menu = base(
  <>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </>,
);

export const Close = base(<path d="M18 6 6 18M6 6l12 12" />);

export const Plus = base(<path d="M12 5v14M5 12h14" />);

export const Minus = base(<path d="M5 12h14" />);

export const Trash = base(
  <>
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </>,
);

export const ArrowRight = base(<path d="M5 12h14M12 5l7 7-7 7" />);

export const Check = base(<path d="M20 6 9 17l-5-5" />);

export const ChevronDown = base(<path d="m6 9 6 6 6-6" />);

export const Truck = base(
  <>
    <path d="M14 18V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h2" />
    <path d="M14 9h4l4 4v4a1 1 0 0 1-1 1h-1" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="17" cy="18" r="2" />
    <path d="M9 18h6" />
  </>,
);

export const Snowflake = base(
  <>
    <path d="M12 2v20M2 12h20" />
    <path d="m4.9 4.9 14.2 14.2M19.1 4.9 4.9 19.1" />
  </>,
);

export const Clock = base(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
);

export const Leaf = base(
  <>
    <path d="M11 20A7 7 0 0 1 4 13c0-5 5-9 16-9 0 11-4 16-9 16Z" />
    <path d="M2 22c4-6 8-9 14-11" />
  </>,
);

export const Shield = base(
  <>
    <path d="M12 2 4 5v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V5z" />
    <path d="m9 12 2 2 4-4" />
  </>,
);

export const Phone = base(
  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
);

export const Mail = base(
  <>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 6 10-6" />
  </>,
);

export const Star = base(
  <path
    d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z"
    fill="currentColor"
    stroke="none"
  />,
);

export const Package = base(
  <>
    <path d="M16.5 9.4 7.5 4.2" />
    <path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
  </>,
);

export const Users = base(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
    <path d="M16 3.1a4 4 0 0 1 0 7.8" />
  </>,
);

export const Flame = base(
  <path d="M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 1-3 0 2 1 3 1.5 3.5C9 12 10 9 12 2Z" />,
);

export const Fish = base(
  <>
    <path d="M16 12c0-2-1.5-4-4-4a4 4 0 0 0-4 4c0 1.5 1 2.5 1 3.5" />
    <path d="M7 8h.01" />
    <path d="M6 12c2 2 5 3 9 4l-5 5c-1-1-2-2-2-4" />
  </>,
);

export const Chicken = base(
  <>
    <path d="M8 4v4l-2 4a2 2 0 0 0 1.5 3h6A2 2 0 0 0 13 11l-2-4V4" />
    <path d="M13 8h6l-1 6a2 2 0 0 1-2 1.5" />
    <path d="M8 4h4" />
    <circle cx="14" cy="3" r="0.5" />
  </>,
);

export const Meat = base(
  <>
    <path d="M5 4c0 5 2 7 2 11a2 2 0 0 1-4 0c0-2 2-3 2-6 1.5 1 2 2 2 2" />
    <path d="M16 4c-1 3-1 7 0 10 1 1 3 1 3-1-1-2-1-5 0-7-1-1-2-1-3-2Z" />
  </>,
);

export const MapPin = base(
  <>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </>,
);

export const Tag = base(
  <>
    <path d="M12 2H5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h9l7 8a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z" />
    <circle cx="7" cy="7" r="1.5" />
  </>,
);

export const Calendar = base(
  <>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M3 9h18M8 2v4M16 2v4" />
  </>,
);

export const Quote = base(
  <path d="M7 8h4v4a4 4 0 0 1-4 4M17 8h-4v4a4 4 0 0 0 4 4" />,
);

