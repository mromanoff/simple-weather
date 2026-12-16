# Simple Weather: Privacy Policy

Effective 16 December 2026.

Simple Weather is a Chrome extension that shows the current weather for one city you choose. It has no account, no analytics, no advertising and no tracking, and it does not run on web pages or read your browsing.

## What the extension sends, and when

- **Weather for your city.** To show the weather, the extension sends the latitude and longitude of your chosen city to [Open-Meteo](https://open-meteo.com/) (`api.open-meteo.com`). Open-Meteo also receives your IP address, as any web server does.
- **City search.** What you type in the search box is sent to Open-Meteo's geocoding service (`geocoding-api.open-meteo.com`) to find matching cities.
- **Use my location.** Only when you press **Use my location**, the extension asks your browser for your current position. The coordinates are sent to [BigDataCloud](https://www.bigdatacloud.com)'s free client-side reverse-geocoding service (`api.bigdatacloud.net`) to get a place name, and then to Open-Meteo for the weather. BigDataCloud also receives your IP address. Per its documentation, it observes the IP address together with the coordinates to improve its IP-geolocation data. Read [BigDataCloud's privacy policy](https://www.bigdatacloud.com/privacy-policy) for how it handles this.

The extension reads your location **only** when you press that button. It never reads it in the background or on startup.

## What is stored

- Your chosen city and your temperature unit (°C or °F) are saved in Chrome's extension storage (`chrome.storage.sync`). If you use Chrome sync, Chrome syncs this between your signed-in browsers through your Google account.
- The most recent weather result is cached on your device (`chrome.storage.local`) so the popup opens quickly.

Nothing else is stored. The developer receives no data: there is no server operated by the developer.

## What is not done

- No data is sold or shared with third parties beyond the two services above, which are needed to provide the feature.
- No data is used for advertising, profiling or any purpose unrelated to showing you the weather.
- No cookies, no trackers, no remote code. Fonts and icons are bundled in the extension.

## Your choices

Remove the extension to delete its local data. To clear synced settings, remove the extension, or clear its data from `chrome://settings/syncSetup/advanced`. You can pick another city in Settings at any time.

## Changes and contact

If this policy changes, the new version is published here with a new effective date. Questions: open an issue at <https://github.com/mromanoff/simple-weather/issues>.
