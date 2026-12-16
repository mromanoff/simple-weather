// Meteocons v3 "fill" icons (MIT, Bas Milius), copied into assets/meteocons/ — only the ones
// mapped in weather-codes.ts and used by the detail rows.
// shortcut: all ~50 files (~400 KB) are bundled eagerly as strings; switch to a lazy glob
// if the set grows a lot.
const files = import.meta.glob<string>('../assets/meteocons/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const svgs: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [path.replace(/^.*\/|\.svg$/g, ''), svg]),
);

export const ICON_NAMES = Object.keys(svgs);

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
