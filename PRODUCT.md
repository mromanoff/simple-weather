# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone who installs the extension from the Chrome Web Store. They click the toolbar icon in the middle of desk work to see the weather for their city ("do I need a jacket?"), read it in two or three seconds and close the popup.

## Product Purpose

Simple Weather shows the current weather for one chosen city in a Chrome toolbar popup: temperature, today's low and high, conditions, wind, humidity, pressure, visibility, sunrise and sunset. Success is getting that answer at a glance, with no account, no key and no tracking.

## Positioning

A single-city, glance-first popup that needs no account or API key and sends location only when the user asks ("Use my location").

## Operating Context

- Chrome extension popup, fixed 375 × 594 px, opened over whatever page the user is on; often at 200% browser zoom for some users (the popup must scroll then).
- Two screens: weather, and settings (°C/°F, city search, Use my location). On first open, before any city is saved, a welcome screen asks for one (Use my location or search); nothing is fetched until then.
- °C/°F defaults from the browser's region until the user picks one.
- The look follows the place's daylight: a day theme and a night theme; settings has its own theme.

## Capabilities and Constraints

- Data: Open-Meteo (weather, city search; CC BY 4.0, so the "Weather by Open-Meteo" credit link stays on every screen, and place search adds the GeoNames credit; the free API is non-commercial only, so no ads or subscriptions) and BigDataCloud (place name for Use my location; credited on the same line as the places credit).
- No API keys, no `host_permissions`; permissions limited to `geolocation` and `storage`.
- Any fonts or images ship inside the bundle (no web-font CDN calls).
- Not in scope: forecasts, multiple cities.
- Open: which way the wind-direction arrow points (from or to).

## Brand Commitments

- Keep the two background photos (`assets/img/bg-day.jpg`, `assets/img/bg-night.jpg`) behind the weather screen.
- Keep the screen structure and order: date, city and area, big temperature with icon, low/high, description, detail rows; settings as a second screen.
- Keep day/night theming driven by the place's daylight.
- Weather icons are Meteocons v3 (fill, animated; monochrome for detail rows). Not a binding commitment, but outside a fonts/spacing/colour redesign.

## Evidence on Hand

Real data from Open-Meteo at runtime; test fixture in `tests/fixtures.ts`. No screenshots, reviews or users to quote yet.

## Product Principles

- The temperature answers the question; everything else supports it.
- Friendly, not technical: this is a small everyday object, not a dashboard.
- Readable over photos in every theme, at every zoom.
- Nothing leaves the device unless the user asks.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast 4.5:1 over the photos, visible focus, keyboard-usable city search, reduced motion respected (icon animation stripped), works at 200% zoom. A VoiceOver pass is planned before Web Store publishing.
