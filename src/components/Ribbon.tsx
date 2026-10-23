/**
 * The hero's ground: two ribbons of fine strands sweeping across the lower half, in the violets of
 * the 200 birr note (2020 series), to match "Every birr counted." Drawn here, not downloaded: a few dozen curves, each a hair
 * apart, read as silk. Decorative only, so hidden from assistive technology.
 */

const W = 1600;
const H = 420;

/**
 * One ribbon of `n` strands. Each strand is a cubic curve; across the ribbon the ends fan out one
 * way and the middle the other, so the strands cross and the ribbon twists like silk.
 */
function ribbon(
  n: number,
  [y0, c1, c2, y1]: [number, number, number, number],
  [s0, sc1, sc2, s1]: [number, number, number, number],
) {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1) - 0.5;
    const y = (base: number, spread: number) => (base + t * spread).toFixed(1);
    out.push(
      `M-80 ${y(y0, s0)} C ${W * 0.32} ${y(c1, sc1)}, ${W * 0.62} ${y(c2, sc2)}, ${W + 80} ${y(y1, s1)}`,
    );
  }
  return out;
}

// Rising left to right, twisting once in the middle.
const FRONT = ribbon(64, [330, 430, 60, 150], [150, -280, 320, 130]);
// Behind it, falling the other way, lighter.
const BACK = ribbon(48, [170, 0, 430, 290], [120, 260, -220, 170]);

export function Ribbon() {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: 'clamp(220px, 34vw, 420px)', zIndex: -1, pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id="rb-a" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#583C6A" stopOpacity="0" />
          <stop offset="0.25" stopColor="#826292" stopOpacity="0.6" />
          <stop offset="0.7" stopColor="#A17EB1" stopOpacity="0.6" />
          <stop offset="1" stopColor="#C29AD0" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="rb-b" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C29AD0" stopOpacity="0.12" />
          <stop offset="0.5" stopColor="#A17EB1" stopOpacity="0.4" />
          <stop offset="1" stopColor="#583C6A" stopOpacity="0" />
        </linearGradient>
        {/* Fades the ribbons in from nothing at the top, so they never sit under the headline. */}
        <linearGradient id="rb-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="rb-mask">
          <rect width={W} height={H} fill="url(#rb-fade)" />
        </mask>
      </defs>
      <g mask="url(#rb-mask)" fill="none" strokeWidth="0.8">
        <g stroke="url(#rb-b)">
          {BACK.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g stroke="url(#rb-a)">
          {FRONT.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
    </svg>
  );
}
