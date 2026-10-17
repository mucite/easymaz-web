import { Box } from '@mui/material';
import { useDict, useLang } from '../i18n/useDict';
import { Shot } from './Shot';

/** The receipt capture, framed, sized by height like a paper slip. Lazy: always below the fold. */
export function Receipt({ height = { xs: 380, md: 480 } }: { height?: object }) {
  const d = useDict();
  const lang = useLang();
  return (
    <Box sx={{ mx: 'auto', width: 'fit-content', border: '1px solid var(--rule)', borderRadius: '16px', boxShadow: 'var(--c-shadow)', backgroundColor: 'var(--mat)', padding: 'var(--mat-pad)', overflow: 'hidden' }}>
      <Shot name="receipt" lang={lang} alt={d.how.shots.receiptAlt} imgSx={{ height, width: 'auto', maxWidth: '100%' }} />
    </Box>
  );
}
