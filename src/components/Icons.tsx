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
