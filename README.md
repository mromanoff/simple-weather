# Simple Weather

[![CI](https://github.com/mromanoff/simple-weather/actions/workflows/ci.yml/badge.svg)](https://github.com/mromanoff/simple-weather/actions/workflows/ci.yml)

A Chrome extension that shows the current weather for your city at a glance. Rebuilt in 2026 from a 2019 Vue 2 extension.

- **Vue 3 + TypeScript** (`<script setup>`), built with **Vite** through [WXT](https://wxt.dev)
- **Manifest V3**, no background script, two permissions: `geolocation` and `storage`
- **No API keys**: weather and city search come from [Open-Meteo](https://open-meteo.com/), so nothing secret ships in the bundle
- **Vitest + Vue Test Utils**, ESLint, Prettier and `vue-tsc`, all run in CI

> Work in progress: this is the project scaffold. The weather UI is being ported next.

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

Weather data by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0).
