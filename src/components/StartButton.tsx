import { Button } from '@mui/material';
import { ArrowIcon } from './Icons';
import { APP_URL } from '../links';

/**
 * The page's primary action, in one place so the destination and the
 * cross-origin attributes cannot drift between the three surfaces that use it
 * (header, hero, closing section).
 *
 * It renders a real `<a>` — MUI gives an anchor as soon as `href` is set — so
 * it is in the tab order and picks up the single `a:focus-visible` ring defined
 * in the theme. `rel="noopener noreferrer"` because the target is a different
 * origin and gets a new tab.
 */
export function StartButton({
  label,
  small = false,
  sx,
}: {
  label: string;
  small?: boolean;
  sx?: object;
}) {
  return (
    <Button
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      variant="contained"
      size={small ? 'small' : 'medium'}
      endIcon={small ? undefined : <ArrowIcon size={18} />}
      sx={sx}
    >
      {label}
    </Button>
  );
}
