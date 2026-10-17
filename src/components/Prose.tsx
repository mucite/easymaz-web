import { Box, Typography } from '@mui/material';
import type { Block } from '../content/guides';
import { DotList } from './Lists';
import { TextLink } from './Actions';

/** A guide or venue article: headings, paragraphs, lists and links, at a reading measure. */
export function Prose({ blocks }: { blocks: readonly Block[] }) {
  return (
    <Box component="article" sx={{ maxWidth: '40rem' }}>
      {blocks.map((block, i) => {
        if ('h' in block) {
          return (
            <Typography key={i} component="h2" variant="h3" sx={{ mt: i === 0 ? 0 : { xs: 5, md: 6 }, color: 'var(--fg)' }}>
              {block.h}
            </Typography>
          );
        }
        if ('links' in block) {
          return (
            <Box key={i} component="ul" sx={{ m: 0, mt: 2.5, pl: 0, listStyle: 'none', display: 'grid', rowGap: 1.25 }}>
              {block.links.map((link) => (
                <li key={link.href}>
                  <TextLink href={link.href}>{link.label}</TextLink>
                </li>
              ))}
            </Box>
          );
        }
        if ('list' in block) {
          return (
            <Box key={i} sx={{ mt: 2.5 }}>
              <DotList items={block.list} />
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
