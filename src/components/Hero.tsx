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

  return (
    <Box
      component="div"
      id="top"
      sx={{ ...toneVars('base', dark), pt: { xs: 5, md: 9 }, pb: { xs: 7, md: 10 } }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: '46rem' }}>
          <Eyebrow>{d.hero.eyebrow}</Eyebrow>
          <Typography variant="h1" sx={{ mt: 2.5, maxWidth: '15em' }}>
            {d.hero.title}
          </Typography>
          <Typography sx={{ mt: 3, color: 'var(--fg-dim)', maxWidth: '32rem', fontSize: '1.0625rem' }}>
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

        {/* The product, and a detail of it rather than the whole window.
            What was here was a render of a generic till whose screen read "Spilt Bill", listed
            "Fans" and "Sonpting", priced in dollars and did not add up — under a headline about
            counting birr. This is the register itself, captured in the reader's language.
            The Reports section shows the same capture in full, so this one is cropped: the same
            picture twice on one page reads as a page that ran out of pictures, and an editorial
            would do it this way round anyway — the detail where the eye lands, the full context
            further down where the claims about it are made. Cropped to the takings and the two
            settled orders, which is what the headline is about.
            The crop is a desktop move only. On a phone the frame keeps this page's own convention
            for a wide capture — full window, legible width, scrolling inside its frame — because
            cropping into 390px leaves the figures too small to read and shrinking the whole window
            into it leaves a thumbnail. */}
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
            sx={{
              overflow: { md: 'hidden' },
              borderRadius: '2px',
              // Wider than the capture, so the crop takes a band out of it rather than scaling the
              // whole thing down. No ratio below md: there the image keeps its own height and the
              // frame scrolls.
              aspectRatio: { md: '16 / 6.2' },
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
              sx={{
                display: 'block',
                width: '100%',
                minWidth: { xs: 900, md: 0 },
                height: { xs: 'auto', md: '100%' },
                objectFit: { md: 'cover' },
                // Down the image rather than through the middle of it: the top of that screen is a
                // breadcrumb and a filter row, and the money — takings, table totals, cash tendered
                // — sits below them.
                objectPosition: { md: '50% 74%' },
              }}
            />
          </Box>
        </Box>

        {/* Three facts on a rail that closes the hero. Two tiers per cell: the
            fact, then a quieter qualifier under it. The rail is scanned rather
            than read, so the eye should land on three short things and only
            drop into the detail if it wants to — a single long phrase per cell
            wrapped to two lines and read as three more sentences of body copy. */}
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            mt: { xs: 5, md: 7 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0,1fr))' },
            borderTop: '1px solid var(--rule)',
            borderBottom: '1px solid var(--rule)',
          }}
        >
          {d.hero.facts.map((fact, i) => (
            <Box
              component="li"
              key={fact.label}
              sx={{
                py: { xs: 2, sm: 2.5 },
                pl: { sm: i === 0 ? 0 : 3 },
                borderTop: { xs: i === 0 ? 'none' : '1px solid var(--rule)', sm: 'none' },
                borderLeft: { sm: i === 0 ? 'none' : '1px solid var(--rule)' },
              }}
            >
              <Box
                sx={{
                  ...labelSx({ track: '0.01em', size: '0.9rem', caps: false, weight: 500 }),
                  color: 'var(--fg)',
                }}
              >
                {fact.label}
              </Box>
              <Box
                sx={{
                  mt: 0.4,
                  ...labelSx({ track: '0.06em', size: '0.68rem', caps: true }),
                  color: 'var(--fg-faint)',
                }}
              >
                {fact.detail}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
