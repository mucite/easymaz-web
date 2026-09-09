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
        {/* Two columns, both of them inside the container: copy left, the drawing right.
            The drawing was absolutely positioned against the hero's right edge, which is what a
            full-bleed photograph wants — it was the room the machine stood in, and a room has no
            margin. A line drawing is not a room. Hung off the window like that it cleared the
            container and sat jammed into the corner of the screen, aligned to nothing on the page.
            In the grid cell it lines up with the container the rest of the document uses, and it
            centres against the copy instead of running away from it. */}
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
                    // The dot trails each item but the last. A wrapping row has to break somewhere
                    // and the mark ends up at an edge either way: leading, it starts the new line
                    // as a bullet with no list, which is what happened at 1024px; trailing, it
                    // closes the line it is on and reads as "continues". Hidden on xs, where the
                    // items stack and separators have nothing to separate.
                    '&::after':
                      i === d.hero.facts.length - 1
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

          {/* On a phone this cell simply falls under the copy, at the container's width. */}
          <Box sx={{ justifySelf: { md: 'center' }, width: '100%', maxWidth: { md: 560 } }}>
            <CounterDrawing title={d.hero.shotAlt} />
          </Box>
        </Box>
      </Container>

    </Box>
  );
}
