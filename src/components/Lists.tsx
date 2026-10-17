import { Box, Typography } from '@mui/material';
import { SPACE } from './layout';

/** A plain list with small green dots. */
export function DotList({ items }: { items: readonly string[] }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}>
      {items.map((item) => (
        <Typography
          component="li"
          key={item}
          sx={{
            color: 'var(--fg-dim)',
            lineHeight: 1.6,
            pl: 2.5,
            position: 'relative',
            '&::before': { content: '""', position: 'absolute', left: 0, top: '0.62em', width: 7, height: 7, borderRadius: '50%', backgroundColor: 'var(--fg-faint)' },
          }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}

/** A numbered list: green numerals, for things that happen in order. */
export function StepList({ items }: { items: readonly string[] }) {
  return (
    <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', rowGap: 2, counterReset: 'step' }}>
      {items.map((item) => (
        <Typography
          component="li"
          key={item}
          sx={{
            color: 'var(--fg-dim)',
            lineHeight: 1.6,
            pl: 5,
            position: 'relative',
            counterIncrement: 'step',
            '&::before': {
              content: 'counter(step)',
              position: 'absolute',
              left: 0,
              top: 0,
              width: 28,
              height: 28,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              fontSize: '0.8125rem',
              fontWeight: 700,
              color: 'var(--c-base)',
              backgroundColor: 'var(--fg)',
            },
          }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}

/** A heading over a list, with an optional note. */
export function ListBlock({ label, items, note, numbered }: { label: string; items: readonly string[]; note?: string; numbered?: boolean }) {
  return (
    <Box>
      <Typography component="h2" variant="h3" sx={{ mb: SPACE.heading }}>
        {label}
      </Typography>
      {numbered ? <StepList items={items} /> : <DotList items={items} />}
      {note && (
        <Typography variant="body2" sx={{ mt: 2, color: 'var(--fg-faint)' }}>
          {note}
        </Typography>
      )}
    </Box>
  );
}
