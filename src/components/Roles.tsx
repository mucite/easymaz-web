import { Box, Chip, Typography } from '@mui/material';
import { Section } from './Section';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

const KITCHEN_ROLE = 3;

export function Roles() {
  const d = useDict();

  return (
    <Section id="roles" eyebrow={d.roles.eyebrow} title={d.roles.title} lede={d.roles.body}>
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

      {/* The Amharic claim, made in Amharic script in both languages. */}
      <Box
        sx={{
          mt: { xs: 4.5, md: 6 },
          pt: { xs: 3.5, md: 4.5 },
          borderTop: '2px solid var(--accent)',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0,1fr) minmax(0,1fr)' },
          gap: { xs: 2, md: 8 },
        }}
      >
        <Typography variant="h3" sx={{ color: 'var(--fg)' }}>
          {d.roles.language.title}
        </Typography>
        <Typography sx={{ color: 'var(--fg-dim)' }}>{d.roles.language.body}</Typography>
      </Box>
    </Section>
  );
}
