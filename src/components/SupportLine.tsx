import * as React from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { labelSx, mono } from '../theme';
import { useDict } from '../i18n/useDict';

interface SupportContact {
  phone: string;
  hours: string;
  /**
   * The longer band, for a Box that cannot register a sale. Optional because a cloud that predates
   * the split sends both bands joined inside `hours` — see the band list below.
   */
  hoursCritical?: string;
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

  /**
   * The two schedules Schedule 1 §4.1 commits to, as two lines.
   *
   * <p>They are two fields on the endpoint now. The middot split is kept only for a cloud that has
   * not been redeployed yet: it used to serve both bands joined in `hours`, and a site that printed
   * that verbatim showed one confusing opening time. Once every deployment is on the two-field
   * response this reduces to the first branch and the fallback pair.
   */
  const served = contact?.hours ?? d.support.fallbackHours;
  const [ordinary, joined] = served.includes('·')
    ? [served.slice(0, served.indexOf('·')).trim(), served.slice(served.indexOf('·') + 1).trim()]
    : [served, undefined];
  const hoursCritical = contact
    ? (contact.hoursCritical ?? joined)
    : (joined ?? d.support.fallbackHoursCritical);
  const bands = [ordinary, hoursCritical].filter(Boolean) as string[];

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
      {/* One band a line. Ordinary hours, then the hours that apply when a restaurant cannot
          sell — which is the one somebody is reading this page to find. */}
      {bands.map((band) => (
        <Typography key={band} variant="body2" sx={{ color: 'var(--fg-dim)' }}>
          {band}
        </Typography>
      ))}
      {/* The two hours are not a service level we chose, and the clause is narrower than it looks:
          what Article 22(1)(b)(1) turns on is not the call being answered but the supplier
          confirming the fault CANNOT be resolved within two hours. That confirmation is the
          restaurant's cover for invoicing on paper. Article 22(1)(b)(1) makes the answer a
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
