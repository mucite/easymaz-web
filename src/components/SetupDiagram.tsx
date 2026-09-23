import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { labelSx } from '../theme';
import { useDict } from '../i18n/useDict';

/**
 * The counter, drawn, with a line to each thing on it.
 *
 * <p>Somebody who has never bought a register does not know what a "commissioning charge" buys.
 * A drawing of the counter answers that before any price does. The switch shows the only
 * difference between the two packages: which of these things we bring, and which the restaurant
 * brings.
 *
 * <p>Drawn inline rather than photographed, in the same hairline as the icons, so it themes with
 * the page and weighs nothing. On a phone the labels would be unreadably small inside the drawing,
 * so there the drawing carries numbers and the names are listed under it.
 *
 * <p>The entrance is CSS, so the prerendered page animates at first paint without waiting for
 * JavaScript, and a reader who asks for reduced motion gets the finished drawing.
 */
type Key = 'ups' | 'minipc' | 'drawer' | 'stand' | 'tablet' | 'printer';
type Pkg = 'core' | 'turnkey';

const OURS: Record<Pkg, Key[]> = {
  core: ['minipc'],
  turnkey: ['minipc', 'drawer', 'stand', 'printer', 'ups'],
};

/** Where each label sits and where its line lands on the drawing, in viewBox units. */
const CALLOUTS: { key: Key; anchor: [number, number]; label: [number, number]; align: 'start' | 'middle' | 'end' }[] = [
  { key: 'ups', anchor: [85, 212], label: [85, 150], align: 'middle' },
  { key: 'minipc', anchor: [200, 268], label: [200, 360], align: 'middle' },
  { key: 'stand', anchor: [366, 247], label: [290, 232], align: 'end' },
  { key: 'tablet', anchor: [400, 150], label: [400, 48], align: 'middle' },
  { key: 'drawer', anchor: [470, 288], label: [470, 360], align: 'middle' },
  { key: 'printer', anchor: [640, 226], label: [690, 118], align: 'middle' },
];

export function SetupDiagram() {
  const d = useDict();
  const s = d.pricing.setup;
  const [pkg, setPkg] = useState<Pkg>('core');
  const ours = new Set(OURS[pkg]);
  const cls = (key: Key) => `part ${ours.has(key) ? 'ours' : 'yours'}`;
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
                px: 2,
                py: 1,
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
          maxWidth: 880,
          mx: 'auto',
          '& svg': { display: 'block', width: '100%', height: 'auto', overflow: 'visible' },
          '& .part': {
            fill: 'var(--surface)',
            strokeWidth: 1.6,
            strokeLinejoin: 'round',
            transition: 'stroke 200ms, fill 200ms',
          },
          '& .part.ours': { stroke: 'var(--accent)', fill: 'color-mix(in srgb, var(--accent) 10%, var(--surface))' },
          '& .part.yours': { stroke: 'var(--fg-faint)', strokeDasharray: '5 4' },
          '& .detail': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1.2 },
          '& .counter': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1.6 },
          '& .dot': { fill: 'var(--fg-faint)' },
          '& .lbl': { fontSize: 15, fontFamily: 'inherit', fill: 'var(--fg)' },
          '& .lbl.ours': { fill: 'var(--accent)', fontWeight: 600 },
          '& .num': { display: { xs: 'inline', md: 'none' } },
          '& .txt': { display: { xs: 'none', md: 'inline' } },
          '& .num circle': { stroke: 'none' },
          '& .num circle.ours': { fill: 'var(--accent)' },
          '& .num circle.yours': { fill: 'var(--fg-faint)' },
          '& .num text': { fill: '#fff', fontSize: 22, fontWeight: 700, fontFamily: 'inherit' },
          // The entrance: the counter, then each thing on it, then the lines that name them.
          '@keyframes rise': { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'none' } },
          '@keyframes draw': { from: { strokeDashoffset: 200 }, to: { strokeDashoffset: 0 } },
          '@keyframes fade': { from: { opacity: 0 }, to: { opacity: 1 } },
          '@keyframes feed': { '0%, 20%': { transform: 'translateY(0)' }, '60%, 100%': { transform: 'translateY(-26px)' } },
          '& .enter': { animation: 'rise 500ms ease-out both' },
          '& .lead': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1, strokeDasharray: 200, animation: 'draw 700ms ease-out both' },
          '& .callout-text': { animation: 'fade 400ms ease-out both' },
          '& .paper': { animation: 'feed 3.2s ease-in-out 2.4s infinite alternate' },
          '@media (prefers-reduced-motion: reduce)': {
            '& .enter, & .lead, & .callout-text, & .paper': { animation: 'none' },
            '& .lead': { strokeDasharray: 'none' },
          },
        }}
      >
        <svg viewBox="0 0 800 390" role="img" aria-label={`${s.label}: ${Object.values(s.items).join(', ')}`}>
          {/* The counter top and its front edge. */}
          <path className="counter" d="M20 300H780M40 300v60M760 300v60" />

          {/* UPS, on the counter at the left. */}
          <g className="enter" style={{ animationDelay: '100ms' }}>
            <rect className={cls('ups')} x="40" y="212" width="90" height="88" rx="6" />
            <circle className="detail" cx="85" cy="240" r="7" />
            <path className="detail" d="M60 275h50M60 285h50" />
          </g>

          {/* Mini PC, a small box beside it. */}
          <g className="enter" style={{ animationDelay: '250ms' }}>
            <rect className={cls('minipc')} x="155" y="268" width="90" height="32" rx="5" />
            <path className="detail" d="M168 284h20" />
            <circle className="dot" cx="232" cy="284" r="2.5" />
          </g>

          {/* Cash drawer, wide and low, with the stand and tablet on top of it. */}
          <g className="enter" style={{ animationDelay: '400ms' }}>
            <rect className={cls('drawer')} x="300" y="250" width="240" height="50" rx="4" />
            <path className="detail" d="M395 276h50" />
          </g>
          <g className="enter" style={{ animationDelay: '550ms' }}>
            <path className={cls('stand')} d="M362 250h60l-12-12h-36z" />
            <path className={cls('stand')} d="M388 238l10-50h8l-10 50z" />
          </g>
          <g className="enter" style={{ animationDelay: '700ms' }}>
            <rect className={cls('tablet')} x="330" y="120" width="140" height="92" rx="8" transform="rotate(-8 400 166)" />
            <rect className="detail" x="342" y="131" width="116" height="70" rx="3" transform="rotate(-8 400 166)" />
          </g>

          {/* Receipt printer, with a slip feeding out of its top. */}
          <g className="enter" style={{ animationDelay: '850ms' }}>
            <g className="paper">
              <path className="detail" d="M612 226v-14h56v14" style={{ fill: 'var(--surface)' }} />
              <path className="detail" d="M622 218h36" />
            </g>
            <rect className={cls('printer')} x="590" y="226" width="100" height="74" rx="8" />
            <path className="detail" d="M606 240h68" />
          </g>

          {/* The lines that name them. */}
          {CALLOUTS.map((c, i) => {
            const delay = `${1100 + i * 120}ms`;
            const [ax, ay] = c.anchor;
            const [lx, ly] = c.label;
            const below = ly > ay;
            const endY = below ? ly - 20 : ly + 10;
            const state = ours.has(c.key) ? 'ours' : 'yours';
            return (
              <g key={c.key}>
                <path className="lead" d={`M${ax} ${ay}L${lx} ${endY}`} style={{ animationDelay: delay }} />
                <circle className="dot" cx={ax} cy={ay} r="3" />
                <g className="callout-text" style={{ animationDelay: delay }}>
                  <text className={`lbl txt ${state}`} x={lx} y={ly} textAnchor={c.align}>
                    {s.items[c.key]}
                  </text>
                  <g className="num">
                    <circle className={state} cx={lx} cy={below ? ly - 8 : ly - 4} r="16" />
                    <text x={lx} y={below ? ly - 8 : ly - 4} textAnchor="middle" dominantBaseline="central">
                      {i + 1}
                    </text>
                  </g>
                </g>
              </g>
            );
          })}
        </svg>
      </Box>

      {/* Legend on every screen; the numbered list only where the drawing carries numbers. */}
      <Stack direction="row" sx={{ mt: 2.5, gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
        {[
          { label: s.we, sx: { border: '1.6px solid var(--accent)', backgroundColor: 'color-mix(in srgb, var(--accent) 10%, var(--surface))' } },
          { label: s.you, sx: { border: '1.6px dashed var(--fg-faint)' } },
        ].map((item) => (
          <Stack key={item.label} direction="row" sx={{ alignItems: 'center', gap: 1 }}>
            <Box aria-hidden sx={{ width: 18, height: 12, borderRadius: '2px', ...item.sx }} />
            <Typography variant="body2" sx={{ color: 'var(--fg-dim)' }}>
              {item.label}
            </Typography>
          </Stack>
        ))}
      </Stack>
      <Box
        component="ol"
        sx={{ display: { xs: 'grid', md: 'none' }, listStyle: 'none', m: 0, mt: 2.5, p: 0, rowGap: 1 }}
      >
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
                }}
              >
                {i + 1}
              </Box>
              <Typography variant="body2" sx={{ color: 'var(--fg)' }}>
                {s.items[c.key]}
                <Box component="span" sx={{ color: 'var(--fg-faint)' }}>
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
