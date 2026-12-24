// The game used to live at this address and registered a cache-first service worker here.
// This replacement removes it, so returning visitors get the current site.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await caches.delete('immigrants-cache-v1');
      await self.registration.unregister();
      const windows = await self.clients.matchAll({type: 'window'});
      await Promise.all(windows.map((client) => client.navigate(client.url)));
    })(),
  );
});
