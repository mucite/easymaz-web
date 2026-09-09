import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { CounterDrawing } from './CounterDrawing';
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
      sx={{
        ...toneVars('base', dark),
        position: 'relative',
        pt: { xs: 5, md: 9 },
        pb: { xs: 7, md: 10 },
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Copy in the container, the photograph running off the right edge of the window.
            It used to sit in a bordered box beside the copy, vertically centred, which left air
            above and below it and made a hero image read as a screenshot somebody had pasted in.
            Bleeding to the edge and filling the height is what the picture is for: it is the room
            the machine is in, and a room does not have a 1px border around it.
            The column it occupies is reserved by the grid below, so the copy never runs under it.
            On a phone it is an ordinary block under the copy — see the end of this component. */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: 'minmax(0,1fr) minmax(0,1fr)' },
            columnGap: { md: 7 },
            rowGap: { xs: 5, md: 0 },
            alignItems: 'center',
            minHeight: { md: 440 },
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
                // A row on anything wider than a phone; a stack on one. Wrapped into two lines at
                // 390px the row put a leading dot at the start of a line with nothing before it,
                // which reads as a bullet that lost its list. Stacked, the dots have no work to do
                // at all — see the rule below.
                flexDirection: { xs: 'column', sm: 'row' },
                flexWrap: 'wrap',
                alignItems: { xs: 'flex-start', sm: 'center' },
                columnGap: 3,
                rowGap: { xs: 1.25, sm: 1 },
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
                            display: { xs: 'none', sm: 'block' },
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

          {/* On a phone the drawing sits under the copy, at the container's width. */}
          <Box sx={{ display: { md: 'none' } }}>
            <CounterDrawing title={d.hero.shotAlt} />
          </Box>
        </Box>
      </Container>

      {/* What the commissioning charge buys, on a counter: the terminal, an 80 mm receipt printer,
          the cash drawer and the UPS. Drawn rather than photographed — see CounterDrawing.
          It sits in the right half of the hero and is allowed to run past the container, which is
          what keeps it from reading as a picture pasted into a box. */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '48%',
          alignItems: 'center',
          pl: 4,
          pr: { md: 4, lg: 8 },
        }}
      >
        <CounterDrawing title={d.hero.shotAlt} />
      </Box>
    </Box>
  );
}
