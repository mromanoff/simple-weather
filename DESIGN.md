---
name: Simple Weather
description: A single-city weather glance in a Chrome toolbar popup, lettered in cream over the sky.
colors:
  enamel-cream: '#fff8ec'
  cream-line: 'rgb(255 248 236 / 55%)'
  tomato: '#c2412d'
  tomato-dark: '#a3341f'
  enamel-navy: '#1e2550'
  navy-raised: '#2a3266'
  navy-line: '#7a81bc'
  sun: '#ffd77a'
  coral: '#ffb3a7'
  day-sky: '#2f5caf'
  night-sky: '#333a70'
typography:
  display:
    fontFamily: 'Rubik, system-ui, sans-serif'
    fontSize: '5.5rem'
    fontWeight: 300
    lineHeight: 1
    letterSpacing: '-0.03em'
    fontFeature: '"tnum"'
  headline:
    fontFamily: 'Rubik, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 500
    lineHeight: '1.75rem'
  body:
    fontFamily: 'Rubik, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: '"tnum"'
  body-strong:
    fontFamily: 'Rubik, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 500
    lineHeight: '1.5rem'
  label:
    fontFamily: 'Rubik, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: '1.25rem'
  caption:
    fontFamily: 'Rubik, system-ui, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.5
rounded:
  radius: '8px'
spacing:
  xSmall: '4px'
  small: '8px'
  medium: '16px'
  large: '24px'
  xLarge: '32px'
components:
  button-primary:
    backgroundColor: '{colors.tomato}'
    textColor: '{colors.enamel-cream}'
    typography: '{typography.body-strong}'
    rounded: '{rounded.radius}'
    padding: '8px 24px'
    height: '44px'
  button-primary-hover:
    backgroundColor: '{colors.tomato-dark}'
  unit-toggle:
    backgroundColor: 'transparent'
    textColor: '{colors.enamel-cream}'
    typography: '{typography.body-strong}'
    rounded: '{rounded.radius}'
    width: '100px'
    height: '44px'
  unit-toggle-active:
    backgroundColor: '{colors.tomato}'
    textColor: '{colors.enamel-cream}'
  unit-panel:
    backgroundColor: '{colors.navy-raised}'
    rounded: '{rounded.radius}'
    padding: '24px'
  search-input:
    backgroundColor: '{colors.navy-raised}'
    textColor: '{colors.enamel-cream}'
    typography: '{typography.body}'
    rounded: '{rounded.radius}'
    padding: '16px'
    height: '52px'
  search-option:
    textColor: '{colors.enamel-cream}'
    padding: '8px 16px'
  search-option-active:
    backgroundColor: '{colors.tomato}'
  nav-icon-button:
    textColor: '{colors.enamel-cream}'
    rounded: '{rounded.radius}'
    size: '40px'
  text-action:
    textColor: '{colors.enamel-cream}'
    typography: '{typography.body-strong}'
    padding: '8px 0'
    height: '44px'
---

# Design System: Simple Weather

## Overview

**Creative North Star: "The Enamel Sign on the Sky"**

The sky photo is the page. Over it, a warm, rounded face talks in enamel cream: a city, one big light temperature, an animated Meteocon, and a short grid of facts. Nothing on the weather screen sits in a panel or card; a dashed cream rule is the only divider. The settings screen trades the photo for deep enamel navy and lets tomato mark the one chosen or primary control, like the lettering and the accent of an old painted sign.

The system refuses the frosted-glass widget with hairline numerals and the boxed dashboard of tiles. It is a small everyday object read in two seconds, so type stays friendly (Rubik, 300 to 500), colour stays to four voices (cream, sun, tomato, navy), and the photo does the atmosphere.

**Key Characteristics:**

- Cream lettering straight on the photo, no panels on the weather screen.
- One 88px light temperature carries the answer; everything else is 12 to 24px.
- A single 24px left rail aligns every line of content.
- Tomato appears only on the selected or primary control.
- Flat: no shadows anywhere; depth comes from the photo and a tonal navy step.

## Colors

Four voices on two grounds: cream and sun on the sky photos, cream and tomato on enamel navy.

### Primary

- **Enamel Cream** (#fff8ec): all text, icons (detail icons paint in `currentColor`), links and the selection text. The default `--text-color` and `--link-color`.
- **Tomato** (#c2412d): the selected unit, the active search option, the Retry button and the text-selection background. Cream on tomato is 4.87:1. **Tomato Dark** (#a3341f) is its hover.

### Secondary

- **Sun** (#ffd77a): the low/high line under the temperature, the focus ring and the input caret. Warm accent, never a fill.
- **Coral** (#ffb3a7): error text on settings (8.5:1 on navy).

### Neutral

- **Enamel Navy** (#1e2550): the settings ground (`theme="settings"`).
- **Navy Raised** (#2a3266): one tonal step up for the unit panel, the search input and its listbox.
- **Navy Line** (#7a81bc): 1.5px borders on settings controls; 3.3:1 against Navy Raised, so control edges meet WCAG 1.4.11.
- **Cream Line** (rgb(255 248 236 / 55%)): the dashed rule, the scrollbar thumb and the input hover border.
- **Day Sky** (#2f5caf) and **Night Sky** (#333a70): `background-color` fallbacks under the day and night photos.

### Named Rules

**The Lettering Rule.** On the weather screen, text and icons are cream (or sun for low/high) directly on the photo; never put them in a panel, card or frosted box.

**The One Tomato Rule.** Tomato marks the one selected or primary control on a screen; it is never decoration, a border-only accent or a text colour.

**The Tinted Day Rule.** The day photo always carries its 38% black tint (`linear-gradient(rgb(0 0 0 / 38%) …)` layered over `bg-day.jpg`) so small cream and sun-yellow text hold 4.5:1 over the brightest clouds; set it with the separate `background-color` / `background-image` / `background-size` / `background-repeat` properties, since the shorthand breaks the layered gradient.

## Typography

**Display / Body Font:** Rubik (self-hosted variable woff2, weights 300 to 500, latin and latin-ext subsets, OFL), falling back to `system-ui, sans-serif`. Rounded corners on the letterforms give the friendly, sign-painted voice; tabular numerals are on for the whole body so figures do not jitter.

### Hierarchy

- **Display** (300, 88px, line-height 1, -0.03em): the current temperature only. Its unit symbol sits top-aligned at 32px, tracking 0.
- **Headline** (500, 24px, 28px line): the city name, wrapping to balanced lines (`text-wrap: balance`, `overflow-wrap: anywhere`); also the error title.
- **Body** (400, 16px, 1.5): area, description, input text, the base size.
- **Body Strong** (500, 16px, 24px line): detail values, low/high, button and unit labels.
- **Label** (400, 14px, 20px line): the date, detail labels, search status; at 500 for the search label and the settings title.
- **Caption** (400, 12px): the data credits only.

The ladder is closed: 12 / 14 / 16 / 24 / 88 (plus the 32px symbol). Weights are 300, 400 and 500 only.

## Layout

A fixed 375 x 594px popup in two rows: a 56px nav row and a scrolling main area (the credit line is the last line of each screen: Open-Meteo on the weather screen, plus GeoNames and BigDataCloud on the two screens with place search). Content hangs on one 24px left rail (`--space--large`); the nav row uses 16px side padding so the 40px icon buttons align optically. The date (weather) and title (settings) are positioned over the nav row and centred in its height (`--layout--nav`, 56px), so they line up with the 40px icon buttons.

The weather screen stacks: date, city and area (24px gap below), a two-column main (`1fr 120px`, 16px gap) with temperature, low/high and description left and the 170px icon overflowing its 120px column, a dashed rule (32px above, 24px below), then a 2 x 3 detail grid with 24px gaps where each cell is a 32px icon left of a label-over-value stack.

Spacing is a 4px grid: 4 / 8 / 16 / 24 / 32. The body uses `overflow-x: hidden` only, never `overflow: hidden`, so the popup still scrolls at 200% zoom.

## Elevation & Depth

Flat. There are no `box-shadow`s in the system. Depth is the photo itself on the weather screen and one tonal step (Enamel Navy to Navy Raised) on settings. The search listbox floats on `z-index: 1` with the raised fill and a navy-line border, not a shadow.

**The No Shadow Rule.** Separate layers by tone or a 1.5px line, never by a drop shadow.

## Shapes

One radius: 8px (`--radius`) on every control, panel, input, listbox and nav button. Borders are 1.5px: solid navy-line on settings controls, dashed cream-line for the weather screen's single rule. Links are underlined with a 0.15em offset (0.2em on the "Use my location" action).

## Components

### Buttons

- **Primary (Retry):** a filled tomato block with cream medium text, 44px min height, 8px 24px padding, 8px radius; hover deepens to tomato-dark. Used for the one main action on a screen over the sky: Retry in the weather error state, and the full-width 48px "Use my location" on the welcome screen.
- **Inline error:** a 16px circle-exclamation icon plus medium-weight 14px text (`InlineError.vue`), `role="alert"`; cream by default, coral on the navy settings screen. The icon is the non-colour cue.
- **Or divider (welcome):** the dashed cream rule broken by a 14px "or" (`role="separator"`).
- **Text action ("Use my location"):** cream medium underlined text, no fill, 44px min height, left-aligned; disabled shows `cursor: progress` at 0.7 opacity with "Finding your location…".
- **Nav icon button:** 40px square, 8px radius, transparent, holding the gear (weather) or back arrow (settings).

### Unit toggle

A "Temperature" caption (14px medium, the same `.field-label` as the search field) above two equal-width 44px buttons with a 1.5px navy-line border, no panel. Hover brightens the border to cream; the active unit fills tomato with a tomato border and carries `aria-pressed="true"`.

### Search input (combobox)

A 52px navy-raised field with a 1.5px navy-line border, 16px padding, sun caret, and a 14px medium label above. The placeholder shows the current place in cream and clears on focus; hover lifts the border to cream-line. Its listbox drops 4px below in the same raised fill and border; options are 8px 16px, and the active or hovered option fills tomato. A polite live region below reports status at 14px.

### Detail cell

The signature grid unit: a 32px monochrome Meteocon painted in `currentColor` through a luminance mask (always still), a 14px label, and a 16px medium value that never wraps. Wind adds an 18px rotating arrow before compass and speed; see Wind direction below.

### Temperature block

Display numeral with its top-aligned 32px symbol, a sun-coloured low/high line separated by an `aria-hidden` middle dot, and the description; the animated Meteocon sits to the right.

### Welcome screen

Shown on first run, before any place is saved, over the day sky (no gear). A 24px medium question as the title, one lead line, the full-width tomato "Use my location" with a 14px privacy note under it, the dashed rule, then the city search with a "Paris, Tokyo…" placeholder. Errors stay cream at 14px medium, since coral fails contrast over the photo. Credits group at the foot.

### Focus

Every focusable element shows a 2px solid sun outline at 2px offset.

## Do's and Don'ts

### Do:

- **Do** letter the weather screen in Enamel Cream (#fff8ec) directly on the photo, with Sun (#ffd77a) reserved for the low/high line and focus.
- **Do** keep the 38% black tint layered over the day photo and set backgrounds with separate `background-*` properties.
- **Do** align content to the single 24px left rail and space on the 4px grid (4 / 8 / 16 / 24 / 32).
- **Do** stay on the 12 / 14 / 16 / 24 / 88 type ladder in Rubik 300 to 500, with tabular numerals.
- **Do** use the 8px radius and 1.5px borders for every settings control, and 44px minimum hit height for buttons.
- **Do** move focus to the new screen's `h1` (`tabindex="-1"`, no ring) after a screen change, since the button that was pressed has gone.
- **Do** respect reduced motion: no screen fade and Meteocon SMIL stripped.
- **Do** keep motion to feedback: 120ms button colour, 150ms suggestion reveal, 300ms screen fade; no lifts, count-ups or staggers.

### Don't:

- **Don't** put panels, cards or frosted glass on the weather screen; the dashed cream rule is the only divider.
- **Don't** use Tomato (#c2412d) for anything but the selected or primary control.
- **Don't** add drop shadows.
- **Don't** set the temperature in a hairline weight or the city in a heavy one; 300 and 500 are the limits.
- **Don't** use `overflow: hidden` on the body; it blocks scrolling at 200% zoom.
- **Don't** load fonts or images from a CDN; everything ships in the bundle.

## Wind direction

Decided once, so it is not reopened (the 2019 version left it ambiguous):

- **The value is where the wind comes from**, in degrees clockwise from north. That is the meteorological convention, and what Open-Meteo's `wind_direction_10m` gives: 270° is a west wind. Compass letters (`W`) and the spoken text ("west, 7 mph") name that source.
- **The row is labelled "Wind from"**, so "SSW 7 mph" reads as a source, not a destination.
- **The arrow points where the wind is going** (the opposite bearing), as on weather maps: a west wind blows east, so the arrow points right. There is no single industry standard for the arrow (map apps differ, and even Windy's own surfaces disagree), so the label does the disambiguating.
- The contract is tested in `tests/WindDirection.spec.ts`. Change the arrow, the label or the letters only together, and update that test and this section.

Sources: [Penn State METEO 101, "Watching the Wind"](https://courses.ems.psu.edu/meteo101/node/2239) (direction is always the one the wind blows from), [Meteoblue](https://docs.meteoblue.com/en/weather-apis/forecast-api/forecast-data) and [Meteomatics](https://www.meteomatics.com/en/api/available-parameters/weather-parameter/standard-weather-parameters-wind/) (APIs documenting the same convention; Open-Meteo's own page lists only degrees), [Windy community thread on arrow direction](https://community.windy.com/topic/43201/wind-direction-arrow-wrong-180-in-weather-station-widget.).
