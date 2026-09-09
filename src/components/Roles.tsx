import { Box, Chip, Typography } from '@mui/material';
import { Section } from './Section';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

const KITCHEN_ROLE = 3;

export function Roles() {
  const d = useDict();

  // Close rhythm: who uses it follows from what it does, and reads as part of that answer.
  return (
    <Section id="roles" eyebrow={d.roles.eyebrow} title={d.roles.title} lede={d.roles.body} rhythm="close">
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))', lg: 'repeat(4, minmax(0,1fr))' },
          gap: { xs: 2, md: 2.5 },
        }}
      >
        {d.roles.items.map((role, i) => (
          <Box
            key={role.name}
            sx={{
              p: { xs: 2.25, md: 2.75 },
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--rule)',
              borderRadius: '4px',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
              <Typography component="h3" sx={{ ...labelSx({ track: '0.14em', size: '0.74rem' }), color: 'var(--fg)' }}>
                {role.name}
              </Typography>
              {i === KITCHEN_ROLE && (
                <Chip
                  label={d.plans.proOnly}
                  size="small"
                  sx={{ height: 19, borderRadius: '2px', ...labelSx({ track: '0.04em', size: '0.6rem', caps: false }), backgroundColor: 'transparent', border: '1px solid var(--rule)', color: 'var(--fg-faint)' }}
                />
              )}
            </Box>
            <Typography variant="body2" sx={{ mt: 1.25, color: 'var(--fg-dim)' }}>
              {role.body}
            </Typography>
          </Box>
        ))}
      </Box>

    </Section>
  );
}
