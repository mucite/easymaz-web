import { Box } from '@mui/material';

/** The product captures in public/shots/, each in AVIF with a WebP fallback. Sizes are the files'. */
const SHOTS = {
  menu: { width: 828, height: 1720 },
  order: { width: 828, height: 1720 },
  receipt: { width: 503, height: 1083 },
  kitchen: { width: 1280, height: 800 },
} as const;

/** A capture with explicit dimensions so nothing shifts; lazy unless it is the one in view on load. */
export function Shot({
  name,
  lang,
  alt,
  sx,
  imgSx,
  eager,
  className,
}: {
  name: keyof typeof SHOTS;
  lang: string;
  alt: string;
  sx?: object;
  imgSx?: object;
  eager?: boolean;
  className?: string;
}) {
  const { width, height } = SHOTS[name];
  return (
    <Box component="picture" className={className} sx={{ display: 'block', ...sx }}>
      <source type="image/avif" srcSet={`/shots/${name}-${lang}.avif`} />
      <Box
        component="img"
        src={`/shots/${name}-${lang}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        sx={{ display: 'block', ...imgSx }}
      />
    </Box>
  );
}
