import { Box, Typography } from '@mui/material';
import type { Block } from '../content/guides';

/**
 * A run of blocks, set as an article.
 *
 * <p>This was the body of GuidePage and is now shared with the venue pages, which are the same
 * kind of document: a heading, a run of paragraphs, a list, a list of sources, and nothing else.
 * Two copies of this renderer would be two places for a guide and a venue page to start looking
 * like different websites.
 *
 * <p>The measure is the whole design decision. The home page is a brochure and lays out in columns
 * and rails; this is prose somebody reads end to end, so it runs in a single column at about 34rem
 * — roughly 70 characters — and everything else gets out of its way.
 */
export function Prose({ blocks }: { blocks: readonly Block[] }) {
  return (
    <Box component="article" sx={{ mt: { xs: 5, md: 7 }, maxWidth: '34rem' }}>
      {blocks.map((block, i) => {
        if ('h' in block) {
          return (
            <Typography
              key={i}
              component="h2"
              variant="h3"
              sx={{ mt: i === 0 ? 0 : { xs: 5, md: 6.5 }, color: 'var(--fg)' }}
            >
              {block.h}
            </Typography>
          );
        }
        if ('links' in block) {
          return (
            <Box
              key={i}
              component="ul"
              sx={{ m: 0, mt: 2.5, pl: 0, listStyle: 'none', display: 'grid', rowGap: 1.25 }}
            >
              {block.links.map((link) => {
                // Off-site links open in place like any other: this is a list of sources, and a
                // reader checking one comes back with the back button.
                const external = /^https?:\/\//.test(link.href);
                return (
                  <Box component="li" key={link.href}>
                    <Box
                      component="a"
                      href={link.href}
                      rel={external ? 'noopener' : undefined}
                      sx={{
                        color: 'var(--accent)',
                        fontWeight: 500,
                        textDecoration: 'underline',
                        textDecorationThickness: '1px',
                        textUnderlineOffset: '4px',
                        textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
                        transition: 'text-decoration-color 120ms',
                        '&:hover': { textDecorationColor: 'currentColor' },
                      }}
                    >
                      {link.label}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          );
        }
        if ('list' in block) {
          return (
            <Box
              key={i}
              component="ul"
              sx={{ m: 0, mt: 2.5, pl: 0, listStyle: 'none', display: 'grid', rowGap: 1.5 }}
            >
              {block.list.map((item) => (
                <Typography
                  key={item}
                  component="li"
                  sx={{
                    color: 'var(--fg-dim)',
                    lineHeight: 1.65,
                    pl: 2.5,
                    position: 'relative',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: '0.7em',
                      width: 10,
                      height: '1px',
                      backgroundColor: 'var(--fg-faint)',
                    },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Box>
          );
        }
        return (
          <Box key={i}>
            {block.p.map((paragraph) => (
              <Typography key={paragraph} sx={{ mt: 2.5, color: 'var(--fg-dim)', lineHeight: 1.75 }}>
                {paragraph}
              </Typography>
            ))}
          </Box>
        );
      })}
    </Box>
  );
}
