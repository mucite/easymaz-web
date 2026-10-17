/** Two columns from tablet up; with an even number of items no row is ever half empty. */
export const twoUpSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))' },
  columnGap: { sm: 5, md: 8 },
  rowGap: { xs: 4, md: 5.5 },
} as const;

/** Two columns from a laptop up, for two blocks of different kinds. */
export const pairSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0,1fr))' },
  columnGap: { md: 8 },
  rowGap: { xs: 6, md: 0 },
  alignItems: 'start',
} as const;

/** Three across from a laptop up (one column below): for sets of three, so no row is half empty. */
export const threeUpSx = {
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0,1fr))' },
  columnGap: { md: 6 },
  rowGap: { xs: 4, md: 0 },
} as const;
