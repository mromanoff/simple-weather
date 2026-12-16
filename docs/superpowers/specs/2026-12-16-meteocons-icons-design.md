# Switch weather icons to Meteocons (v3, fill, animated)

**Why:** the 2019 icon set had gaps (snow, fog, sleet were hand-drawn stand-ins) and shared icons between
different conditions. The user chose Meteocons during the redesign and approved the mapping from a visual
preview (old vs new, day and night, on the popup backgrounds).

**Decided by the user:** Meteocons v3, "fill" style, animated; the detail-row icons switch too.

**Approaches considered**

- _Depend on `@meteocons/svg`_ — 11 MB preview package (0.1.0, repo "meteocons-poc"); names may change. Rejected.
- _Meteocons v2 (`@bybas/weather-icons`)_ — stable but from 2022, fewer day/night precipitation variants. Rejected.
- _Copy only the icons in use into `assets/meteocons/`_ (chosen) — 51 files, ~400 KB, MIT licence kept alongside.

**Mapping** (day/night variants for each): intensity is shown by cloud cover — slight → `partly-cloudy-*`,
moderate → `overcast-*`, heavy → `extreme-*` — for drizzle, rain, showers, sleet (freezing drizzle/rain) and snow.
0 clear, 1 mostly-clear, 2 partly-cloudy, 3 overcast, 45 fog, 48 overcast-fog, 95/96 thunderstorms rain/hail,
97/99 thunderstorms-extreme rain/hail, unknown → not-available. Detail rows: wind, humidity, barometer
(pressure), mist (visibility — the set has no eye icon), sunrise, sunset. Full table in `utils/weather-codes.ts`.

**Builder's calls**

- Rendered as `<img>` data URLs: inline SVG would collide on the files' shared internal ids (`Cloud`, `Core`, …).
- Reduced motion: SMIL can't be stopped with CSS, so the `<animate*>` tags are stripped, leaving the first frame.
  Read once when the popup opens.
- Bundled eagerly (marked as a shortcut in `utils/meteocons.ts`).

**Non-goals:** the wind-direction arrow (separate redesign decision), new layout.

**Follow-up (user, 2026-12-16):** detail-row icons are monochrome, the text colour, and never animate.
They use Meteocons' monochrome style as a still CSS luminance mask filled with `currentColor` (black/white
swapped so inner details stay cut out; wind's draw-on `stroke-dasharray` removed so its lines are whole).
