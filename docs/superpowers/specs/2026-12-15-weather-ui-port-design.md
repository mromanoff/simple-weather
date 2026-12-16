# Design: port the 2019 weather UI to Vue 3 + Open-Meteo (phase 2)

## Context

`simple-weather` is a fresh WXT + Vue 3 + TypeScript scaffold whose popup is still a placeholder. The 2019 extension (`~/Projects/simple-weather-2019`, Vue 2 + Vuex + axios) used OpenWeatherMap and Google Places with **hard-coded API keys** (`src/constants.js`, `src/main.js`). The user wants the same popup — weather screen + settings screen, day/night theme, animated icons — rebuilt the modern way on keyless APIs, working well first; redesign comes later.

Decisions made with the user:

- **Weather + city search:** Open-Meteo (forecast + geocoding APIs, no key).
- **"Use my location":** browser geolocation (permission already in manifest, granted once at install — no per-use prompt) + **BigDataCloud** client reverse-geocode for the place name (Open-Meteo can't do coords → name).
- **Icons:** keep the 2019 animated SVGs, add the missing ones (snow, fog, sleet) from an open-licensed set restyled to match. **TO-DO (later, with the redesign): review the icon set; consider switching to Meteocons.**
- **Skills:** install the four recommended skills first.

## Architecture (recommendations vs. 2019)

| 2019                                                           | 2026                                                                                             | Why                                                                                                  |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Vuex + vuex-persist (localStorage)                             | One composable + WXT `storage.defineItem` (`wxt/utils/storage`, `chrome.storage`)                | 2 pieces of state don't need a store; WXT storage is typed, watchable, faked in tests by `WxtVitest` |
| axios                                                          | `fetch` + `AbortController`                                                                      | No dependency                                                                                        |
| Big `switch` for wind compass, hard-coded 12-hour country list | Index math (`Math.round(deg/22.5) % 16`); `Intl.DateTimeFormat` with the place's IANA `timezone` | Shorter, fixes 360°/DST edge cases, respects user locale                                             |
| Pressure labelled "inHg" but value was hPa                     | inHg for imperial, hPa for metric                                                                | Legacy bug                                                                                           |
| Silent failure on fetch error                                  | Error state with retry; cached last result shown instantly                                       | Popup opens fast and offline-tolerant                                                                |
| normalize + suitcss CSS packages                               | Port `theme.css` tokens / base styles as plain CSS                                               | No dependencies                                                                                      |

No `host_permissions` needed: Open-Meteo and BigDataCloud send CORS headers (verify in dev; if not, add the two hosts).

### Data flow

- `place` (name, admin1, country, lat, lon, timezone) and `unit` (`metric` | `imperial`) persist in `sync:` storage; last weather + fetch time in `local:` storage.
- Popup open → show cached weather immediately → refetch if older than 15 min (Open-Meteo updates every 15 min) or place/unit changed.
- Forecast request: `api.open-meteo.com/v1/forecast?latitude&longitude&current=temperature_2m,relative_humidity_2m,weather_code,is_day,wind_speed_10m,wind_direction_10m,surface_pressure,visibility&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset&forecast_days=1&timezone=auto&timeformat=unixtime` + `temperature_unit=fahrenheit&wind_speed_unit=mph` for imperial. Convert pressure hPa→inHg and visibility m→mi/km client-side.
- City search: `geocoding-api.open-meteo.com/v1/search?name&count=5&language=en`, debounced 300 ms, ≥2 chars, previous request aborted.
- Use my location: `navigator.geolocation.getCurrentPosition` → BigDataCloud `api.bigdatacloud.net/data/reverse-geocode-client?latitude&longitude&localityLanguage=en` → place. Clear messages for denied / OS location off / timeout.
- Day/night theme from `current.is_day` → `document.documentElement` attribute (as 2019 did).
- Default place: Las Vegas (as 2019).

### WMO code → icon (day / night)

0 sunny-day / moon · 1 cloud-high-day / night-partly-cloud · 2 cloudy-day / cloudy-moon · 3 more-cloudy-day / more-cloudy-moon · 45,48 **fog (new)** · 51–55, 80–82 rain-showers / night-rain-showers · 61–65 rain / night-dark-cloudy-rain · 56,57,66,67 **sleet (new)** · 71–77, 85,86 **snow (new)** · 95,97 day-thunderstorm / night-thunderstorm · 96,99 day-hail / night-hail. Descriptions from Open-Meteo's WMO table. Unknown code → cloud.

## Files (new unless noted)

- `utils/weather-codes.ts` — WMO description + icon name map.
- `utils/format.ts` — compass direction, unit conversions, time/date formatting.
- `utils/api.ts` — `fetchWeather`, `searchCities`, `reverseGeocode` (typed responses, throw on non-OK).
- `utils/settings.ts` — `storage.defineItem` for `place`, `unit`, cached weather.
- `composables/useWeather.ts` — loads cache, refetches, exposes `weather`, `status` (`loading|ready|error`), `refresh`.
- `components/WeatherView.vue`, `SettingsView.vue`, `LocationSearch.vue`, `UnitSelector.vue`, `TemperatureLowHigh.vue`, `WindDirection.vue`, `Spinner.vue`, `WeatherIcon.vue` (lazy map via `import.meta.glob`).
- `components/icons/weather/*.vue` — the 17 used 2019 SVG components copied as-is (Vue 2 SVG templates work in Vue 3) + 3 new. `components/icons/ui/*.vue` — gear, back, wind, humidity, pressure, visibility, sunrise, sunset, chevron.
- `assets/svg-animation.css` — ported; wrapped so `prefers-reduced-motion: reduce` stops animation.
- `entrypoints/popup/App.vue` (modify) — nav button + view switch with fade, theme attribute; keep Open-Meteo credit (CC BY 4.0) and add BigDataCloud credit in Settings.
- `entrypoints/popup/style.css` (modify) — ported tokens/base/typography; 375×594 popup.
- `README.md` (modify) — features, privacy note (location only on click, sent to Open-Meteo + BigDataCloud), drop "work in progress".
- `docs/superpowers/specs/2026-12-15-weather-ui-port-design.md` — this design, committed.
- `CLAUDE.md` (modify) — data flow + storage keys, one short section.

## Order of work (each step = commit, tests green)

1. Pure utils + tests (TDD): WMO map covers every documented code, compass (0, 11, 349, 360), conversions, time in a non-local timezone.
2. `api.ts` + `settings.ts` + `useWeather` with mocked `fetch` and WXT fake storage: cache-first, stale refetch, error state.
3. Icons + `WeatherView` ported from `WeatherWidget.vue`; component tests for loading / error / data.
4. `SettingsView`: unit toggle, city search (keyboard-navigable listbox), Use my location.
5. App shell, theme, styles, reduced motion, a11y pass (labelled icon buttons, decorative SVGs `aria-hidden`, focus visible) with the `accessibility-engineering` skill.
6. README / CLAUDE.md / design doc; `code-review` skill on the branch.

## Verification

- `npm run lint && npm run format:check && npm run typecheck && npm test && npm run zip` (the CI set).
- `npm run dev`, open the popup in the WXT Chrome window: default Las Vegas loads; switch °C/°F; search "Paris, France" and select; Use my location shows a real city; reopen popup → instant cached render; DevTools offline → error state + retry; check night theme with a city where it's night (e.g. Tokyo during US daytime).
- Check every new icon renders by temporarily forcing codes 45, 66, 71 (or a test that mounts `WeatherIcon` for each mapped name).

## Out of scope (named, not built)

Redesign and icon-set review (to-do above), multi-day/hourly forecast, Firefox polish, Web Store submission (next phase, use the release skill), Playwright e2e of the packed extension.

## Approaches considered

- **Place name for "Use my location":** BigDataCloud client reverse-geocode (chosen: real city names, keyless, no extra permission) vs. a plain "Current location" label (most private, less friendly) vs. OpenStreetMap Nominatim (its usage policy discourages app traffic).
- **Icons:** keep the 2019 set and fill gaps (chosen, for now) vs. switch to Meteocons (complete, but changes the look). Revisit at redesign.
- **State:** a composable over WXT storage items (chosen) vs. Pinia/Vuex — three stored values don't need a store.

## Decisions made while building

- **New icons drawn, not borrowed:** snow, sleet and fog reuse the 2019 cloud shape and animation classes, which matches the set and avoids a third-party licence.
- **Sea-level pressure:** `pressure_msl` instead of `surface_pressure` (Las Vegas surface pressure is ~943 hPa; reports and the 2019 app show sea level, ~1013).
- **Choosing a place returns to the weather screen** (2019 stayed on settings).
- **Contrast:** buttons moved from blue400 to blue700, and the day photo got a 30% dark tint. Measured over the photo's pixels: median white-text contrast went from 3.0:1 to 5.6:1. This deepens the 2019 day sky; revisit at redesign.
- **Credits:** Open-Meteo credit stays visible on every screen (CC BY 4.0); BigDataCloud credit on Settings.
- **Not installed:** the Chrome Web Store release skill — its GitHub repo is gone or private. The installed `chrome-extensions` skill also covers publishing.
