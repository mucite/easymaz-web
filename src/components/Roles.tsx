import { Box, Chip, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Section } from './Section';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';
import { pathFor } from '../routes';
import type { Lang } from '../i18n';

const KITCHEN_ROLE = 3;

export function Roles() {
  const d = useDict();
  const { i18n } = useTranslation();
  const lang: Lang = i18n.language.startsWith('am') ? 'am' : 'en';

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

      {/* Onward to the register's own page, from the section that says who works it.
          A reader who has just read four job descriptions is the one asking what the machine is
          and what arrives with it, and that is now a document rather than a paragraph. */}
      <Box sx={{ mt: { xs: 3, md: 4 } }}>
        <Box
          component="a"
          href={pathFor({ kind: 'register' }, lang)}
          sx={{
            ...labelSx({ track: '0.01em', size: '0.95rem', caps: false, weight: 500 }),
            fontFamily: 'inherit',
            color: 'var(--accent)',
            textDecoration: 'underline',
            textDecorationThickness: '1px',
            textUnderlineOffset: '4px',
            textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
            transition: 'text-decoration-color 120ms',
            '&:hover': { textDecorationColor: 'currentColor' },
          }}
        >
          {d.register.fromHome}
        </Box>
      </Box>
    </Section>
  );
}
