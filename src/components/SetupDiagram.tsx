import { Box, Stack, Typography } from '@mui/material';
import { useDict } from '../i18n/useDict';
import { MEASURE, SPACE } from './layout';

/**
 * The counter, drawn, with a line to each thing on it.
 *
 * <p>Somebody who has never bought a register does not know what "equipment" means here. A drawing
 * of the counter answers that before any price does, and it shows the only difference between the
 * two packages at once, without making the reader pick one: the mini PC comes in both (solid), the
 * rest comes in Turnkey or is the restaurant's own (dashed).
 *
 * <p>Drawn to be read as a counter rather than as a diagram: the terminal stands on the cash
 * drawer, the printer and the mini PC sit beside it, and the UPS stands on the floor underneath.
 * Inline SVG in the page's hairline, so it themes with the page. On a phone the names would be
 * too small inside the drawing, so there it carries numbers and the names are listed under it.
 *
 * <p>No script: the package switch is two radio buttons, neither checked at first, and CSS
 * (`:has()`) relabels and redraws the parts for the one picked.
 */
type Key = 'terminal' | 'drawer' | 'printer' | 'minipc' | 'ups';
/** What comes in both packages; everything else on the drawing comes in Turnkey only. */
const IN_BOTH: Key[] = ['minipc'];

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
  const names = d.pricing.packages.map((pkg) => pkg.name);
  const ours = (key: Key) => (IN_BOTH.includes(key) ? 'part always' : 'part');
  // Colour says who brings it: green, filled, for what comes from us; grey, dashed, for what the
  // restaurant brings itself. Unpicked, the mini PC (in both packages) is green and the rest grey.
  const oursPart = {
    stroke: 'var(--c-primary)',
    fill: 'color-mix(in srgb, var(--c-primary) 18%, var(--surface))',
    strokeDasharray: 'none',
  };
  const yoursPart = { stroke: 'var(--fg-faint)', fill: 'var(--surface)', strokeDasharray: '5 4' };
  const core = '&:has(input[value="core"]:checked)';
  const turnkey = '&:has(input[value="turnkey"]:checked)';
  const show = { display: 'inline' };
  const hide = { display: 'none' };
  const ourLabel = { fill: 'var(--c-primary)', color: 'var(--c-primary)', fontWeight: 600 };

  // Nothing is picked to begin with: each part says which package brings it. Picking a package
  // then answers for that package alone, "We bring it" or "You bring it", and Turnkey draws every
  // part green. Two radio buttons and CSS :has(); no script.
  return (
    <Box
      sx={{
        '& .part': { strokeWidth: 1.6, strokeLinejoin: 'round', transition: 'stroke 160ms, fill 160ms', ...yoursPart },
        '& .part.always': oursPart,
        [`${turnkey} .part`]: oursPart,
        '& .ours-c': { fill: 'var(--fg-faint)', color: 'var(--fg-faint)' },
        '& .always-we .ours-c': ourLabel,
        [`${turnkey} .ours-c`]: ourLabel,
        '& .say-we, & .say-you': hide,
        [`${core} .say-which, ${turnkey} .say-which`]: hide,
        [`${core} .always-we .say-we`]: show,
        [`${core} .callout:not(.always-we) .say-you`]: show,
        [`${turnkey} .say-we`]: show,
      }}
    >
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: SPACE.item }}>
        <Box>
          <Typography component="h2" variant="h3">
            {s.label}
          </Typography>
          <Typography variant="body1" sx={{ mt: SPACE.heading, color: 'var(--fg-dim)', maxWidth: MEASURE.intro }}>
            {s.legend}
          </Typography>
          {/* The key to the colours in the drawing. */}
          <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: SPACE.heading, p: 0, display: 'flex', flexWrap: 'wrap', gap: '8px 24px', fontSize: '0.875rem', color: 'var(--fg-dim)' }}>
            <Box component="li" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
              <Box aria-hidden sx={{ width: 16, height: 16, borderRadius: '4px', border: '1.6px solid var(--c-primary)', backgroundColor: 'color-mix(in srgb, var(--c-primary) 18%, var(--surface))' }} />
              {s.we}
            </Box>
            <Box component="li" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
              <Box aria-hidden sx={{ width: 16, height: 16, borderRadius: '4px', border: '1.6px dashed var(--fg-faint)', backgroundColor: 'var(--surface)' }} />
              {s.you}
            </Box>
          </Box>
        </Box>
        <Box
          component="fieldset"
          sx={{
            m: 0,
            p: 0,
            border: '1px solid var(--rule-strong)',
            borderRadius: 999,
            display: 'inline-flex',
            overflow: 'hidden',
            '& legend': { position: 'absolute', width: '1px', height: '1px', p: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' },
            '& label': { position: 'relative', display: 'block', cursor: 'pointer' },
            '& label + label': { borderLeft: '1px solid var(--rule-strong)' },
            '& input': { position: 'absolute', inset: 0, opacity: 0, m: 0, cursor: 'pointer' },
            '& span': { display: 'block', minWidth: 104, px: 2.5, lineHeight: '40px', textAlign: 'center', fontWeight: 600, fontSize: '0.9375rem', color: 'var(--fg)' },
            '& label:hover input:not(:checked) + span': { backgroundColor: 'color-mix(in srgb, var(--fg) 8%, transparent)' },
            '& input:checked + span': { backgroundColor: 'var(--c-primary)', color: 'var(--c-on-primary)' },
            '& input:focus-visible + span': { outline: '3px solid var(--c-focus)', outlineOffset: '-3px', borderRadius: 999 },
          }}
        >
          <legend>{s.pick}</legend>
          {(['core', 'turnkey'] as const).map((key, i) => (
            <label key={key}>
              <input type="radio" name="setup-package" value={key} />
              <span>{names[i]}</span>
            </label>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          mt: SPACE.content,
          maxWidth: 860,
          mx: 'auto',
          '& svg': { display: 'block', width: '100%', height: 'auto', overflow: 'visible' },
          '& .detail': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1.2 },
          '& .screen': { fill: 'var(--c-base)', stroke: 'var(--fg-faint)', strokeWidth: 1 },
          '& .furniture': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1.4 },
          '& .slab': { fill: 'var(--surface)', stroke: 'var(--fg-faint)', strokeWidth: 1.4 },
          '& .lead': { fill: 'none', stroke: 'var(--fg-faint)', strokeWidth: 1 },
          '& .dot': { fill: 'var(--fg-dim)' },
          '& .name': { fontSize: 15, fontFamily: 'inherit', fill: 'var(--fg)' },
          '& .who': { fontSize: 12, fontFamily: 'inherit' },
          '& .num': { display: { xs: 'inline', md: 'none' } },
          '& .txt': { display: { xs: 'none', md: 'inline' } },
          '& .num text': { fill: 'var(--c-base)', fontSize: 22, fontWeight: 700, fontFamily: 'inherit' },
        }}
      >
        <svg viewBox="0 0 800 400" role="img" aria-label={`${s.label}: ${Object.values(s.items).join(', ')}`}>
          <rect className="slab" x="40" y="270" width="720" height="12" rx="2" />
          <path className="furniture" d="M64 282V380M736 282V380" />
          <path className="furniture" d="M20 380H780" style={{ opacity: 0.6 }} />

          <rect className={ours('ups')} x="92" y="304" width="68" height="76" rx="5" />
          <circle className="detail" cx="126" cy="324" r="6" />
          <path className="detail" d="M106 352h40M106 360h40" />

          <rect className={ours('minipc')} x="150" y="246" width="80" height="24" rx="4" />
          <path className="detail" d="M162 258h18" />
          <circle className="dot" cx="218" cy="258" r="2" />

          <rect className={ours('drawer')} x="260" y="224" width="220" height="46" rx="3" />
          <path className="detail" d="M345 250h50" />
          <path className={ours('terminal')} d="M334 224h72l-6-8h-60z" />
          <rect className={ours('terminal')} x="363" y="192" width="14" height="24" />
          <rect className={ours('terminal')} x="290" y="96" width="160" height="100" rx="6" />
          <rect className="screen" x="300" y="105" width="140" height="82" rx="2" />
          <path className="detail" d="M308 116h56M308 128h40M308 140h48M388 116h44v58h-44z" style={{ opacity: 0.7 }} />

          <rect className={ours('printer')} x="552" y="212" width="96" height="58" rx="7" />
          <path className="detail" d="M572 212v-10h56v10" />
          <path className="detail" d="M566 228h68" />

          {CALLOUTS.map((c, i) => {
            const [lx, ly] = c.label;
            const numX = c.align === 'start' ? lx + 16 : lx;
            const numY = ly - 6;
            return (
              <g key={c.key} className={IN_BOTH.includes(c.key) ? 'callout always-we' : 'callout'}>
                <path className="lead" d={`M${c.from[0]} ${c.from[1]}L${c.to[0]} ${c.to[1]}`} />
                <circle className="dot" cx={c.from[0]} cy={c.from[1]} r="3" />
                <g className="txt">
                  <text className="name" x={lx} y={ly} textAnchor={c.align}>
                    {s.items[c.key]}
                  </text>
                  <text className="who ours-c" x={lx} y={ly + 17} textAnchor={c.align}>
                    <tspan className="say-which">{IN_BOTH.includes(c.key) ? s.both : s.turnkeyOnly}</tspan>
                    <tspan className="say-we">{s.we}</tspan>
                    <tspan className="say-you">{s.you}</tspan>
                  </text>
                </g>
                <g className="num">
                  <circle className="ours-c" cx={numX} cy={numY} r="16" />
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
      <Box component="ol" sx={{ display: { xs: 'grid', md: 'none' }, listStyle: 'none', m: 0, mt: 3, p: 0, rowGap: 1 }}>
        {CALLOUTS.map((c, i) => (
          <Stack component="li" key={c.key} direction="row" className={IN_BOTH.includes(c.key) ? 'callout always-we' : 'callout'} sx={{ alignItems: 'center', gap: 1.5 }}>
            <Box
              aria-hidden
              className="ours-c"
              sx={{ width: 24, height: 24, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: '0.75rem', fontWeight: 700, backgroundColor: 'currentColor', '& span': { color: '#fff' } }}
            >
              <span>{i + 1}</span>
            </Box>
            <Typography variant="body2" sx={{ color: 'var(--fg)' }}>
              {s.items[c.key]}
              {', '}
              <Box component="span" className="ours-c">
                <span className="say-which">{IN_BOTH.includes(c.key) ? s.both : s.turnkeyOnly}</span>
                <span className="say-we">{s.we}</span>
                <span className="say-you">{s.you}</span>
              </Box>
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
