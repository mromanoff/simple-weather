# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Chrome extension (Manifest V3) showing current weather for the user's city. Vue 3 (`<script setup>`) + TypeScript, built with [WXT](https://wxt.dev) on Vite. A 2026 rewrite of a 2019 Vue 2 extension; currently a scaffold — the popup is a placeholder and the weather UI is being ported in a later phase.

Data comes from [Open-Meteo](https://open-meteo.com/) (weather and city search), which needs **no API key** — keep it that way so nothing secret ships in the bundle. Open-Meteo is CC BY 4.0, so the popup must keep the "Weather data by Open-Meteo" credit link (a test asserts it).

## Commands

Requires Node 22+. `npm install` runs `wxt prepare` (postinstall), which generates `.wxt/` — `tsconfig.json` extends `.wxt/tsconfig.json`, so typecheck and the `@/` alias break until it exists.

```bash
npm run dev              # Chrome with the extension loaded + hot reload (dev:firefox for Firefox)
npm run build            # production build -> .output/chrome-mv3
npm run zip              # Chrome Web Store zip -> .output/*-chrome.zip
npm test                 # vitest run
npx vitest run tests/App.spec.ts      # single file
npx vitest run -t "renders the title" # single test by name
npm run lint             # eslint
npm run typecheck        # vue-tsc --noEmit
npm run format:check     # prettier (format to fix)
```

CI (`.github/workflows/ci.yml`) runs, in order: lint, format:check, typecheck, test, zip. Run the same set before calling work done.

## Architecture

- **WXT file-based entrypoints**: each folder/file in `entrypoints/` becomes an extension entrypoint. Currently only `entrypoints/popup/` (`index.html` → `main.ts` → `App.vue`). There is deliberately no background script.
- **Manifest lives in `wxt.config.ts`**, not a `manifest.json`. Permissions are intentionally limited to `geolocation` and `storage`; don't add more without reason.
- **`components/`** is empty for now. **`public/icon/`** holds the extension icons.
- **Tests** live in `tests/`, use Vue Test Utils + happy-dom. `vitest.config.ts` uses `WxtVitest()` (provides `@/` alias and WXT browser API fakes) but it doesn't load WXT modules, so `@vitejs/plugin-vue` is added there explicitly.
- **Style**: Prettier with single quotes, `printWidth` 100; ESLint uses `@vue/eslint-config-prettier/skip-formatting`, so formatting is Prettier's job only.
