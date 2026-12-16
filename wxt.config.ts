import { defineConfig } from 'wxt';

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  manifest: {
    name: 'Simple Weather',
    description: 'Current weather for your city at a glance. Weather data by Open-Meteo.',
    // geolocation: "use my location" without a prompt; storage: saved settings.
    permissions: ['geolocation', 'storage'],
    action: { default_title: 'Simple Weather' },
  },
});
