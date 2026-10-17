import { Box, Button } from '@mui/material';
import type { ReactNode } from 'react';
import { textLinkSx } from './tone';

/** The section's one call to action: a filled green button. */
export function PrimaryAction({ href, children, small, sx }: { href: string; children: ReactNode; small?: boolean; sx?: object }) {
  return (
    <Button href={href} variant="contained" color="primary" size={small ? 'small' : 'medium'} sx={sx}>
      {children}
    </Button>
  );
}

/** A secondary action that sits beside the primary one: an M3 filled tonal button, the same height. */
export function TonalAction({ href, children, sx }: { href: string; children: ReactNode; sx?: object }) {
  return (
    <Button
      href={href}
      sx={{
        backgroundColor: 'var(--c-chip)',
        color: 'var(--c-on-chip)',
        '&:hover': { backgroundColor: 'color-mix(in srgb, var(--c-on-chip) 8%, var(--c-chip))' },
        ...sx,
      }}
    >
      {children}
    </Button>
  );
}

/** Everything else a section offers: a text link. */
export function TextLink({ href, children, sx, download }: { href: string; children: ReactNode; sx?: object; download?: boolean }) {
  return (
    <Box component="a" href={href} download={download} sx={{ ...textLinkSx, ...sx }}>
      {children}
    </Box>
  );
}

/** A row of text links that wraps cleanly. */
export function LinkRow({ links, sx }: { links: { href: string; label: string }[]; sx?: object }) {
  return (
    <Box
      component="ul"
      sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', columnGap: 3.5, rowGap: 1.25, ...sx }}
    >
      {links.map((l) => (
        <li key={l.href}>
          <TextLink href={l.href}>{l.label}</TextLink>
        </li>
      ))}
    </Box>
  );
}
