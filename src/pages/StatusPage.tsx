import { Box, Stack, Typography } from '@mui/material';
import { MEASURE } from '../components/layout';
import { PageHead, Section } from '../components/Section';
import { SupportLine } from '../components/SupportLine';
import { useDict } from '../i18n/useDict';

/**
 * Whether the service is working, what is planned, and what is known to be broken.
 *
 * <p>The accreditation field visit for Article 14(1)(e) opens the supplier's own website and looks
 * for this (Website Support §2.5). That is why it is here and not only in the administration
 * application: a status page behind a sign-in is a status page an inspector cannot find and a
 * restaurant cannot read from a phone while the till is down.
 *
 * <p>Prerendered like every other document here, and then filled: the state and the notices are
 * the only live things on it, and src/main.tsx writes them into the marked elements from
 * `/p/status`. Everything else - why there is no percentage, the nightly window, the telephone -
 * is true whether or not any script runs, which is the state this page is read in.
 *
 * <p>What is deliberately *not* prerendered is a verdict. The built HTML says it is checking, never
 * "no known problems": a cached document claiming the service is fine, served during an outage,
 * is worse than one that admits it has not looked yet.
 */
export function StatusPage() {
  const d = useDict();

  return (
    <>
      <PageHead title={d.status.heading} lede={d.status.lede} />

      <Section id="state">
        {/*
          The labels the runtime fill needs, in the language of this document. Handed over as data
          rather than imported, so filling in a word does not pull a dictionary into the bundle of
          a page whose whole point is to load when things are going badly.
        */}
        <script
          type="application/json"
          data-status-labels
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              states: d.status.states,
              kinds: d.status.kinds,
              severities: d.status.severities,
              started: d.status.started,
              until: d.status.until,
              ongoing: d.status.ongoing,
              checkedAt: d.status.checkedAt,
              unreachable: d.status.unreachable,
              noticesNone: d.status.noticesNone,
            }),
          }}
        />

        <Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              data-status="dot"
              aria-hidden
              sx={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                flex: '0 0 auto',
                backgroundColor: 'var(--fg-faint)',
                '&[data-state="OPERATIONAL"]': { backgroundColor: 'var(--accent)' },
                '&[data-state="DEGRADED"]': { backgroundColor: '#c47f17' },
                '&[data-state="DOWN"]': { backgroundColor: '#c2401f' },
              }}
            />
            <Typography
              component="p"
              data-status="state"
              role="status"
              sx={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--fg)' }}
            >
              {d.status.checking}
            </Typography>
          </Stack>
          <Typography variant="body2" data-status="checked-at" sx={{ color: 'var(--fg-faint)' }} />
        </Stack>
      </Section>

      <Section id="notices" title={d.status.noticesTitle}>
        {/* Replaced wholesale by the fill. Until then it says nothing it cannot stand behind. */}
        <Box data-status="notices">
          <Typography variant="body2" sx={{ color: 'var(--fg-dim)', maxWidth: MEASURE.prose }}>
            {d.status.checking}
          </Typography>
        </Box>
      </Section>

      <Section id="maintenance" tone="tint" title={d.status.maintenanceTitle}>
        <Typography variant="body2" sx={{ color: 'var(--fg-dim)', maxWidth: MEASURE.prose }}>
          {d.status.maintenanceBody.replace('{from}', '03:00').replace('{to}', '05:00')}
        </Typography>
      </Section>

      <Section id="uptime" title={d.status.uptimeTitle}>
        <Typography variant="body2" sx={{ color: 'var(--fg-dim)', maxWidth: MEASURE.prose }}>
          {d.status.uptimeBody}
        </Typography>
      </Section>

      <Section id="support" tone="tint" title={d.status.supportTitle}>
        <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
          <Typography variant="body2" sx={{ color: 'var(--fg-dim)', maxWidth: MEASURE.prose }}>
            {d.status.supportBody}
          </Typography>
          <SupportLine />
        </Stack>
      </Section>
    </>
  );
}
