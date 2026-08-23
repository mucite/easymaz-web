import { Box, Typography } from '@mui/material';
import { Section } from './Section';
import { tokens } from '../theme';
import { useDict } from '../i18n/useDict';

export function Offline() {
  const d = useDict();

  return (
    <Section id="offline" tone="ink" eyebrow={d.offline.eyebrow} title={d.offline.title} lede={d.offline.body}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', lg: 'repeat(4, minmax(0,1fr))' },
          gap: 0,
          borderTop: '1px solid var(--rule)',
        }}
      >
        {d.offline.items.map((item) => {
          // The marker colour is the claim: green means it happens on the box,
          // amber means it is held on the box until the line is back.
          const colour = item.state === 'queue' ? tokens.queue : 'var(--local)';
          return (
            <Box
              key={item.title}
              sx={{
                p: { xs: 2.5, md: 3 },
                borderBottom: '1px solid var(--rule)',
                borderRight: { lg: '1px solid var(--rule)' },
                '&:last-of-type': { borderRight: 'none' },
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -1,
                  left: 0,
                  width: 34,
                  height: 2,
                  backgroundColor: colour,
                },
              }}
            >
              <Typography variant="h4" sx={{ color: 'var(--fg)' }}>
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
                {item.body}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Section>
  );
}
