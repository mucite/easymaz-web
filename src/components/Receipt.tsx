import { Box } from '@mui/material';
import { useDict, useLang } from '../i18n/useDict';
import { Shot } from './Shot';

/**
 * The receipt and nothing else: no border, no shadow, no frame around it. The capture
 * is cropped to the slip itself, so no app background or rounded card shows. Lazy: below the fold.
 */
export function Receipt({ height = { xs: 380, md: 480 } }: { height?: object }) {
  const d = useDict();
  const lang = useLang();
  return (
    <Box sx={{ mx: 'auto', width: 'fit-content', backgroundColor: '#fff', lineHeight: 0 }}>
      <Shot name="receipt" lang={lang} alt={d.how.shots.receiptAlt} imgSx={{ height, width: 'auto', maxWidth: '100%' }} />
    </Box>
  );
}
