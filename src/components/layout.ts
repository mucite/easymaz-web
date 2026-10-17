/**
 * The one layout system every page uses. Values are MUI spacing units (8px), so everything sits
 * on the 4/8 scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Nothing else in the site should invent a
 * width, a gutter or a vertical gap; take it from here.
 */

/** One container: 1200px wide with a 16px gutter on a phone and 24px from a tablet up. */
export const CONTAINER = { maxWidth: 'lg', gutter: { xs: 2, sm: 3 } } as const;

/** Line lengths. Intros (heading and lede) share one measure; running text another. */
export const MEASURE = {
  intro: '40rem',
  prose: '68ch',
} as const;

export const SPACE = {
  /** Top and bottom of every band, the same for each section on every page. */
  section: { xs: 8, md: 12 },
  /** Top of a page head (the home hero and the head of every other page). */
  head: { xs: 6, md: 8 },
  /** Heading to its lede. */
  lede: 2,
  /** A section's intro to its content, and between two blocks inside one section. */
  content: { xs: 4, md: 6 },
  /** Before a sub-heading that starts a new topic inside a section. */
  subsection: { xs: 6, md: 8 },
  /** A small heading (h3) to what it heads. */
  heading: 2,
  /** Between items of a list or a grid. */
  item: { xs: 3, md: 4 },
  /** Inside a card. */
  card: { xs: 2.5, md: 3 },
} as const;

/** Columns in a grid are always this far apart. */
const COLUMN_GAP = { sm: 4, md: 6 } as const;

/** Two columns from tablet up; with an even number of items no row is ever half empty. */
export const twoUpSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))' },
  columnGap: COLUMN_GAP,
  rowGap: SPACE.item,
} as const;

/** Two columns from a laptop up, for two blocks of different kinds. */
export const pairSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
  columnGap: COLUMN_GAP,
  rowGap: SPACE.content,
  alignItems: 'start',
} as const;

/** Three across from a laptop up (one column below): for sets of three, so no row is half empty. */
export const threeUpSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0,1fr))' },
  columnGap: COLUMN_GAP,
  rowGap: SPACE.item,
} as const;

/** Cards in a row: each one stretches to the tallest, and its last child sits on the bottom edge. */
export const cardRowSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))' },
  gap: { xs: 2, md: 3 },
  alignItems: 'stretch',
} as const;

/** A card: a white panel with a hairline, large M3 shape, one padding. */
export const cardSx = {
  display: 'flex',
  flexDirection: 'column',
  p: SPACE.card,
  border: '1px solid var(--rule)',
  borderRadius: '16px',
  backgroundColor: 'var(--surface)',
} as const;
