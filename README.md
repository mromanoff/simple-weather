# Simple Weather

[![CI](https://github.com/mromanoff/simple-weather/actions/workflows/ci.yml/badge.svg)](https://github.com/mromanoff/simple-weather/actions/workflows/ci.yml)

A Chrome extension that shows the current weather for your city at a glance. Rebuilt in 2026 from a 2019 Vue 2 extension.

- Current temperature, today's low and high, conditions, wind, humidity, pressure, visibility, sunrise and sunset
- Animated [Meteocons](https://github.com/basmilius/meteocons-poc) weather icons for every Open-Meteo condition, day and night (still images when your system asks for reduced motion)
- Asks for your city on first open; °C/°F follows your browser's region until you choose
- °C/°F, city search, and **Use my location**
- **Vue 3 + TypeScript** (`<script setup>`), built with **Vite** through [WXT](https://wxt.dev)
- **Manifest V3**, no background script, two permissions: `geolocation` and `storage`
- **No API keys**: weather and city search come from [Open-Meteo](https://open-meteo.com/), so nothing secret ships in the bundle
- **Vitest + Vue Test Utils**, ESLint, Prettier and `vue-tsc`, all run in CI

## Privacy

Full policy: [PRIVACY.md](PRIVACY.md).

- Your location is read only when you click **Use my location**. Its coordinates go to Open-Meteo (for the weather) and to [BigDataCloud](https://www.bigdatacloud.com) (to name the place). Neither needs an account or key.
- City searches go to Open-Meteo's geocoding API.
- Your chosen place and unit are saved in Chrome's synced extension storage; the last weather result is cached on this device. Nothing else is stored or sent anywhere.

## Develop

Requires Node 22 or later.

```bash
npm install
npm run dev        # opens Chrome with the extension loaded and hot reload
```

| Script              | What it does                             |
| ------------------- | ---------------------------------------- |
| `npm run build`     | Production build in `.output/chrome-mv3` |
| `npm run zip`       | Zip for the Chrome Web Store             |
| `npm test`          | Unit tests (Vitest)                      |
| `npm run lint`      | ESLint                                   |
| `npm run typecheck` | `vue-tsc`                                |
| `npm run format`    | Prettier                                 |

To load a build by hand: open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick `.output/chrome-mv3`.

## Credits

Weather data by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0). Location data based on [GeoNames](https://www.geonames.org). Place names by [BigDataCloud](https://www.bigdatacloud.com). Weather icons: [Meteocons](https://github.com/basmilius/meteocons-poc) by Bas Milius (MIT, see `assets/meteocons/LICENSE`). Typeface: [Rubik](https://fonts.google.com/specimen/Rubik) by Hubert and Fischer (SIL Open Font License 1.1), bundled in `assets/fonts/` (see `assets/fonts/OFL.txt`).
