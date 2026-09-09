import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Eyebrow } from './Section';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

export function Hero() {
  const d = useDict();
  const theme = useTheme();
  const dark = theme.palette.mode === 'dark';

  // No id="top" on the hero. The wordmark linked to one, and jumping to an anchor that begins below
  // a 72px masthead and a 48px rail scrolled the page to 122px — so /#top loaded looking like the
  // top of the page had been cut off. The wordmark goes to / instead.
  return (
    <Box
      component="div"
      sx={{ ...toneVars('base', dark), pt: { xs: 5, md: 9 }, pb: { xs: 7, md: 10 } }}
    >
      <Container maxWidth="lg">
        {/* Copy left, the machine right.
            Four things on the left — a label, a headline, one sentence and two buttons, with the
            facts as a caption under them — and one photograph on the right. The hero was seven
            separate blocks stacked down the page before that, which is a lot of reading in the
            place a visitor has the least patience for it.
            One column on a phone, photograph last. */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: 'minmax(0,1fr) minmax(0,1fr)' },
            columnGap: { md: 7 },
            rowGap: { xs: 5, md: 0 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Eyebrow>{d.hero.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 2, maxWidth: '13em' }}>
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
                sx={{
                  borderColor: 'var(--fg-faint)',
                  color: 'var(--fg)',
                  '&:hover': { borderColor: 'var(--fg)', backgroundColor: 'var(--surface)' },
                }}
              >
                {d.hero.secondary}
              </Button>
            </Stack>

            {/* Three facts on one line, separated by dots. Stacked, each with a rule under it, they
                were a second paragraph pretending to be a list. */}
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
                    ...labelSx({ track: '0.05em', size: '0.7rem' }),
                    color: 'var(--fg-faint)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2.5,
                    // The dot leads each item after the first rather than trailing it. Trailing, a
                    // wrap left the mark dangling at the end of a line with nothing after it;
                    // leading, the same wrap reads as a bulleted continuation.
                    '&::before':
                      i === 0
                        ? {}
                        : {
                            content: '""',
                            width: 3,
                            height: 3,
                            borderRadius: '50%',
                            backgroundColor: 'var(--fg-faint)',
                            flex: '0 0 auto',
                          },
                  }}
                >
                  {fact}
                </Box>
              ))}
            </Box>
          </Box>

          {/* What the commissioning charge actually buys, on a counter: the terminal, an 80 mm
              receipt printer, the cash drawer and the UPS beside it. The captures further down the
              page show what is on the screen; this shows what arrives in the room, which is what a
              buyer of a six-figure installation is picturing. */}
          <Box
            sx={{
              minWidth: 0,
              border: '1px solid var(--rule)',
              borderRadius: '4px',
              backgroundColor: 'var(--mat)',
              padding: 'var(--mat-pad)',
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src="/counter.webp"
              alt={d.hero.shotAlt}
              width={1376}
              height={768}
              // The largest thing above the fold, so it is what the page's LCP is measured on.
              fetchPriority="high"
              decoding="async"
              sx={{ display: 'block', width: '100%', height: 'auto', borderRadius: '2px' }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
