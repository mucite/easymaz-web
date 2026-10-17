import { Box } from '@mui/material';
import { useDict, useLang } from '../i18n/useDict';
import { Shot } from './Shot';

/**
 * The receipt, as paper: square edges, a hairline and a soft drop, nothing around it. The capture
 * is cropped to the slip itself, so no app background or rounded card shows. Lazy: below the fold.
 */
export function Receipt({ height = { xs: 380, md: 480 } }: { height?: object }) {
  const d = useDict();
  const lang = useLang();
  return (
    <Box sx={{ mx: 'auto', width: 'fit-content', border: '1px solid var(--rule)', boxShadow: '0 1px 2px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.06)', backgroundColor: '#fff', lineHeight: 0 }}>
      <Shot name="receipt" lang={lang} alt={d.how.shots.receiptAlt} imgSx={{ height, width: 'auto', maxWidth: '100%' }} />
    </Box>
  );
}
