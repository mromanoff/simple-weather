# Chrome Web Store listing: Simple Weather

Draft text for the Web Store dashboard. Facts here must stay true to the code (see PRIVACY.md).

## Name

Simple Weather

## Summary (max 132 characters)

Current weather for your city at a glance: temperature, conditions, wind and more. No account, no ads, no tracking.

(113 characters)

## Description

Open Simple Weather and see the weather for your city in two seconds.

- Current temperature, today's low and high, and conditions
- Wind (and where it comes from), humidity, pressure, visibility, sunrise and sunset
- Day and night looks that follow your city's daylight
- Animated weather icons (still if your system asks for reduced motion)
- °C or °F, set from your region until you choose
- Pick a city by name, or press "Use my location"
- Shows when the data was last updated, and refreshes with a tap

Private by design: no account, no analytics, no ads. Your location is read only when you press "Use my location". City and unit are saved in Chrome; the developer receives nothing.

Weather data by Open-Meteo.com (CC BY 4.0). Location data based on GeoNames. Place names for "Use my location" by BigDataCloud. Icons: Meteocons (MIT).

## Category

Productivity (or "Weather" if offered).

## Single purpose

Show the current weather for one city the user chooses, in the toolbar popup.

## Permission justifications

- **geolocation**: Used only when the user presses "Use my location" in the popup, to find the city for the weather. It is never read in the background or at startup.
- **storage**: Saves the user's chosen city and temperature unit (synced storage) and caches the last weather result so the popup opens quickly (local storage).

No host permissions are requested: the weather, search and place-name services send CORS headers, so the popup calls them directly. No remote code is loaded.

## Privacy practices tab (data usage)

- **Data collected: Location** (user-provided city, or current location on request). Used only to provide the weather; not sold; not used for anything unrelated; not used for creditworthiness or lending.
- Other categories (personal info, health, financial, authentication, personal communications, web history, user activity, website content): none collected.
- **Privacy policy URL**: https://github.com/mromanoff/simple-weather/blob/main/PRIVACY.md
- Certify: no sale of data; no use unrelated to the single purpose; no creditworthiness use.

## Screenshots

`store/screenshots/` (1280x800 PNG, up to 5): weather by day, weather at night, settings, first-run welcome.

## Compliance notes (checked 2026-12-16)

- Open-Meteo free API: non-commercial only (no ads or subscriptions), 600/min, 5,000/hour, 10,000/day per IP; credit link next to displayed data (CC BY 4.0). Geocoding: "Location data based on GeoNames".
- BigDataCloud free client-side reverse geocoding: no attribution required by the pages read; fair use requires the call to come from the client with the user's current coordinates (it does). Its terms bar using its name or logos on your site; a plain-text provider credit is unclear. Keep the in-app credit or drop it: your call (see PR notes).
- BigDataCloud's pages do not state how long IPs or coordinates are kept; the policy says so honestly. Ask support@bigdatacloud.com for their Data Handling Statement if a retention claim is wanted.
