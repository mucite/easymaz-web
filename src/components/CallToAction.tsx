import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Eyebrow } from './Section';
import { StartButton } from './StartButton';
import { toneVars } from './tone';
import { useDict } from '../i18n/useDict';

/**
 * Somewhere to act, in the middle of the page.
 *
 * <p>Between the hero and the pricing a reader passed four sections and about four thousand pixels
 * with nothing to press. The two places to act were the top of the page, before they were
 * convinced, and the bottom, after the argument was over — which asks a buyer to remember where the
 * button was and scroll back to it.
 *
 * <p>It sits after the compliance section on purpose. That is where the page has just made the
 * argument an owner cannot solve by doing nothing, so it is the moment they are most likely to want
 * a person rather than another paragraph.
 *
 * <p>The same two actions as the hero, deliberately: a page that offers a different next step every
 * time it asks is a page that has not decided what it wants. And what it says between them is the
 * thing a buyer of a 149,000 birr installation actually wants to hear — that somebody comes,
 * measures the room, installs it and tests it before it is theirs.
 */
export function CallToAction() {
  const d = useDict();
  const dark = useTheme().palette.mode === 'dark';

  return (
    <Box
      component="section"
      sx={{
        ...toneVars('base', dark),
        borderTop: '1px solid var(--rule)',
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: 'minmax(0,1.4fr) minmax(0,1fr)' },
            columnGap: { md: 8 },
            rowGap: { xs: 3.5, md: 0 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Eyebrow>{d.cta.eyebrow}</Eyebrow>
            <Typography
              variant="h3"
              component="p"
              sx={{ mt: 1.5, color: 'var(--fg)', maxWidth: '26rem' }}
            >
              {d.cta.title}
            </Typography>
            <Typography sx={{ mt: 2, color: 'var(--fg-dim)', maxWidth: '32rem', lineHeight: 1.65 }}>
              {d.cta.body}
            </Typography>
          </Box>

          <Stack
            direction={{ xs: 'column', sm: 'row', md: 'column' }}
            spacing={1.5}
            sx={{ justifySelf: { md: 'end' }, width: { md: '100%' }, maxWidth: { md: 280 } }}
          >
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
        </Box>
      </Container>
    </Box>
  );
}
