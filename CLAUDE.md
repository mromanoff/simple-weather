# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Chrome extension (Manifest V3) showing current weather for the user's city. Vue 3 (`<script setup>`) + TypeScript, built with [WXT](https://wxt.dev) on Vite. A 2026 rewrite of a 2019 Vue 2 extension (`~/Projects/simple-weather-2019`, reference only — it contains leaked API keys; never copy its keys or services).

Data comes from [Open-Meteo](https://open-meteo.com/) (weather and city search) and [BigDataCloud](https://www.bigdatacloud.com)'s client reverse-geocoder (place name for "Use my location" — Open-Meteo can't do coordinates → name). Neither needs a key — keep it that way so nothing secret ships in the bundle. Both send CORS headers, so no `host_permissions` are needed. Open-Meteo is CC BY 4.0, so the popup must keep the "Weather data by Open-Meteo" credit link (a test asserts it).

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
- **Data flow**: `utils/api.ts` (fetch wrappers, typed `Place`/`Weather`) → `composables/useWeather.ts` (called once in `App.vue`) → `WeatherView` via props. Settings are WXT storage items in `utils/settings.ts`: `sync:place`, `sync:unit`, `local:weather` (cache). `SettingsView` writes them through `useStoredValue`; `useWeather` _watches_ them and refetches, so the two screens never talk directly. Cache is reused if same place+unit and < 15 min old; a failed refresh keeps the stale result on screen.
- **Weather codes**: Open-Meteo returns WMO codes; `utils/weather-codes.ts` maps each to a description and a day/night icon name, which is the file name in `components/icons/weather/` (looked up by `WeatherIcon.vue` via `import.meta.glob`, so the lint rule for multi-word component names is off in that folder). Icons are the 2019 animated SVGs plus `snow`/`sleet`/`fog` drawn in 2026; animation CSS is global in `assets/svg-animation.css`.
- **Theme**: `App.vue` sets `<html theme="day|night|settings">` from `current.is_day`; colours and background photos are CSS variables in `entrypoints/popup/style.css`. Use the separate `background-*` properties there — the shorthand breaks with the layered day gradient. The day photo has a 30% tint for WCAG contrast.
- **Units**: imperial requests °F/mph from the API; pressure (sea-level `pressure_msl`, hPa) and visibility (m) are converted client-side in `utils/format.ts`. Times use the place's IANA zone with the user's locale.
- **`public/icon/`** holds the extension icons.
- **Tests** live in `tests/`, use Vue Test Utils + happy-dom; `fakeBrowser` (`wxt/testing/fake-browser`) backs storage — call `fakeBrowser.reset()` in `beforeEach`, and stub `fetch`/`navigator` with `vi.stubGlobal`. Shared API fixture: `tests/fixtures.ts`. `vitest.config.ts` uses `WxtVitest()` (provides `@/` alias and WXT browser API fakes) but it doesn't load WXT modules, so `@vitejs/plugin-vue` is added there explicitly.
- **Style**: Prettier with single quotes, `printWidth` 100; ESLint uses `@vue/eslint-config-prettier/skip-formatting`, so formatting is Prettier's job only.

## Open to-dos

- At redesign time, review the weather icon set (consider Meteocons) — agreed with the user.
