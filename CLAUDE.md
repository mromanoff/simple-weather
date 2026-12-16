# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Chrome extension (Manifest V3) showing current weather for the user's city. Vue 3 (`<script setup>`) + TypeScript, built with [WXT](https://wxt.dev) on Vite. A 2026 rewrite of a 2019 Vue 2 extension (`~/Projects/simple-weather-2019`, reference only — it contains leaked API keys; never copy its keys or services).

Data comes from [Open-Meteo](https://open-meteo.com/) (weather and city search) and [BigDataCloud](https://www.bigdatacloud.com)'s client reverse-geocoder (place name for "Use my location" — Open-Meteo can't do coordinates → name). Neither needs a key — keep it that way so nothing secret ships in the bundle. Both send CORS headers, so no `host_permissions` are needed. Open-Meteo is CC BY 4.0 and its terms ask for the credit link next to the data it supplies, so `CreditsFooter.vue` ("Weather by Open-Meteo") is on every screen; the screens with place search add the GeoNames credit its geocoding API requires (a test asserts both). BigDataCloud asks for no credit and its terms bar using its name or logos, so it is disclosed in `PRIVACY.md` only, not in the UI. Its free API is non-commercial only (no ads or subscriptions) and limited to 600 calls/min, 5,000/hour, 10,000/day per IP.

## Commands

Requires Node 22+. `npm install` runs `wxt prepare` (postinstall), which generates `.wxt/` — `tsconfig.json` extends `.wxt/tsconfig.json`, so typecheck and the `@/` alias break until it exists.

```bash
npm run dev              # Chrome with the extension loaded + hot reload (dev:firefox for Firefox)
npm run build            # production build -> .output/chrome-mv3
npm run zip              # Chrome Web Store zip -> .output/*-chrome.zip
npm test                 # vitest run
npx vitest run tests/App.spec.ts      # single file
npx vitest run -t "switches to settings" # single test by name
npm run lint             # eslint
npm run typecheck        # vue-tsc --noEmit
npm run format:check     # prettier (format to fix)
```

CI (`.github/workflows/ci.yml`) runs, in order: lint, format:check, typecheck, test, zip. Run the same set before calling work done.

## Architecture

- **WXT file-based entrypoints**: each folder/file in `entrypoints/` becomes an extension entrypoint. Currently only `entrypoints/popup/` (`index.html` → `main.ts` → `App.vue`). There is deliberately no background script.
- **Manifest lives in `wxt.config.ts`**, not a `manifest.json`. Permissions are intentionally limited to `geolocation` and `storage`; don't add more without reason.
- **Data flow**: `utils/api.ts` (fetch wrappers, typed `Place`/`Weather`) → `composables/useWeather.ts` (called once in `App.vue`) → `WeatherView` via props. Settings are WXT storage items in `utils/settings.ts`: `sync:place`, `sync:unit`, `local:weather` (cache). `sync:place` has no fallback: until it is set, `useWeather` reports status `unset` without fetching and `App.vue` shows `WelcomeView` (first run). `sync:unit` falls back to `localeUnit(navigator.language)`. `SettingsView` and `WelcomeView` write them through `composables/usePlacePicker.ts` ("Use my location" is `LocateButton.vue`, via `composables/useMyLocation.ts`); `useWeather` _watches_ them and refetches, so the screens never talk directly. Cache is reused if same place+unit and < 15 min old; a failed refresh keeps the stale result on screen.
- **Icons**: Meteocons v3 "fill" (MIT) SVGs copied into `assets/meteocons/` — only the ones in use; to add one, copy it from `@meteocons/svg` (`fill/`) rather than adding the 11 MB package. `utils/weather-codes.ts` maps each WMO code to a description and a day/night icon name (= file name); intensity is cloud cover: slight → `partly-cloudy-*`, moderate → `overcast-*`, heavy → `extreme-*`. `WeatherIcon.vue` renders them as `<img>` data URLs via `utils/meteocons.ts` (the ~50 weather icons load lazily, one chunk each; the 6 monochrome ones are eager) — not inline, because the files' internal ids collide. Their animation is SMIL, which CSS can't stop, so under `prefers-reduced-motion` the `<animate*>` tags are stripped. The detail rows use the monochrome style (`assets/meteocons/monochrome/`) via `DetailIcon.vue`: always still, painted in `currentColor` through a CSS luminance mask (`maskSrc` swaps black/white and drops the draw-on dashes). A test checks every mapped name has a file.
- **Theme**: `App.vue` sets `<html theme="day|night|settings">` from `current.is_day`; colours and background photos are CSS variables in `entrypoints/popup/style.css`. Use the separate `background-*` properties there — the shorthand breaks with the layered day gradient. The day photo has a 38% tint so small text keeps 4.5:1 over its brightest clouds. Type is Rubik, self-hosted in `assets/fonts/` (no font CDN); visual rules live in `DESIGN.md`.
- **Wind**: `windDirection` is where the wind comes _from_ (meteorological, as Open-Meteo returns it). The letters and spoken text name that source under the label "Wind from"; the arrow points the opposite way (downwind). Contract and sources: DESIGN.md "Wind direction", enforced by `tests/WindDirection.spec.ts`.
- **Units**: imperial requests °F/mph from the API; pressure (sea-level `pressure_msl`, hPa) and visibility (m) are converted client-side in `utils/format.ts`. Times use the place's IANA zone with the user's locale.
- **`public/icon/`** holds the extension icons.
- **Tests** live in `tests/`, use Vue Test Utils + happy-dom; `fakeBrowser` (`wxt/testing/fake-browser`) backs storage — call `fakeBrowser.reset()` in `beforeEach`, and stub `fetch`/`navigator` with `vi.stubGlobal`. Shared API fixture: `tests/fixtures.ts`. `vitest.config.ts` uses `WxtVitest()` (provides `@/` alias and WXT browser API fakes) but it doesn't load WXT modules, so `@vitejs/plugin-vue` is added there explicitly.
- **Style**: Prettier with single quotes, `printWidth` 100; ESLint uses `@vue/eslint-config-prettier/skip-formatting`, so formatting is Prettier's job only.
