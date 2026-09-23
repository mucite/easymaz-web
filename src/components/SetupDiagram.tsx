import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

/**
 * The counter, drawn, with a line to each thing on it.
 *
 * <p>Somebody who has never bought a register does not know what "equipment" means here. A drawing
 * of the counter answers that before any price does, and the switch shows the only difference
 * between the two packages: which of these things we bring, and which the restaurant brings.
 *
 * <p>Drawn to be read as a counter rather than as a diagram: the terminal stands on the cash
 * drawer, the printer and the mini PC sit beside it, and the UPS stands on the floor underneath.
 * Inline SVG in the page's hairline, so it themes with the page. On a phone the names would be
 * too small inside the drawing, so there it carries numbers and the names are listed under it.
 *
 * <p>The only motion is the drawing fading in once, in CSS so the prerendered page does it without
 * waiting for JavaScript, and none at all for a reader who asks for reduced motion.
 */
type Key = 'terminal' | 'drawer' | 'printer' | 'minipc' | 'ups';
type Pkg = 'core' | 'turnkey';

const OURS: Record<Pkg, Key[]> = {
  core: ['minipc'],
  turnkey: ['terminal', 'drawer', 'printer', 'minipc', 'ups'],
};

/** Where each line starts on the drawing, where it ends, and where its name sits, in viewBox units. */
const CALLOUTS: {
  key: Key;
  from: [number, number];
  to: [number, number];
  label: [number, number];
  align: 'start' | 'middle' | 'end';
}[] = [
  { key: 'terminal', from: [370, 104], to: [370, 72], label: [370, 42], align: 'middle' },
  { key: 'minipc', from: [190, 246], to: [190, 202], label: [190, 172], align: 'middle' },
  { key: 'printer', from: [606, 212], to: [636, 166], label: [640, 136], align: 'middle' },
  { key: 'drawer', from: [470, 250], to: [560, 322], label: [568, 327], align: 'start' },
  { key: 'ups', from: [160, 336], to: [236, 336], label: [244, 341], align: 'start' },
];

export function SetupDiagram() {
  const d = useDict();
  const s = d.pricing.setup;
  const [pkg, setPkg] = useState<Pkg>('core');
  const ours = new Set(OURS[pkg]);
  const state = (key: Key) => (ours.has(key) ? 'ours' : 'yours');
  const names = d.pricing.packages.map((p) => p.name);

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 2 }}>
        <Typography component="h2" variant="h3">
          {s.label}
        </Typography>
        <Stack
          direction="row"
          role="radiogroup"
          aria-label={s.switchLabel}
          sx={{ border: '1px solid var(--rule)', borderRadius: '4px', p: '3px', alignSelf: { xs: 'flex-start', sm: 'auto' } }}
        >
          {(['core', 'turnkey'] as Pkg[]).map((key, i) => (
            <Box
              key={key}
              component="button"
              type="button"
              role="radio"
              aria-checked={pkg === key}
              onClick={() => setPkg(key)}
              sx={{
                ...labelSx({ track: '0.12em', size: '0.72rem' }),
                cursor: 'pointer',
                border: 0,
                borderRadius: '3px',
                px: 2.25,
                py: 1.1,
                color: pkg === key ? '#fff' : 'var(--fg-dim)',
                backgroundColor: pkg === key ? 'var(--accent)' : 'transparent',
                transition: 'background-color 160ms, color 160ms',
              }}
            >
              {names[i]}
            </Box>
          ))}
        </Stack>
      </Stack>

      <Box
        sx={{
          mt: { xs: 3, md: 4 },
          maxWidth: 860,
          mx: 'auto',
          '@keyframes counterIn': { from: { opacity: 0 }, to: { opacity: 1 } },
          '& svg': { display: 'block', width: '100%', height: 'auto', overflow: 'visible', animation: 'counterIn 600ms ease-out both' },
          '@media (prefers-reduced-motion: reduce)': { '& svg': { animation: 'none' } },
          '& .part': { strokeWidth: 1.6, strokeLinejoin: 'round', transition: 'stroke 250ms, fill 250ms' },
          '& .part.ours': { stroke: 'var(--accent)', fill: 'color-mix(in srgb, var(--accent) 16%, var(--surface))' },
          '& .part.yours': { stroke: 'var(--fg-faint)', fill: 'var(--surface)', strokeDasharray: '5 4' },
          '& .detail': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1.2 },
          '& .screen': { fill: 'var(--c-base)', stroke: 'var(--fg-faint)', strokeWidth: 1 },
          '& .furniture': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1.4 },
          '& .slab': { fill: 'var(--surface)', stroke: 'var(--fg-faint)', strokeWidth: 1.4 },
          '& .lead': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1 },
          '& .dot': { fill: 'var(--fg-dim)' },
          '& .name': { fontSize: 15, fontFamily: 'inherit', fill: 'var(--fg)', transition: 'fill 250ms' },
          '& .name.ours': { fill: 'var(--accent)', fontWeight: 600 },
          '& .who': { fontSize: 11.5, fontFamily: 'inherit', fill: 'var(--fg-faint)', letterSpacing: '0.04em' },
          '& .who.ours': { fill: 'var(--accent)' },
          '& .num': { display: { xs: 'inline', md: 'none' } },
          '& .txt': { display: { xs: 'none', md: 'inline' } },
          '& .num circle': { transition: 'fill 250ms' },
          '& .num circle.ours': { fill: 'var(--accent)' },
          '& .num circle.yours': { fill: 'var(--fg-faint)' },
          '& .num text': { fill: '#fff', fontSize: 22, fontWeight: 700, fontFamily: 'inherit' },
        }}
      >
        <svg viewBox="0 0 800 400" role="img" aria-label={`${s.label}: ${Object.values(s.items).join(', ')}`}>
          {/* The counter: its top, two legs and the floor. */}
          <rect className="slab" x="40" y="270" width="720" height="12" rx="2" />
          <path className="furniture" d="M64 282V380M736 282V380" />
          <path className="furniture" d="M20 380H780" style={{ opacity: 0.6 }} />

          {/* UPS, on the floor under the counter. */}
          <rect className={`part ${state('ups')}`} x="92" y="304" width="68" height="76" rx="5" />
          <circle className="detail" cx="126" cy="324" r="6" />
          <path className="detail" d="M106 352h40M106 360h40" />

          {/* Mini PC, a small box beside the drawer. */}
          <rect className={`part ${state('minipc')}`} x="150" y="246" width="80" height="24" rx="4" />
          <path className="detail" d="M162 258h18" />
          <circle className="dot" cx="218" cy="258" r="2" />

          {/* Cash drawer on the counter, with the POS terminal standing on it. */}
          <rect className={`part ${state('drawer')}`} x="260" y="224" width="220" height="46" rx="3" />
          <path className="detail" d="M345 250h50" />
          <path className={`part ${state('terminal')}`} d="M334 224h72l-6-8h-60z" />
          <rect className={`part ${state('terminal')}`} x="363" y="192" width="14" height="24" />
          <rect className={`part ${state('terminal')}`} x="290" y="96" width="160" height="100" rx="6" />
          <rect className="screen" x="300" y="105" width="140" height="82" rx="2" />
          <path className="detail" d="M308 116h56M308 128h40M308 140h48M388 116h44v58h-44z" style={{ opacity: 0.7 }} />

          {/* Receipt printer, with the end of a slip showing. */}
          <rect className={`part ${state('printer')}`} x="552" y="212" width="96" height="58" rx="7" />
          <path className="detail" d="M572 212v-10h56v10" />
          <path className="detail" d="M566 228h68" />

          {/* The lines that name them. */}
          {CALLOUTS.map((c, i) => {
            const st = state(c.key);
            const [lx, ly] = c.label;
            const numX = c.align === 'start' ? lx + 16 : lx;
            const numY = ly - 6;
            return (
              <g key={c.key}>
                <path className="lead" d={`M${c.from[0]} ${c.from[1]}L${c.to[0]} ${c.to[1]}`} />
                <circle className="dot" cx={c.from[0]} cy={c.from[1]} r="3" />
                <g className="txt">
                  <text className={`name ${st}`} x={lx} y={ly} textAnchor={c.align}>
                    {s.items[c.key]}
                  </text>
                  <text className={`who ${st}`} x={lx} y={ly + 17} textAnchor={c.align}>
                    {st === 'ours' ? s.we : s.you}
                  </text>
                </g>
                <g className="num">
                  <circle className={st} cx={numX} cy={numY} r="16" />
                  <text x={numX} y={numY} textAnchor="middle" dominantBaseline="central">
                    {i + 1}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </Box>

      {/* On a phone the names are listed here, against the numbers in the drawing. */}
      <Box component="ol" sx={{ display: { xs: 'grid', md: 'none' }, listStyle: 'none', m: 0, mt: 2.5, p: 0, rowGap: 1 }}>
        {CALLOUTS.map((c, i) => {
          const isOurs = ours.has(c.key);
          return (
            <Stack component="li" key={c.key} direction="row" sx={{ alignItems: 'center', gap: 1.5 }}>
              <Box
                aria-hidden
                sx={{
                  width: 24,
                  height: 24,
                  flexShrink: 0,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#fff',
                  backgroundColor: isOurs ? 'var(--accent)' : 'var(--fg-faint)',
                  transition: 'background-color 250ms',
                }}
              >
                {i + 1}
              </Box>
              <Typography variant="body2" sx={{ color: 'var(--fg)' }}>
                {s.items[c.key]}
                <Box component="span" sx={{ color: isOurs ? 'var(--accent)' : 'var(--fg-faint)' }}>
                  {' · '}
                  {isOurs ? s.we : s.you}
                </Box>
              </Typography>
            </Stack>
          );
        })}
      </Box>
    </Box>
  );
}
