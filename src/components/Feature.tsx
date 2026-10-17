import { Box, Typography } from '@mui/material';
import type { ComponentType } from 'react';

/** One claim with its mark: a small green-tinted square holding a line icon, a heading, a line. */
export function Feature({ Icon, title, body }: { Icon: ComponentType<{ size?: number }>; title: string; body: string }) {
  return (
    <Box sx={{ maxWidth: '30rem' }}>
      <Box
        aria-hidden
        sx={{
          width: 44,
          height: 44,
          borderRadius: '12px',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--accent)',
          backgroundColor: 'var(--c-soft)',
          mb: 2,
        }}
      >
        <Icon size={22} />
      </Box>
      <Typography component="h3" variant="h4" sx={{ color: 'var(--fg)' }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ mt: 1, color: 'var(--fg-dim)' }}>
        {body}
      </Typography>
    </Box>
  );
}
