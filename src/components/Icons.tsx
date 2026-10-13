/**
 * Hand-drawn 20px icons. Deliberately few and deliberately plain: hairline
 * strokes to match the rules used everywhere else on the page, and no icon
 * library, so nothing arrives with another product's drawing style attached.
 */
type P = { size?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 20 20',
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: false as const,
});

export const MenuIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M3 6h14M3 10h14M3 14h14" />
  </svg>
);

export const CloseIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M5 5l10 10M15 5L5 15" />
  </svg>
);

/** A handset, for the header's call button. */
export const PhoneIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M6.6 3.5H4.8a1.3 1.3 0 00-1.3 1.4 12.5 12.5 0 0011.6 11.6 1.3 1.3 0 001.4-1.3v-1.8a1 1 0 00-.8-1l-2.5-.6a1 1 0 00-1 .3l-.9.9a9.5 9.5 0 01-4.1-4.1l.9-.9a1 1 0 00.3-1l-.6-2.5a1 1 0 00-1-.8z" />
  </svg>
);

/** Half-filled disc: the theme is a state, not a lamp. */
export const ThemeIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <circle cx="10" cy="10" r="6.5" />
    <path d="M10 3.5a6.5 6.5 0 000 13z" fill="currentColor" stroke="none" />
  </svg>
);

export const CheckIcon = ({ size = 20 }: P) => (
  <svg {...base(size)} strokeWidth={1.6}>
    <path d="M4 10.5l4 4 8-9" />
  </svg>
);

export const ArrowIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M4 10h11M11 6l4 4-4 4" />
  </svg>
);

/*
 * The four report claims, one glyph each.
 *
 * Drawn here rather than installed. Four icons do not justify a library, and the two obvious
 * candidates would both have cost more than they saved: react-icons and Font Awesome each arrive
 * with a house style — different corner radii, different optical weight, filled counters — which
 * on this page would sit next to a hand-drawn register and a set of hairline rules and look borrowed.
 * The whole type and line programme here is self-hosted for the same reason.
 *
 * Same 20px box and 1.4 stroke as the rest, so they align with the body text they label rather
 * than floating at their own weight.
 */

/** Two people: the report is per person, which is the claim. */
export const PeopleIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <circle cx="7.5" cy="7" r="2.6" />
    <path d="M3 16.5c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" />
    <path d="M13.2 5.2a2.4 2.4 0 010 4.7" />
    <path d="M13.8 12.5c2 .4 3.2 1.9 3.2 4" />
  </svg>
);

/** Rising bars on a baseline: what sold, and when. */
export const ChartIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M3 16.5h14" />
    <path d="M6.2 16.5V11" />
    <path d="M10 16.5V6.5" />
    <path d="M13.8 16.5V9" />
  </svg>
);

/** A note with a coin on it: the payment travels with the order. */
export const PaymentIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <rect x="2.5" y="5.5" width="15" height="9" rx="1.6" />
    <circle cx="10" cy="10" r="2.2" />
    <path d="M5.2 10h.01M14.8 10h.01" />
  </svg>
);

/** A sheet ruled into columns: the export an accountant asks for. */
export const SheetIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <rect x="3.5" y="3" width="13" height="14" rx="1.6" />
    <path d="M3.5 7.5h13" />
    <path d="M10 7.5V17" />
  </svg>
);

/*
 * The three compliance facts. Same box, same weight, same reasoning as the four above.
 */

/** A printed slip with a total ruled off: the receipt the directive describes. */
export const ReceiptIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M5 17V4.5a1 1 0 011-1h8a1 1 0 011 1V17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3z" />
    <path d="M8 7.5h4M8 10.5h4" />
  </svg>
);

/** A page under a lens: the record an inspector reads. */
export const InspectIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <path d="M15.5 9.5V4.2a1 1 0 00-1-1H5.5a1 1 0 00-1 1v11.6a1 1 0 001 1h4" />
    <path d="M7.2 6.8h5.6M7.2 9.6h3.4" />
    <circle cx="13.4" cy="13.4" r="2.9" />
    <path d="M15.6 15.6L17.6 17.6" />
  </svg>
);

/** A clock: the 72 hours the law gives to file what was written on paper. */
export const ClockIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <circle cx="10" cy="10" r="7" />
    <path d="M10 5.8V10l3 1.8" />
  </svg>
);

/** A percent sign: the one number on the receipt a taxpayer is judged on. */
export const PercentIcon = ({ size = 20 }: P) => (
  <svg {...base(size)}>
    <circle cx="6.6" cy="6.6" r="2.3" />
    <circle cx="13.4" cy="13.4" r="2.3" />
    <path d="M15.2 4.8L4.8 15.2" />
  </svg>
);
