import * as React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';

interface SupportContact {
  phone: string;
  hours: string;
  answerWithin: string;
}

/**
 * The support line, published where somebody looking for it would look.
 *
 * <p>Article 14(1)(e) of Directive 1142/2026 requires an organised support centre reachable **by
 * website and telephone**. A restaurant already has both inside the administration application. This
 * page had neither: it offered to ring a prospect back, which is selling, and published no way to
 * reach support at all — so the first place an assessor looks for the support centre showed nothing.
 *
 * <p>Fetched rather than written into the copy, from the same public endpoint the till and the
 * diner's phone read. The number and the hours are configuration that reaches every screen at once,
 * and a number typed into a translation file is one that was true on the day somebody typed it. The
 * fallback below is the last known figure, shown only if the request fails — on a marketing page a
 * stale number still connects a caller to somebody, where an empty space connects them to nothing.
 */
const API = (import.meta.env.VITE_API_URL as string | undefined) ?? 'https://api.easymaz.app';

export function SupportLine() {
  const d = useDict();
  const [contact, setContact] = React.useState<SupportContact | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    fetch(`${API}/p/support`)
      .then((response) => (response.ok ? response.json() : null))
      .then((body) => {
        if (!cancelled && body?.data?.phone) {
          setContact(body.data as SupportContact);
        }
      })
      .catch(() => {
        /* The fallback below stands. A support number is not worth an error state. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const phone = contact?.phone ?? d.support.fallbackPhone;
  const hours = contact?.hours ?? d.support.fallbackHours;

  return (
    <Stack spacing={1.25} sx={{ alignItems: 'flex-start', pt: 1 }}>
      <Typography component="p" sx={{ ...labelSx({ track: '0.14em' }), color: 'var(--fg-faint)' }}>
        {d.support.label}
      </Typography>
      <Box
        component="a"
        href={`tel:${phone.replace(/\s+/g, '')}`}
        sx={{
          fontFamily: mono,
          fontSize: '1.0625rem',
          color: 'var(--fg)',
          textDecoration: 'none',
          borderBottom: '1px solid var(--rule)',
          '&:hover': { borderColor: 'var(--fg)' },
        }}
      >
        {phone}
      </Box>
      {/* Two schedules, on two lines. The cloud serves them as one string joined with a middot —
          ordinary hours, then the longer hours that apply when the system is down — and run
          together they read as one confusing opening time. Split for display only: the value is
          the cloud's, and a string without the separator is shown exactly as it arrived. */}
      {hours.split('·').map((part) => (
        <Typography key={part} variant="body2" sx={{ color: 'var(--fg-dim)' }}>
          {part.trim()}
        </Typography>
      ))}
      {/* The two hours are not a service level we chose. Article 22(1)(b)(1) makes the answer a
          condition of the restaurant's own cover for invoicing on paper, so it belongs beside the
          number rather than in a document they read once — and it is two sentences, because what
          the answer gets them has to land before the clause number does. */}
      <Typography variant="body2" sx={{ color: 'var(--fg)' }}>
        {d.support.answerWithin}
      </Typography>
      <Typography variant="body2" sx={{ color: 'var(--fg-dim)' }}>
        {d.support.answerWithinNote}
      </Typography>
    </Stack>
  );
}
