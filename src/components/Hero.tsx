import { Box, Container, Stack, Typography } from '@mui/material';
import { Eyebrow } from './Section';
import { PrimaryAction, TextLink } from './Actions';
import { toneVars } from './tone';
import { useDict } from '../i18n/useDict';

/**
 * The hero photograph (an owner at the counter with the cash, the card terminal and the receipts),
 * the same 1584 x 672 frame as before, now in AVIF with the WebP files as the fallback. It sits in
 * a 16:10 frame held to the right, so it renders about 1.47 times the frame's width: the sizes
 * below say so, and the browser picks the file that is sharp at that width.
 */
const WIDTHS = [880, 1280, 1584] as const;
const srcset = (ext: 'avif' | 'webp') => WIDTHS.map((w) => `/hero/sales-easymaz-${w}.${ext} ${w}w`).join(', ');
const SIZES = '(min-width: 1200px) 830px, (min-width: 900px) 68vw, 148vw';

export function Hero() {
  const d = useDict();

  return (
    <Box sx={{ ...toneVars('base'), pt: { xs: 4, md: 8 }, pb: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { md: 'minmax(0, 1.05fr) minmax(0, 1fr)' },
            gap: { xs: 4, md: 7 },
            alignItems: 'center',
          }}
        >
          <Box>
            <Eyebrow>{d.hero.eyebrow}</Eyebrow>
            <Typography variant="h1" sx={{ mt: 1.5, maxWidth: '12em' }}>
              {d.hero.title}
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 3, p: 0, display: 'grid', rowGap: 1 }}>
              {d.hero.points.map((point) => (
                <Typography
                  key={point}
                  component="li"
                  sx={{
                    position: 'relative',
                    pl: 3.5,
                    color: 'var(--fg)',
                    fontSize: { xs: '1.0625rem', md: '1.1875rem' },
                    lineHeight: 1.45,
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: '0.32em',
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      backgroundColor: 'var(--c-primary)',
                    },
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: '6px',
                      top: 'calc(0.32em + 4px)',
                      width: '5px',
                      height: '9px',
                      border: 'solid var(--c-on-primary)',
                      borderWidth: '0 2px 2px 0',
                      transform: 'rotate(45deg)',
                    },
                  }}
                >
                  {point}
                </Typography>
              ))}
            </Box>
            <Stack direction="row" sx={{ mt: 4, gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
              <PrimaryAction href="#contact">{d.hero.primary}</PrimaryAction>
              <TextLink href="#plans">{d.hero.secondary}</TextLink>
            </Stack>
          </Box>

          <Box
            component="picture"
            sx={{
              display: 'block',
              borderRadius: '16px',
              overflow: 'hidden',
              aspectRatio: '16 / 10',
              backgroundColor: 'var(--c-soft)',
              boxShadow: 'inset 0 0 0 1px var(--rule)',
            }}
          >
            <source type="image/avif" srcSet={srcset('avif')} sizes={SIZES} />
            <source type="image/webp" srcSet={srcset('webp')} sizes={SIZES} />
            {/* Decorative: the copy beside it says everything it shows. */}
            <Box
              component="img"
              src="/hero/sales-easymaz-1280.webp"
              width={1584}
              height={672}
              alt=""
              loading="eager"
              fetchPriority="high"
              decoding="async"
              sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: '80% 50%', filter: 'var(--c-photo-dim)' }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
