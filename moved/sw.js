// Replaces the old offline service worker: deletes its cached copy, removes itself, and reloads open
// tabs so they reach the page that sends them to jonahbreipohl.com/sudoku/. Saved data is not touched.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith("sudoku-")) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) {
      // Not the hand-over frame: reloading it would cut off a transfer.
      if (!new URL(client.url).pathname.startsWith("/handover")) client.navigate(client.url).catch(() => {});
    }
  })());
});
