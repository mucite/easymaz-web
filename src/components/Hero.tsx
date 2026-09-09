import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { Eyebrow } from './Section';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

export function Hero() {
  const d = useDict();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';
  const { i18n } = useTranslation();
  const lang = i18n.language.startsWith('am') ? 'am' : 'en';

  // No id="top" on the hero any more. The wordmark linked to it, and jumping to an anchor that
  // begins below a 72px masthead and a 48px rail scrolled the page to 122px — so /#top loaded
  // looking like the top of the page had been cut off. The wordmark goes to / instead, which is
  // where it was always trying to go.
  return (
    <Box
      component="div"
      sx={{ ...toneVars('base', dark), pt: { xs: 5, md: 9 }, pb: { xs: 7, md: 10 } }}
    >
      <Container maxWidth="lg">
        {/* Copy left, the three facts right.
            The copy runs to a reading measure and the row is 1200px, so ranging everything left
            left roughly a third of the hero empty on a desktop — and the facts that could have
            filled it were in a rail underneath, where they read as a footnote to the buttons rather
            than as the three things a reader wants confirmed before they scroll. Beside the copy
            they answer the questions the headline provokes: which languages, is the receipt legal,
            what does it cost.
            One column on a phone, where the facts fall back under the copy in their old order. */}
        <Box sx={{ maxWidth: '52rem' }}>
          <Eyebrow>{d.hero.eyebrow}</Eyebrow>
          <Typography variant="h1" sx={{ mt: 2, maxWidth: '19em' }}>
            {d.hero.title}
          </Typography>
          <Typography sx={{ mt: 3, color: 'var(--fg-dim)', maxWidth: '36rem', fontSize: '1.0625rem' }}>
            {d.hero.body}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
            <StartButton label={d.hero.primary} />
            <Button
              href="#plans"
              variant="outlined"
              sx={{ borderColor: 'var(--fg-faint)', color: 'var(--fg)', '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' } }}
            >
              {d.hero.secondary}
            </Button>
          </Stack>
        </Box>

        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            mt: { xs: 3.5, md: 4 },
            p: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: 3,
            rowGap: 1,
          }}
        >
          {d.hero.facts.map((fact, i) => (
            <Box
              component="li"
              key={fact}
              sx={{
                ...labelSx({ track: '0.06em', size: '0.72rem' }),
                color: 'var(--fg-faint)',
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                // A dot between them rather than a rule under each: three facts on one line are a
                // caption, and a caption does not need three borders.
                '&::after': i === 2 ? {} : { content: '""', width: 3, height: 3, borderRadius: '50%', backgroundColor: 'var(--fg-faint)' },
              }}
            >
              {fact}
            </Box>
          ))}
        </Box>

        {/* The product, and a detail of it rather than the whole window.
            What was here was a render of a generic till whose screen read "Spilt Bill", listed
            "Fans" and "Sonpting", priced in dollars and did not add up — under a headline about
            counting birr. This is the register itself, captured in the reader's language.
            It is the only place this screen appears. Reports used to show the same capture again
            three sections down; cropping this one to a detail was an attempt to make the pair read
            as deliberate, and it did not — it was still the Orders and Payments screen twice on one
            page. The register belongs here, whole and above the fold, and Reports stands on the
            figures it lists instead.
            On a phone the frame keeps this page's convention for a wide capture: full window at a
            legible width, scrolling inside its own frame. */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            minWidth: 0,
            border: '1px solid var(--rule)',
            borderRadius: '4px',
            backgroundColor: 'var(--mat)',
            padding: 'var(--mat-pad)',
            overflow: 'hidden',
            overflowX: { xs: 'auto', md: 'hidden' },
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <Box
            component="img"
            src={`/shots/register-${lang}.webp`}
            alt={d.hero.shotAlt}
            width={1600}
            height={1003}
            // Eager and high priority: it is the largest thing above the fold, so it is what the
            // page's LCP is measured on. Every other capture on the page is lazy.
            fetchPriority="high"
            decoding="async"
            sx={{ display: 'block', width: '100%', height: 'auto', minWidth: { xs: 900, md: 0 } }}
          />
        </Box>

      </Container>
    </Box>
  );
}
