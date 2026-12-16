import { createServer } from 'node:net';
import { defineConfig } from 'wxt';

// WXT's own free-port check only probes `localhost`, so it misses a server (e.g. Next.js) already
// on *:3000 and then the extension loads that server's pages. Probe every address instead.
function isPortFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = createServer()
      .once('error', () => resolve(false))
      .once('listening', () => server.close(() => resolve(true)))
      .listen(port);
  });
}

// Undefined (all busy) falls back to WXT's own pick; this config is also loaded by build and tests.
async function firstFreePort(from: number, to: number): Promise<number | undefined> {
  for (let port = from; port <= to; port++) if (await isPortFree(port)) return port;
}

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ['@wxt-dev/module-vue'],
  dev: { server: { port: await firstFreePort(3000, 3010) } },
  manifest: {
    name: 'Simple Weather',
    description: 'Current weather for your city at a glance. Weather data by Open-Meteo.',
    // geolocation: "use my location" without a prompt; storage: saved settings.
    permissions: ['geolocation', 'storage'],
    action: { default_title: 'Simple Weather' },
  },
});
