// Meteocons v3 "fill" icons (MIT, Bas Milius), copied into assets/meteocons/ — only the ones
// mapped in weather-codes.ts and used by the detail rows.
// shortcut: all ~50 files (~400 KB) are bundled eagerly as strings; switch to a lazy glob
// if the set grows a lot.
const files = import.meta.glob<string>('../assets/meteocons/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

// The detail rows use the monochrome style, coloured like the text (see `maskSrc`).
const monoFiles = import.meta.glob<string>('../assets/meteocons/monochrome/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const byName = (globbed: Record<string, string>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(globbed).map(([path, svg]) => [path.replace(/^.*\/|\.svg$/g, ''), svg]),
  );

const svgs = byName(files);
const monoSvgs = byName(monoFiles);

export const ICON_NAMES = Object.keys(svgs);
export const MONO_ICON_NAMES = Object.keys(monoSvgs);

/** Drop the SMIL animation tags, leaving the icon's first frame (for reduced motion). */
export function stillFrame(svg: string): string {
  return svg.replace(/<(animate|animateTransform|animateMotion|set)\b[^>]*\/>/g, '');
}

/**
 * A data URL for `<img src>`. An `<img>` (not inline SVG) keeps the files' internal ids from
 * clashing. Their animation is SMIL, which CSS can't stop, so `still` strips it.
 */
export function iconSrc(name: string, still = false): string {
  const svg = svgs[name] ?? svgs['not-available']!;
  return `data:image/svg+xml,${encodeURIComponent(still ? stillFrame(svg) : svg)}`;
}

/**
 * A still monochrome icon as a data URL for a CSS luminance mask, so it can be painted in
 * `currentColor`. The icons are black with white details, so black and white are swapped:
 * the shape shows, the details stay cut out.
 */
export function maskSrc(name: string): string {
  const svg = stillFrame(monoSvgs[name] ?? '')
    // Dashes only exist to "draw" lines while animating (wind); still, they'd show fragments.
    .replace(/\sstroke-dasharray="[^"]*"/g, '')
    .replace(/"(black|white)"/g, (_, c) => (c === 'black' ? '"white"' : '"black"'));
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
