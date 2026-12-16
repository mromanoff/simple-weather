---
version: 1
slug: "entrypoints-popup-app-vue"
primary_target: "entrypoints/popup/App.vue"
related_targets: ["components/WeatherView.vue","components/SettingsView.vue"]
---

# Popup (weather + settings)

Scope: the extension popup, both screens. Mode: Operate (two-second glance). Audience and constraints: PRODUCT.md. Kept: background photos, screen order, day/night theming, Meteocons.

## Direction contract

- **THESIS:** A friendly, legible glance: the sky photo is the page and a warm rounded face talks over it. Refuses the frosted-glass, thin-numeral widget and the boxed dashboard.
- **OWN-WORLD:** Rubik (self-hosted variable, 300-500) in enamel cream #fff8ec on the photos; no panels on the weather screen; a dashed cream rule splits headline from details; settings on deep enamel navy with tomato #c2412d marking the selected or primary control. Type ladder 12/14/16/24/88; 4px grid; one 24px left rail.
- **STORY:** The visitor reads city, temperature and icon in two seconds, scans low/high and conditions, and goes to settings to change city or unit.
- **FIRST VIEWPORT:** Nav row with date left and gear right; city (24px, 500, wraps to two balanced lines) and area; 88px light temperature beside the animated icon; low/high and description; dashed rule; details as a 2x3 grid of mono icon, small label and value; credit at the foot.
- **FORM:** First-roll assigned direction (Enamel sign) amended by the user: "Enamel but without this orange box. use as simple on Postcard"; city and temperature lighter so long names fit. Candidate 6 of 7. seed:e3f562e8db028df9
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
